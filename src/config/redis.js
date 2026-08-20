const { createClient } = require("redis");
const env = require("./env");

const redisClient = createClient({
  url: env.redisUrl
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error);
});

redisClient.on("connect", () => {
  console.log("Redis connecting...");
});

redisClient.on("ready", () => {
  console.log("Redis connection ready");
});

redisClient.on("reconnecting", () => {
  console.log("Redis reconnecting...");
});

async function connectRedis() {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
}

async function closeRedis() {
  if (redisClient.isOpen) {
    await redisClient.quit();
  }
}

module.exports = {
  redisClient,
  connectRedis,
  closeRedis
};