const express = require("express");
const mongoose = require("mongoose");
const config = require("../config");
const noteRoutes = require("./routes/noteRoutes");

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
app.use("/notes", noteRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "Notes Service is running", timestamp: new Date().toISOString() });
});

// ─── Connect to MongoDB & Start ─────────────────────────────────
const startServer = async () => {
  try {
    await mongoose.connect(`${config.MONGO_URI}/${config.NOTES_DB}`);
    console.log(`📦 Notes Service connected to MongoDB (${config.NOTES_DB})`);

    app.listen(config.NOTES_SERVICE_PORT, () => {
      console.log(`📝 Notes Service running on http://localhost:${config.NOTES_SERVICE_PORT}`);
    });
  } catch (err) {
    console.error("❌ Notes Service failed to start:", err.message);
    process.exit(1);
  }
};

startServer();
