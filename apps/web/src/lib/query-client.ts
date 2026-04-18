import { QueryClient } from "@tanstack/react-query";

let queryClientSingleton: QueryClient | undefined;

function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data is considered fresh for 60 seconds
        staleTime: 60 * 1000,
        // Retry failed requests once
        retry: 1,
        // Refetch on window focus in production only
        refetchOnWindowFocus: process.env["NODE_ENV"] === "production",
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

/**
 * Returns a singleton QueryClient.
 * On the server a new instance is created per request.
 * On the client the same instance is reused.
 */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") {
    // Server: always create a new QueryClient to avoid cross-request data leaks
    return makeQueryClient();
  }

  // Browser: reuse the singleton
  queryClientSingleton ??= makeQueryClient();
  return queryClientSingleton;
}
