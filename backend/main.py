import asyncio
import os

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware

from schemas import AnalysisResponse, HealthResponse
from services.gemini_analyzer import (
    GeminiAnalysisError,
    GeminiConfigurationError,
    GeminiRateLimitError,
    GeminiTimeoutError,
    analyze_resume,
)
from services.pdf_parser import (
    MAX_PDF_SIZE_BYTES,
    PDFParsingError,
    extract_text_from_pdf,
)

load_dotenv()

MIN_JD_LENGTH = 50
MIN_TARGET_FIELD_LENGTH = 2
MAX_TARGET_FIELD_LENGTH = 120
ALLOWED_PDF_CONTENT_TYPES = {
    "",
    "application/pdf",
    "application/x-pdf",
    "application/octet-stream",
}
DEFAULT_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]


def _get_allowed_origins() -> list[str]:
    raw_origins = os.getenv("ALLOWED_ORIGINS", "")
    parsed_origins = [
        origin.strip().rstrip("/")
        for origin in raw_origins.split(",")
        if origin.strip()
    ]
    return parsed_origins or DEFAULT_ALLOWED_ORIGINS


def _validate_pdf_metadata(resume: UploadFile) -> None:
    filename = (resume.filename or "").strip()
    if not filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only PDF files (.pdf) are supported.",
        )

    content_type = (resume.content_type or "").split(";")[0].strip().lower()
    if content_type not in ALLOWED_PDF_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file type. Please upload a PDF document.",
        )


def _validate_analysis_target(
    job_description: str | None,
    target_company: str | None,
    target_role: str | None,
) -> tuple[str | None, str | None, str | None]:
    cleaned_jd = (job_description or "").strip()
    cleaned_company = (target_company or "").strip()
    cleaned_role = (target_role or "").strip()

    if cleaned_jd:
        if len(cleaned_jd) < MIN_JD_LENGTH:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
                detail=f"Job description must be at least {MIN_JD_LENGTH} characters long.",
            )
        return cleaned_jd, None, None

    if cleaned_company and cleaned_role:
        if (
            len(cleaned_company) < MIN_TARGET_FIELD_LENGTH
            or len(cleaned_role) < MIN_TARGET_FIELD_LENGTH
        ):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
                detail="Target company and target role must each be at least 2 characters long.",
            )
        if (
            len(cleaned_company) > MAX_TARGET_FIELD_LENGTH
            or len(cleaned_role) > MAX_TARGET_FIELD_LENGTH
        ):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
                detail=f"Target company and target role must be under {MAX_TARGET_FIELD_LENGTH} characters.",
            )
        return None, cleaned_company, cleaned_role

    raise HTTPException(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        detail=(
            f"Please provide either a job description (at least {MIN_JD_LENGTH} characters) "
            "or both a target company and target role."
        ),
    )


app = FastAPI(
    title="CVLens API",
    description="Privacy-first, AI-powered ATS resume and job description matcher.",
    version="0.3.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_get_allowed_origins(),
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse, tags=["Health"])
@app.get("/api/health", response_model=HealthResponse, tags=["Health"])
async def health_check() -> HealthResponse:
    """Health check endpoint for uptime monitoring and deployment readiness."""
    return HealthResponse(status="ok", service="CVLens API")


@app.post("/api/analyze", response_model=AnalysisResponse, tags=["Analysis"])
async def analyze_resume_endpoint(
    resume: UploadFile = File(..., description="Candidate resume PDF (max 4 MB)."),
    job_description: str | None = Form(
        default=None,
        description="Target job description (min 50 characters). Required unless target_company and target_role are provided.",
    ),
    target_company: str | None = Form(
        default=None,
        description="Target company name when benchmarking without a job description.",
    ),
    target_role: str | None = Form(
        default=None,
        description="Target role title when benchmarking without a job description.",
    ),
) -> AnalysisResponse:
    """
    Extract text from an uploaded PDF resume strictly in memory and analyze it
    using Google Gemini against either a pasted Job Description or a Target
    Company & Role benchmark.
    """
    try:
        cleaned_jd, cleaned_company, cleaned_role = _validate_analysis_target(
            job_description=job_description,
            target_company=target_company,
            target_role=target_role,
        )

        _validate_pdf_metadata(resume)

        # Read at most MAX_PDF_SIZE_BYTES + 1 bytes to enforce the 4 MB limit safely in memory.
        pdf_bytes = await resume.read(MAX_PDF_SIZE_BYTES + 1)
        if not pdf_bytes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The uploaded PDF file is empty.",
            )
        if len(pdf_bytes) > MAX_PDF_SIZE_BYTES:
            raise HTTPException(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                detail="PDF file exceeds the maximum allowed size of 4 MB.",
            )

        try:
            resume_text = await asyncio.to_thread(extract_text_from_pdf, pdf_bytes)
        except PDFParsingError as exc:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
                detail=str(exc),
            ) from exc

        try:
            return await analyze_resume(
                resume_text=resume_text,
                job_description=cleaned_jd,
                target_company=cleaned_company,
                target_role=cleaned_role,
            )
        except GeminiConfigurationError as exc:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=str(exc),
            ) from exc
        except GeminiRateLimitError as exc:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=str(exc),
            ) from exc
        except GeminiTimeoutError as exc:
            raise HTTPException(
                status_code=status.HTTP_504_GATEWAY_TIMEOUT,
                detail=str(exc),
            ) from exc
        except GeminiAnalysisError as exc:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=str(exc),
            ) from exc
    finally:
        await resume.close()
