const express = require("express");
const mongoose = require("mongoose");
const config = require("../config");
const notificationRoutes = require("./routes/notificationRoutes");

// Start the BullMQ worker (runs in this same process)
require("./workers/notificationWorker");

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
app.use("/notifications", notificationRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "Notification Service is running", timestamp: new Date().toISOString() });
});

// ─── Connect to MongoDB & Start ─────────────────────────────────
const startServer = async () => {
  try {
    await mongoose.connect(`${config.MONGO_URI}/${config.NOTIFICATION_DB}`);
    console.log(`📦 Notification Service connected to MongoDB (${config.NOTIFICATION_DB})`);

    app.listen(config.NOTIFICATION_SERVICE_PORT, () => {
      console.log(
        `🔔 Notification Service running on http://localhost:${config.NOTIFICATION_SERVICE_PORT}`
      );
    });
  } catch (err) {
    console.error("❌ Notification Service failed to start:", err.message);
    process.exit(1);
  }
};

startServer();
