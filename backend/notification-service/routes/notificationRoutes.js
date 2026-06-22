const express = require("express");
const Notification = require("../models/Notification");
const notificationQueue = require("../queues/notificationQueue");

const router = express.Router();

// POST /notifications/notify — Add notification to BullMQ queue
router.post("/notify", async (req, res) => {
  try {
    const { type, userId, noteId, title } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, error: "userId is required" });
    }

    const job = await notificationQueue.add("send-notification", {
      type: type || "general",
      userId,
      noteId,
      title,
    });

    res.status(202).json({
      success: true,
      message: "Notification queued",
      jobId: job.id,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /notifications — Get all notifications
router.get("/", async (_req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, count: notifications.length, data: notifications });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /notifications/user/:userId — Get notifications for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, count: notifications.length, data: notifications });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
