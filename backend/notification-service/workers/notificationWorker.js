const { Worker } = require("bullmq");
const Notification = require("../models/Notification");
const config = require("../../config");

const worker = new Worker(
  config.NOTIFICATION_QUEUE,
  async (job) => {
    console.log(`🔔 Processing notification job ${job.id}:`, job.data);

    const { type, userId, noteId, title } = job.data;

    // Build notification message
    let message;
    switch (type) {
      case "note_created":
        message = `New note created: "${title}" (ID: ${noteId})`;
        break;
      case "note_updated":
        message = `Note updated: "${title}" (ID: ${noteId})`;
        break;
      case "note_deleted":
        message = `Note deleted: "${title}" (ID: ${noteId})`;
        break;
      default:
        message = `Notification: ${title || "No details"}`;
    }

    // Save notification to database
    const notification = await Notification.create({
      type: type || "general",
      userId,
      message,
      metadata: { noteId, title, jobId: job.id },
      status: "sent",
    });

    console.log(`✅ Notification saved: ${notification._id}`);
    return { notificationId: notification._id.toString(), message };
  },
  {
    connection: {
      host: config.REDIS_HOST,
      port: config.REDIS_PORT,
    },
    concurrency: 5,
  }
);

worker.on("completed", (job, result) => {
  console.log(`✅ Job ${job.id} completed:`, result);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} failed:`, err.message);
});

console.log(`👷 Notification worker started, listening on "${config.NOTIFICATION_QUEUE}"`);

module.exports = worker;
