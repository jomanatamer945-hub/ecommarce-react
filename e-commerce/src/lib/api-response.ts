export class ApiResponseError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ApiResponseError";
  }
}

function getMessage(data: unknown): string | undefined {
  if (
    data &&
    typeof data === "object" &&
    "message" in data &&
    typeof data.message === "string"
  ) {
    return data.message;
  }
  return undefined;
}

export async function parseJsonResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<T> {
  if (response.status === 204) return undefined as T;

  const text = await response.text();
  if (!text) return undefined as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiResponseError(
      `${fallbackMessage} (the server returned an invalid response)`,
      response.status,
    );
  }
}

export async function readApiResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<T> {
  const data = await parseJsonResponse<T>(response, fallbackMessage);
  if (!response.ok) {
    throw new ApiResponseError(
      getMessage(data) || fallbackMessage,
      response.status,
    );
  }
  return data;
}
