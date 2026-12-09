import { createReadStream } from "node:fs";
import { networkInterfaces } from "node:os";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("../", import.meta.url)));
const rootArgument = process.argv.indexOf("--root");
const hostArgument = process.argv.indexOf("--host");
const serveRoot =
  rootArgument >= 0
    ? resolve(process.argv[rootArgument + 1])
    : projectRoot;
const host = hostArgument >= 0 ? process.argv[hostArgument + 1] : "127.0.0.1";
if (!host) {
  throw new Error("Provide a hostname after --host.");
}
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Invalid URL");
    return;
  }

  if (pathname === "/") {
    response.writeHead(302, { Location: "/pages/chuong_1.html" });
    response.end();
    return;
  }

  const relativePath = pathname.replace(/^[/\\]+/, "");
  let filePath = resolve(serveRoot, relativePath);
  const resolvedPath = relative(serveRoot, filePath);

  if (resolvedPath.startsWith("..") || isAbsolute(resolvedPath)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  const kuromojiAssetPrefix = "/assets/vendor/kuromoji/0.1.2/";
  let cacheControl;
  if (pathname.startsWith("/assets/vendor/kuromoji/")) {
    if (!pathname.startsWith(kuromojiAssetPrefix)) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const assetPath = pathname.slice(kuromojiAssetPrefix.length);
    if (assetPath === "kuromoji.js") {
      if (serveRoot === projectRoot) {
        filePath = resolve(
          projectRoot,
          "node_modules",
          "kuromoji",
          "build",
          assetPath,
        );
      }
    } else if (/^dict\/[A-Za-z0-9._-]+\.dat\.gz$/.test(assetPath)) {
      if (serveRoot === projectRoot) {
        filePath = resolve(projectRoot, "node_modules", "kuromoji", assetPath);
      }
    } else {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    cacheControl = "public, max-age=31536000, immutable";
  } else if (pathname.startsWith("/assets/") && serveRoot === projectRoot) {
    filePath = resolve(projectRoot, "public", relativePath);
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const headers = {
      "Content-Length": fileStat.size,
      "Content-Type": mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    };
    if (cacheControl) headers["Cache-Control"] = cacheControl;
    response.writeHead(200, headers);

    if (request.method === "HEAD") {
      response.end();
    } else {
      createReadStream(filePath).pipe(response);
    }
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") {
      console.error(`Unable to serve ${pathname}:`, error);
    }
    response.writeHead(404);
    response.end("Not found");
  }
});

const port = Number(process.env.PORT || 5173);
server.listen(port, host, () => {
  if (host === "0.0.0.0") {
    const addresses = Object.values(networkInterfaces())
      .flatMap((entries) => entries || [])
      .filter((entry) => entry.family === "IPv4" && !entry.internal)
      .map((entry) => entry.address);
    console.log(`Study Chapters available locally at http://127.0.0.1:${port}`);
    for (const address of addresses) {
      console.log(`Open on this network at http://${address}:${port}`);
    }
  } else {
    console.log(`Study Chapters available at http://${host}:${port}`);
  }
  console.log(`Serving ${serveRoot}`);
});
