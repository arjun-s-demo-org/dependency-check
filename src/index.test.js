const request = require("supertest");
const app = require("./index");

let server;

// Start server before tests
beforeAll((done) => {
  server = app.listen(0, done);  // port 0 = random available port
});

// Close server after tests so Jest exits cleanly
afterAll((done) => {
  server.close(done);
});

describe("API Routes", () => {
  test("GET /health returns status ok", async () => {
    const res = await request(server).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("GET /api/hello returns message", async () => {
    const res = await request(server).get("/api/hello");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBeDefined();
  });
});