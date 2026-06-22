const { Queue } = require("bullmq");
const config = require("../../config");

const notificationQueue = new Queue(config.NOTIFICATION_QUEUE, {
  connection: {
    host: config.REDIS_HOST,
    port: config.REDIS_PORT,
  },
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: { count: 100 },
    removeOnFail: { count: 50 },
  },
});

console.log(`📮 BullMQ queue "${config.NOTIFICATION_QUEUE}" initialized`);

module.exports = notificationQueue;
