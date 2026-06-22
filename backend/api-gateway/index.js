const express = require("express");
const rateLimit = require("express-rate-limit");
const config = require("../config");

const app = express();
app.use(express.json());

// ─── Rate Limiting ──────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later." },
});
app.use(limiter);

// ─── Health Check ───────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "API Gateway is running", timestamp: new Date().toISOString() });
});

// ─── Proxy Helper ───────────────────────────────────────────────
const proxyRequest = async (serviceUrl, path, req, res) => {
  try {
    const url = `${serviceUrl}${path}`;
    const options = {
      method: req.method,
      headers: { "Content-Type": "application/json" },
    };

    if (["POST", "PUT", "PATCH"].includes(req.method)) {
      options.body = JSON.stringify(req.body);
    }

    const response = await fetch(url, options);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error(`Gateway proxy error → ${serviceUrl}${path}:`, err.message);
    res.status(502).json({ error: "Service unavailable", details: err.message });
  }
};

// ─── User Service Routes ────────────────────────────────────────
app.all("/api/users*", async (req, res) => {
  const path = req.originalUrl.replace("/api/users", "/users");
  await proxyRequest(config.USER_SERVICE_URL, path, req, res);
});

// ─── Notes Service Routes ───────────────────────────────────────
app.all("/api/notes*", async (req, res) => {
  const path = req.originalUrl.replace("/api/notes", "/notes");
  await proxyRequest(config.NOTES_SERVICE_URL, path, req, res);
});

// ─── Notification Service Routes ────────────────────────────────
app.all("/api/notifications*", async (req, res) => {
  const path = req.originalUrl.replace("/api/notifications", "/notifications");
  await proxyRequest(config.NOTIFICATION_SERVICE_URL, path, req, res);
});

// ─── 404 Fallback ───────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ─── Start ──────────────────────────────────────────────────────
app.listen(config.GATEWAY_PORT, () => {
  console.log(`🚪 API Gateway running on http://localhost:${config.GATEWAY_PORT}`);
});
