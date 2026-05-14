const assert = require("assert");
const { requestHandler } = require("../src/server");

function createMockResponse() {
  let body = "";
  let finish;
  const finished = new Promise((resolve) => {
    finish = resolve;
  });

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
      finish();
    },
    finished,
  };
  return res;
}

(async () => {
  const apiReq = { url: "/api/message", method: "GET", headers: {} };
  const apiRes = createMockResponse();

  requestHandler(apiReq, apiRes);
  await apiRes.finished;

  assert.strictEqual(apiRes.statusCode, 200, "Expected API status code 200");
  assert.strictEqual(apiRes.headers["Content-Type"], "application/json; charset=utf-8");
  const data = JSON.parse(apiRes.body);
  assert.strictEqual(data.message, "Hello from AI Resume Analyzer");

  const pageReq = { url: "/", method: "GET", headers: {} };
  const pageRes = createMockResponse();

  requestHandler(pageReq, pageRes);
  await pageRes.finished;

  assert.strictEqual(pageRes.statusCode, 200, "Expected page status code 200");
  assert.ok(pageRes.body.includes("DevOps Frontend"));

  console.log("All tests passed.");
})();
