const express = require("express");
const mongoose = require("mongoose");
const config = require("../config");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

// Enable CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// ─── Routes ─────────────────────────────────────────────────────
app.use("/users", userRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "User Service is running", timestamp: new Date().toISOString() });
});

// ─── Connect to MongoDB & Start ─────────────────────────────────
const startServer = async () => {
  try {
    await mongoose.connect(`${config.MONGO_URI}/${config.USER_DB}`);
    console.log(`📦 User Service connected to MongoDB (${config.USER_DB})`);

    app.listen(config.USER_SERVICE_PORT, () => {
      console.log(`👤 User Service running on http://localhost:${config.USER_SERVICE_PORT}`);
    });
  } catch (err) {
    console.error("❌ User Service failed to start:", err.message);
    process.exit(1);
  }
};

startServer();
