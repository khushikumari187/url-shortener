const dotenv = require("dotenv");

dotenv.config();

const requiredEnv = [
  "DATABASE_URL",
  "REDIS_URL",
  "JWT_SECRET",
  "BASE_URL"
];

for (const variable of requiredEnv) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",

  port: Number(process.env.PORT) || 3000,

  databaseUrl: process.env.DATABASE_URL,

  redisUrl: process.env.REDIS_URL,

  jwtSecret: process.env.JWT_SECRET,

  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

  baseUrl: process.env.BASE_URL.replace(/\/$/, ""),

  rateLimitWindowMs:
    Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000,

  rateLimitMax:
    Number(process.env.RATE_LIMIT_MAX) || 100,

  bcryptSaltRounds:
    Number(process.env.BCRYPT_SALT_ROUNDS) || 12
};

module.exports = env;