import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { createClient } from "redis";

const app = express();
const port = Number(process.env.PORT || 3000);
const mongoUri =
  process.env.MONGODB_URI || "mongodb://localhost:27017/horizon";
const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

app.disable("x-powered-by");
app.use(cors());
app.use(express.json());

const redis = createClient({ url: redisUrl });
redis.on("error", (error) => {
  console.error("Redis error:", error.message);
});

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    services: {
      mongodb:
        mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      redis: redis.isReady ? "connected" : "disconnected",
    },
  });
});

app.get("/", (_request, response) => {
  response.json({
    name: "Horizon API",
    status: "running",
  });
});

async function start() {
  await Promise.all([
    mongoose.connect(mongoUri),
    redis.connect(),
  ]);

  app.listen(port, "0.0.0.0", () => {
    console.log(`Horizon API listening on http://localhost:${port}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Closing connections.`);

  await Promise.allSettled([
    mongoose.disconnect(),
    redis.quit(),
  ]);

  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

start().catch((error) => {
  console.error("Failed to start Horizon API:", error);
  process.exit(1);
});
