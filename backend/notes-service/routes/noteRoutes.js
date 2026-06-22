const express = require("express");
const Note = require("../models/Note");
const { getCache, setCache, invalidateCache } = require("../cache/redisClient");
const config = require("../../config");

const router = express.Router();

// POST /notes — Create a new note & trigger notification
router.post("/", async (req, res) => {
  try {
    const { title, content, userId, tags } = req.body;
    const note = await Note.create({ title, content, userId, tags });

    // Invalidate notes list cache
    await invalidateCache("notes:*");

    // Trigger notification via Notification Service
    try {
      await fetch(`${config.NOTIFICATION_SERVICE_URL}/notifications/notify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "note_created",
          userId: note.userId,
          noteId: note._id.toString(),
          title: note.title,
        }),
      });
    } catch (notifErr) {
      console.warn("⚠️  Could not reach Notification Service:", notifErr.message);
    }

    res.status(201).json({ success: true, data: note });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /notes — Get all notes (cached)
router.get("/", async (_req, res) => {
  try {
    const cacheKey = "notes:all";
    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json({ success: true, count: cached.length, data: cached, source: "cache" });
    }

    const notes = await Note.find().sort({ createdAt: -1 });
    await setCache(cacheKey, notes);
    res.json({ success: true, count: notes.length, data: notes, source: "database" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /notes/:id — Get note by ID (cached)
router.get("/:id", async (req, res) => {
  try {
    const cacheKey = `notes:${req.params.id}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json({ success: true, data: cached, source: "cache" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, error: "Note not found" });
    }

    await setCache(cacheKey, note);
    res.json({ success: true, data: note, source: "database" });
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(400).json({ success: false, error: "Invalid note ID format" });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT /notes/:id — Update a note
router.put("/:id", async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, tags },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ success: false, error: "Note not found" });
    }

    // Invalidate relevant caches
    await invalidateCache("notes:*");

    res.json({ success: true, data: note });
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(400).json({ success: false, error: "Invalid note ID format" });
    }
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /notes/:id — Delete a note
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, error: "Note not found" });
    }

    // Invalidate relevant caches
    await invalidateCache("notes:*");

    res.json({ success: true, message: "Note deleted", data: note });
  } catch (err) {
    if (err.kind === "ObjectId") {
      return res.status(400).json({ success: false, error: "Invalid note ID format" });
    }
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
