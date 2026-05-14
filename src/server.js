const http = require("http");
const fs = require("fs");
const path = require("path");

const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
const MIME_TYPES = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
};

function sendJson(res, data) {
  const body = JSON.stringify(data);
  res.writeHead(200, {
    "Content-Type": MIME_TYPES.json,
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function sendFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

function getContentType(urlPath) {
  const ext = path.extname(urlPath).slice(1).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

function requestHandler(req, res) {
  const parsedUrl = new URL(req.url, "http://localhost");
  let pathname = decodeURIComponent(parsedUrl.pathname);

  if (pathname === "/api/message") {
    return sendJson(res, {
      message: "Hello from AI Resume Analyzer",
      path: pathname,
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  }

  if (pathname === "/") {
    pathname = "/index.html";
  }

  const safePath = path.normalize(pathname).replace(/^[\\\/]+/, "");
  const filePath = path.resolve(FRONTEND_DIR, safePath);

  if (!filePath.startsWith(FRONTEND_DIR + path.sep) && filePath !== FRONTEND_DIR) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  const contentType = getContentType(filePath);
  fs.access(filePath, fs.constants.R_OK, (err) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end(`Not found: ${pathname}`);
    }
    sendFile(res, filePath, contentType);
  });
}

function createServer() {
  return http.createServer(requestHandler);
}

module.exports = { requestHandler, createServer };
