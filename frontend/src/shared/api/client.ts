export class ApiError extends Error {
  readonly status?: number;
  readonly fields?: Record<string, string>;

  constructor(message: string, status?: number, fields?: Record<string, string>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

function getApiUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    throw new ApiError(
      "The API URL is not configured. Set NEXT_PUBLIC_API_URL in frontend/.env.local.",
    );
  }

  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function readErrorPayload(payload: unknown): {
  message?: string;
  fields?: Record<string, string>;
} {
  if (typeof payload !== "object" || payload === null || !("error" in payload)) {
    return {};
  }

  const error = payload.error;
  if (typeof error !== "object" || error === null) {
    return {};
  }

  const message =
    "message" in error && typeof error.message === "string" ? error.message : undefined;
  const fields =
    "fields" in error &&
    typeof error.fields === "object" &&
    error.fields !== null &&
    Object.values(error.fields).every((value) => typeof value === "string")
      ? (error.fields as Record<string, string>)
      : undefined;

  return { message, fields };
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(getApiUrl(path), init);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }

    throw new ApiError("Could not reach the API. Check that the backend is running.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError("The API returned an unreadable response.", response.status);
  }

  if (!response.ok) {
    const detail = readErrorPayload(payload);
    throw new ApiError(
      detail.message ?? `The API request failed with status ${response.status}.`,
      response.status,
      detail.fields,
    );
  }

  return payload as T;
}
