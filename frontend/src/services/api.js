const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").trim();

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, "");

const REQUEST_TIMEOUT_MS = 60_000;

export class ApiError extends Error {
  constructor(message, { status = 0, code = "unknown", retryable = true } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.retryable = retryable;
  }
}

async function extractErrorDetail(response) {
  try {
    const data = await response.json();
    if (typeof data?.detail === "string" && data.detail.trim()) {
      return data.detail.trim();
    }
    if (Array.isArray(data?.detail) && data.detail.length > 0) {
      return data.detail
        .map((item) => item?.msg || "")
        .filter(Boolean)
        .join(" ");
    }
  } catch {
    // Response body is not JSON; fall back to status-based messages.
  }
  return null;
}

function mapHttpError(status, detail) {
  if (status === 429) {
    return new ApiError(
      detail ||
        "AI analysis rate limit reached. Please wait a few seconds and retry.",
      { status, code: "rate_limit", retryable: true }
    );
  }

  if (status === 413) {
    return new ApiError(
      detail || "Your PDF exceeds the 4 MB limit. Please upload a smaller file.",
      { status, code: "file_too_large", retryable: false }
    );
  }

  if (status === 400 || status === 422) {
    return new ApiError(
      detail ||
        "We could not process this input. Please check that your PDF is text-selectable and provide either a job description (min 50 characters) or a target company and role.",
      { status, code: "validation", retryable: false }
    );
  }

  if (status === 503) {
    return new ApiError(
      detail ||
        "The analysis service is temporarily unavailable or waking up. Please try again shortly.",
      { status, code: "service_unavailable", retryable: true }
    );
  }

  if (status === 504) {
    return new ApiError(
      detail || "The AI analysis timed out. Please retry in a moment.",
      { status, code: "timeout", retryable: true }
    );
  }

  return new ApiError(
    detail ||
      "Something went wrong while analyzing your resume. Please try again.",
    { status, code: "server", retryable: true }
  );
}

/**
 * Send a PDF resume along with either a job description or a target company & role
 * to the FastAPI backend.
 *
 * @param {object} params
 * @param {File} params.resumeFile
 * @param {"jd"|"company"} [params.mode="jd"]
 * @param {string} [params.jobDescription=""]
 * @param {string} [params.targetCompany=""]
 * @param {string} [params.targetRole=""]
 * @returns {Promise<object>} Structured ATS analysis payload
 */
export async function analyzeResume({
  resumeFile,
  mode = "jd",
  jobDescription = "",
  targetCompany = "",
  targetRole = "",
}) {
  const formData = new FormData();
  formData.append("resume", resumeFile);

  if (mode === "company") {
    formData.append("target_company", targetCompany.trim());
    formData.append("target_role", targetRole.trim());
  } else {
    formData.append("job_description", jobDescription.trim());
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      const detail = await extractErrorDetail(response);
      throw mapHttpError(response.status, detail);
    }

    const payload = await response.json();
    return payload;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error?.name === "AbortError") {
      throw new ApiError(
        "The request timed out (the server may be waking from a cold start). Please click Retry.",
        { status: 504, code: "timeout", retryable: true }
      );
    }

    const targetLabel = API_BASE_URL || (typeof window !== "undefined" ? window.location.origin : "");
    throw new ApiError(
      `Unable to reach the CVLens API (${targetLabel}/api/analyze). Make sure the backend server is running and try again.`,
      { status: 0, code: "network", retryable: true }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
