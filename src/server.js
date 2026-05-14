const http = require("http");

function requestHandler(req, res) {
  const body = JSON.stringify({
    message: "Hello from DevOps sample project",
    path: req.url,
    method: req.method,
  });

  res.writeHead(200, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function createServer() {
  return http.createServer(requestHandler);
}

module.exports = { requestHandler, createServer };
