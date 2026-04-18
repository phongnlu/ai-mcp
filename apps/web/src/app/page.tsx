import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI MCP — Deploy MCP Servers to GCP",
  description:
    "A platform to browse, configure, and deploy MCP servers from mcpservers.org directly to Google Cloud Run.",
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
          AI MCP
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Deploy any MCP server from{" "}
          <a
            href="https://mcpservers.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            mcpservers.org
          </a>{" "}
          to Google Cloud Run in seconds.
        </p>
      </div>

      <div className="flex gap-4">
        <a
          href="/auth/signin"
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Get started
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
        >
          View on GitHub
        </a>
      </div>
    </main>
  );
}
