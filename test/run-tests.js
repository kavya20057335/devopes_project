const assert = require("assert");
const { requestHandler } = require("../src/server");

function createMockResponse() {
  let body = "";
  const res = {
    statusCode: 200,
    headers: {},
    writeHead(code, headers) {
      this.statusCode = code;
      this.headers = headers;
    },
    write(chunk) {
      body += chunk;
    },
    end(chunk) {
      if (chunk) body += chunk;
      this.body = body;
      this.finished = Promise.resolve();
    },
  };
  return res;
}

(async () => {
  const req = { url: "/", method: "GET", headers: {} };
  const res = createMockResponse();

  requestHandler(req, res);
  await res.finished;

  assert.strictEqual(res.statusCode, 200, "Expected status code 200");
  assert.ok(res.body.includes("Hello from DevOps sample project"));

  console.log("All tests passed.");
})();
