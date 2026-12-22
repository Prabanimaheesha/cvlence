import io
import re

from pypdf import PdfReader
from pypdf.errors import PdfReadError

MAX_PDF_SIZE_BYTES = 4 * 1024 * 1024  # 4 MB limit (safe under Vercel's 4.5 MB request cap)
MIN_EXTRACTED_TEXT_LENGTH = 100  # Minimum characters for text-selectable PDFs (FR-2)

_CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
_HORIZONTAL_SPACE_RE = re.compile(r"[^\S\n]+")
_EXCESS_NEWLINES_RE = re.compile(r"\n{3,}")


class PDFParsingError(Exception):
    """Raised when a PDF cannot be validated or parsed into usable text."""


def _sanitize_text(raw_text: str) -> str:
    """Normalize whitespace and strip non-printable control characters."""
    text = raw_text.replace("\r\n", "\n").replace("\r", "\n")
    text = _CONTROL_CHARS_RE.sub("", text)
    lines = [_HORIZONTAL_SPACE_RE.sub(" ", line).strip() for line in text.split("\n")]
    text = "\n".join(lines)
    text = _EXCESS_NEWLINES_RE.sub("\n\n", text)
    return text.strip()


def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    """
    Extract and sanitize text from an in-memory PDF byte buffer using pypdf.

    Never writes uploaded resume bytes to disk. Raises PDFParsingError if the
    file is empty, exceeds the size limit, is corrupted/password-protected, or
    appears to be a scanned/image-only PDF.
    """
    if not pdf_bytes:
        raise PDFParsingError("The uploaded PDF file is empty.")

    if len(pdf_bytes) > MAX_PDF_SIZE_BYTES:
        raise PDFParsingError("PDF file exceeds the maximum allowed size of 4 MB.")

    try:
        reader = PdfReader(io.BytesIO(pdf_bytes), strict=False)
    except (PdfReadError, Exception) as exc:
        raise PDFParsingError(
            "Invalid or corrupted PDF file. Please upload a valid PDF document."
        ) from exc

    if reader.is_encrypted:
        try:
            decrypted = reader.decrypt("")
        except Exception:
            decrypted = 0
        if not decrypted:
            raise PDFParsingError(
                "This PDF is password-protected. Please remove the password and try again."
            )

    try:
        pages = reader.pages
        if len(pages) == 0:
            raise PDFParsingError("The uploaded PDF contains no pages.")
        page_texts = [(page.extract_text() or "") for page in pages]
    except PDFParsingError:
        raise
    except Exception as exc:
        raise PDFParsingError(
            "Unable to read content from this PDF. Please upload a valid, text-selectable PDF."
        ) from exc

    cleaned_text = _sanitize_text("\n\n".join(page_texts))

    if len(cleaned_text) < MIN_EXTRACTED_TEXT_LENGTH:
        raise PDFParsingError(
            "Unable to extract sufficient text from this PDF. It appears to be "
            "empty or a scanned/image-only document. Please upload a text-selectable PDF."
        )

    return cleaned_text
