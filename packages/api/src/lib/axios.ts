import axios from "axios";
import type { AxiosInstance } from "axios";

/**
 * Creates an Axios instance pre-configured with the base URL and API key header.
 * Use this client for internal API calls from server-side code.
 */
function createApiClient(): AxiosInstance {
  const baseURL = process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:3000/api";
  const apiKey = process.env["API_KEY"];

  const instance = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { "x-api-key": apiKey } : {}),
    },
    timeout: 30_000,
  });

  // Request interceptor — attach fresh API key on every request (useful if env rotates)
  instance.interceptors.request.use((config) => {
    const key = process.env["API_KEY"];
    if (key) {
      config.headers.set("x-api-key", key);
    }
    return config;
  });

  // Response interceptor — normalise error shape
  instance.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        const message =
          (error.response?.data as { message?: string } | undefined)?.message ??
          error.message ??
          "Unknown API error";
        return Promise.reject(new Error(message));
      }
      return Promise.reject(error);
    }
  );

  return instance;
}

export const apiClient = createApiClient();
