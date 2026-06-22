// Shared configuration for all services
module.exports = {
  // Service ports
  GATEWAY_PORT: 3000,
  USER_SERVICE_PORT: 3001,
  NOTES_SERVICE_PORT: 3002,
  NOTIFICATION_SERVICE_PORT: 3003,

  // Service URLs
  USER_SERVICE_URL: "http://localhost:3001",
  NOTES_SERVICE_URL: "http://localhost:3002",
  NOTIFICATION_SERVICE_URL: "http://localhost:3003",

  // MongoDB
  MONGO_URI: "mongodb://localhost:27017",
  USER_DB: "users_db",
  NOTES_DB: "notes_db",
  NOTIFICATION_DB: "notifications_db",

  // Redis
  REDIS_HOST: "127.0.0.1",
  REDIS_PORT: 6379,

  // BullMQ
  NOTIFICATION_QUEUE: "notification-queue",
};
