// lib/api/client.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: Record<string, unknown>
  ) {
    super(message);
    this.name = "APIError";
  }
}
const DEFAULT_TIMEOUT = 10_000;
export async function apiClientv1<T>(
  endpoint: string,
  options?: RequestInit,
  queryParams?: Record<string, string | number | boolean>,
  timeout = DEFAULT_TIMEOUT
): Promise<T> {
  let url = `${API_BASE_URL}${endpoint}`;
  if (queryParams) {
    const params = new URLSearchParams(
      Object.entries(queryParams).map(([k, v]) => [k, String(v)])
    );
    url += `?${params.toString()}`;
  }

  const config: RequestInit = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  };

  if (process.env.NODE_ENV === "development") {
    console.log("API Request:", {
      url,
      method: config.method,
      body: config.body, // This will show the stringified JSON
      headers: config.headers,
    });
  }
  const controller = new AbortController();
  try {
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    const response = await fetch(url, { ...config, signal: controller.signal });

    clearTimeout(timeoutId);

    if (process.env.NODE_ENV === "development") {
      console.log("APICLIENT| response from fetch:", response);
    }

    if (!response.ok) {
      let errorData: { detail?: string; message?: string } = {};
      try {
        errorData = await response.json();
        console.log("APICLIENT| error response from fetch:", errorData);
      } catch {
        errorData = { message: response.statusText };
      }
      throw new APIError(
        errorData.detail || errorData.message || "An Error Occured",
        response.status,
        errorData
      );
    }

    // 204 = No Content, just return early
    if (response.status === 204) {
      return {} as T;
    }

    // For everything else, parse the body - response is in text format
    const text = await response.text();
    try {
      return text ? JSON.parse(text) : ({} as T);
    } catch {
      return {} as T;
    }

    // const contentType = response.headers.get("content-type");

    // if (contentType?.includes("application/json")) {
    //   return response.json();
    // }

    // return {} as T;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(
      error instanceof Error ? error.message : "Network error occurred",
      500
    );
  }
}

export async function apiClient<T>(
  endpoint: string,
  options?: RequestInit,
  queryParams?: Record<string, string | number | boolean>,
  timeout = DEFAULT_TIMEOUT
): Promise<T> {
  let url = `${API_BASE_URL}${endpoint}`;
  if (queryParams) {
    const params = new URLSearchParams(
      Object.entries(queryParams).map(([k, v]) => [k, String(v)])
    );
    url += `?${params.toString()}`;
  }

  const config: RequestInit = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  };

  if (process.env.NODE_ENV === "development") {
    console.log("API Request:", {
      url,
      method: config.method,
      body: config.body, // This will show the stringified JSON
      headers: config.headers,
    });
  }
  const controller = new AbortController();
  try {
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });
      if (process.env.NODE_ENV === "development") {
        console.log("APICLIENT| response from fetch:", response);
      }

      if (!response.ok) {
        let errorData: { detail?: string; message?: string } = {};
        try {
          errorData = await response.json();
          console.log("APICLIENT| error response from fetch:", errorData);
        } catch {
          errorData = { message: response.statusText };
        }
        throw new APIError(
          errorData.detail || errorData.message || "An Error Occured",
          response.status,
          errorData
        );
      }
      // 204 = No Content, just return early
      if (response.status === 204) {
        return {} as T;
      }
      // Parse response body
      const text = await response.text();
      try {
        return text ? JSON.parse(text) : ({} as T);
      } catch {
        return {} as T;
      }
    } finally {
      // Always clear the timeout: // - request succeeds // - request fails // - fetch throws // - response parsing throws
      clearTimeout(timeoutId);
    }
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(
      error instanceof Error ? error.message : "Network error occurred",
      500
    );
  }
}
