#!/usr/bin/env node
// A dependency-free local preview. Run from any directory with Node.js.
import http from "node:http";
import { createReadStream } from "node:fs";
import { realpath, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.argv[2] ?? 8000);
if (!Number.isInteger(port) || port < 1 || port > 65535 || process.argv.length > 3) {
  console.error("Usage: node cv-test/preview.mjs [port: 1–65535]");
  process.exit(1);
}

// Serve the repository root, including the live homepage and old-page archive.
const root = await realpath(fileURLToPath(new URL("../", import.meta.url)));
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function isWithinRoot(filename) {
  const relative = path.relative(root, filename);
  return !path.isAbsolute(relative) &&
    !relative.split(path.sep).some(part => part.startsWith("."));
}

function reply(request, response, status, message, headers = {}) {
  response.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": Buffer.byteLength(message),
    ...headers,
  });
  response.end(request.method === "HEAD" ? undefined : message);
}

function byteRange(header, size) {
  // Deliberately support one range only; this is enough for video seeking.
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]) || size === 0) return null;
  const first = match[1] ? Number(match[1]) : undefined;
  const last = match[2] ? Number(match[2]) : undefined;
  if ([first, last].some(value => value !== undefined && !Number.isSafeInteger(value))) return null;
  if (first === undefined) {
    if (last === 0) return null;
    return { start: Math.max(0, size - last), end: size - 1 };
  }
  if (first >= size || (last !== undefined && first > last)) return null;
  return { start: first, end: Math.min(last ?? size - 1, size - 1) };
}

const server = http.createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  if (request.method !== "GET" && request.method !== "HEAD") {
    reply(request, response, 405, "Method not allowed\n", { Allow: "GET, HEAD" });
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent((request.url ?? "/").split("?")[0]);
  } catch {
    reply(request, response, 400, "Invalid URL\n");
    return;
  }
  const parts = pathname.split(/[\\/]+/).filter(Boolean);
  if (!pathname.startsWith("/") || /[\0:]/.test(pathname) || parts.some(part => part.startsWith("."))) {
    reply(request, response, 403, "Forbidden\n");
    return;
  }

  try {
    let filename = path.resolve(root, ...parts);
    if (!isWithinRoot(filename)) {
      reply(request, response, 403, "Forbidden\n");
      return;
    }
    let info = await stat(filename);
    if (info.isDirectory()) {
      if (!pathname.endsWith("/")) {
        const canonicalPath = "/" + parts.map(encodeURIComponent).join("/") + "/";
        const queryIndex = request.url.indexOf("?");
        const query = queryIndex === -1 ? "" : request.url.slice(queryIndex);
        reply(request, response, 301, "Redirecting\n", { Location: canonicalPath + query });
        return;
      }
      filename = path.join(filename, "index.html");
      info = await stat(filename);
    }
    filename = await realpath(filename);
    if (!isWithinRoot(filename) || !info.isFile()) {
      reply(request, response, 403, "Forbidden\n");
      return;
    }

    const range = request.headers.range ? byteRange(request.headers.range, info.size) : undefined;
    if (range === null) {
      reply(request, response, 416, "Range not satisfiable\n", { "Content-Range": `bytes */${info.size}` });
      return;
    }
    const headers = {
      "Content-Type": mimeTypes[path.extname(filename).toLowerCase()] ?? "application/octet-stream",
      "Content-Length": range ? range.end - range.start + 1 : info.size,
      "Accept-Ranges": "bytes",
    };
    if (range) headers["Content-Range"] = `bytes ${range.start}-${range.end}/${info.size}`;
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    const stream = createReadStream(filename, range);
    stream.on("error", () => response.destroy());
    response.on("close", () => stream.destroy());
    stream.pipe(response);
  } catch (error) {
    const status = ["ENOENT", "ENOTDIR"].includes(error.code) ? 404 : 403;
    reply(request, response, status, status === 404 ? "Not found\n" : "Forbidden\n");
  }
});

server.on("error", error => {
  console.error(error.code === "EADDRINUSE"
    ? `Port ${port} is already in use. Try: node cv-test/preview.mjs ${port + 1}`
    : `Preview server could not start: ${error.message}`);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () => {
  console.log(`Homepage preview: http://127.0.0.1:${port}/`);
  console.log("Local access only. Press Ctrl+C to stop.");
});
