/**
 * HTTPS dev server for local development using mkcert-generated certificates.
 *
 * Prerequisites:
 *   brew install mkcert && mkcert -install
 *   cd apps/web && mkcert localhost
 *
 * This generates localhost.pem and localhost-key.pem in apps/web/.
 * Run via: pnpm dev (which executes `node server.ts`)
 */
import { createServer } from "https";
import { parse } from "url";
import { readFileSync } from "fs";
import { join } from "path";
import next from "next";

const dev = process.env["NODE_ENV"] !== "production";
const hostname = "localhost";
const port = parseInt(process.env["PORT"] ?? "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

const certDir = import.meta.dirname ?? __dirname;

let key: Buffer;
let cert: Buffer;

try {
  key = readFileSync(join(certDir, "localhost-key.pem"));
  cert = readFileSync(join(certDir, "localhost.pem"));
} catch {
  console.error(
    "[server] Could not read TLS certificates.\n" +
      "Run: cd apps/web && mkcert localhost\n" +
      "Then restart the dev server."
  );
  process.exit(1);
}

app.prepare().then(() => {
  createServer({ key, cert }, (req, res) => {
    const parsedUrl = parse(req.url ?? "/", true);
    void handle(req, res, parsedUrl);
  }).listen(port, () => {
    console.info(`> Ready on https://${hostname}:${port}`);
  });
});
