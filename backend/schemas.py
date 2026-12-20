from typing import Literal

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = Field(..., description="API health status.")
    service: str = Field(..., description="Service identifier.")


class SubScores(BaseModel):
    skills_match: int = Field(
        ...,
        ge=0,
        le=100,
        description="Keyword and skills alignment score (0-100).",
    )
    experience_impact: int = Field(
        ...,
        ge=0,
        le=100,
        description="Experience relevance and quantifiable impact score (0-100).",
    )
    ats_formatting: int = Field(
        ...,
        ge=0,
        le=100,
        description="ATS formatting and readability score (0-100).",
    )


class KeywordsAnalysis(BaseModel):
    matched: list[str] = Field(
        default_factory=list,
        description="Keywords from the job description found in the resume.",
    )
    missing_technical: list[str] = Field(
        default_factory=list,
        description="Missing technical or hard skills from the job description.",
    )
    missing_soft: list[str] = Field(
        default_factory=list,
        description="Missing soft or domain skills from the job description.",
    )


class BulletRewrite(BaseModel):
    original: str = Field(
        ...,
        description="Original weak or generic bullet point from the resume.",
    )
    improved: str = Field(
        ...,
        description="High-impact STAR-method rewrite tailored to the job description.",
    )
    reason: str = Field(
        ...,
        description="One-line explanation of why the rewrite is stronger.",
    )


class RedFlag(BaseModel):
    severity: Literal["High", "Medium", "Tip"] = Field(
        ...,
        description="Severity level of the recruiter red flag or suggestion.",
    )
    title: str = Field(
        ...,
        description="Short scannable title for the issue or quick win.",
    )
    detail: str = Field(
        ...,
        description="Concrete explanation and actionable guidance.",
    )


class AnalysisResponse(BaseModel):
    overall_score: int = Field(
        ...,
        ge=0,
        le=100,
        description="Overall ATS match score (0-100).",
    )
    verdict: str = Field(
        ...,
        description="Executive summary explaining the overall fit.",
    )
    sub_scores: SubScores = Field(
        ...,
        description="Breakdown of individual ATS scoring dimensions.",
    )
    keywords: KeywordsAnalysis = Field(
        ...,
        description="Keyword gap analysis between the resume and job description.",
    )
    bullet_rewrites: list[BulletRewrite] = Field(
        default_factory=list,
        description="Actionable STAR-method rewrites for weak resume bullet points.",
    )
    red_flags: list[RedFlag] = Field(
        default_factory=list,
        description="Recruiter red flags and quick wins tagged by severity.",
    )
