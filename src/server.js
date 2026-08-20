const app = require("./app");
const env = require("./config/env");

const {
  testDatabaseConnection,
  closeDatabase
} = require("./config/db");

const {
  connectRedis,
  closeRedis
} = require("./config/redis");

let server;

async function startServer() {
  try {
    await testDatabaseConnection();

    await connectRedis();

    server = app.listen(env.port, () => {
      console.log(
        `URL Shortener API running on ${env.baseUrl}`
      );

      console.log(`Environment: ${env.nodeEnv}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);

    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      try {
        await closeRedis();

        await closeDatabase();

        console.log("Server shut down successfully");

        process.exit(0);
      } catch (error) {
        console.error("Shutdown error:", error);

        process.exit(1);
      }
    });
  } else {
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));

process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();