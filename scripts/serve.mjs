// Minimal static file server for the exported site in ./out. No dependencies, so it survives the
// host pruning devDependencies and does not rely on `npx` downloading anything at start-up.
// Usage: `npm start` (PORT defaults to 3000, listens on all interfaces).
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT) || 3000;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json",
};

/** Maps a URL path to a real file: exact file, `/page` -> `page.html`, `/dir/` -> `dir/index.html`. */
function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, clean);
  if (base !== root && !base.startsWith(root + sep)) return null; // no path traversal
  for (const candidate of [base, `${base}.html`, join(base, "index.html")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function send(res, status, file, extra = {}) {
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream", ...extra });
  createReadStream(file).pipe(res);
}

if (!existsSync(root)) {
  console.error(`serve: ${root} does not exist. Run \`npm run build\` first.`);
  process.exit(1);
}

createServer((req, res) => {
  try {
    const { pathname } = new URL(req.url ?? "/", "http://localhost");
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    const file = resolve(pathname);
    if (file) {
      // Next fingerprints everything under /_next/static, so it can be cached for a year.
      const immutable = pathname.startsWith("/_next/static/");
      send(res, 200, file, { "Cache-Control": immutable ? "public, max-age=31536000, immutable" : "public, max-age=300" });
      return;
    }
    const notFound = join(root, "404.html");
    if (existsSync(notFound)) send(res, 404, notFound);
    else res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain" }).end("Bad request");
  }
}).listen(port, "0.0.0.0", () => console.log(`serve: ${root} on http://0.0.0.0:${port}`));
