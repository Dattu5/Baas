const Redis = require("ioredis");
const config = require("../../config");

const redis = new Redis({
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  maxRetriesPerRequest: 3,
  retryStrategy(times) {
    if (times > 3) {
      console.warn("⚠️  Redis connection failed — caching disabled");
      return null; // stop retrying
    }
    return Math.min(times * 200, 2000);
  },
});

redis.on("connect", () => console.log("🔴 Redis connected"));
redis.on("error", (err) => console.error("Redis error:", err.message));

const CACHE_TTL = 60; // seconds

/**
 * Get cached data by key
 */
const getCache = async (key) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

/**
 * Set cache with TTL
 */
const setCache = async (key, data) => {
  try {
    await redis.set(key, JSON.stringify(data), "EX", CACHE_TTL);
  } catch {
    // silently fail — caching is non-critical
  }
};

/**
 * Invalidate cache keys matching a pattern
 */
const invalidateCache = async (pattern) => {
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch {
    // silently fail
  }
};

module.exports = { redis, getCache, setCache, invalidateCache };
