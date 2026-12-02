/**
 * Minimal static file server for previewing the exported site (out/).
 * Usage: npm run build && npm run serve [port]
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..", "out");
const port = Number(process.argv[2]) || 8080;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

function resolveFile(urlPath) {
  const safe = path
    .normalize(decodeURIComponent(urlPath.split("?")[0]))
    .replace(/^(\.\.[/\\])+/, "");
  const base = path.join(root, safe);
  const candidates = safe.endsWith(path.sep)
    ? [path.join(base, "index.html")]
    : [base, `${base}.html`, path.join(base, "index.html")];
  // Next.js segment prefetch requests use "." where the export uses a
  // directory separator (e.g. /about/__next.about.__PAGE__.txt →
  // about/__next.about/__PAGE__.txt).
  if (base.includes("__PAGE__")) {
    candidates.push(base.replace(/\.(?=__PAGE__)/, path.sep));
  }
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

http
  .createServer((req, res) => {
    const resolved = resolveFile(req.url);
    const file = resolved ?? path.join(root, "404.html");
    const type =
      mime[path.extname(file).toLowerCase()] || "application/octet-stream";
    const status = resolved ? 200 : 404;
    if (req.method === "HEAD") {
      res.writeHead(status, { "Content-Type": type });
      res.end();
      return;
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not found");
        return;
      }
      res.writeHead(status, { "Content-Type": type });
      res.end(data);
    });
  })
  .listen(port, () => {
    console.log(`EZSUGA site preview: http://localhost:${port}`);
  });
