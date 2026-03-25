const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", version: process.env.npm_package_version });
});

// Sample API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from NVD Test Project!" });
});

// Only start server if run directly (not when imported by tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;