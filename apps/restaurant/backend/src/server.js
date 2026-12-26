import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { pathToFileURL } from "node:url";
import { prisma } from "./database.js";

export function createApp({ prismaClient = prisma } = {}) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "1mb" }));

  // Liveness: the process is running. Database availability is reported separately.
  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok",
    application: "restaurant",
    timestamp: new Date().toISOString()
  }));

  // Readiness: only ready to receive database-backed traffic after a real query succeeds.
  app.get("/api/health/ready", async (_req, res) => {
    try {
      await prismaClient.$queryRawUnsafe("SELECT 1");
      return res.status(200).json({
        status: "ready",
        application: "restaurant",
        database: "connected",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("restaurant PostgreSQL readiness check failed:", error);
      return res.status(503).json({
        status: "not_ready",
        application: "restaurant",
        database: "disconnected",
        timestamp: new Date().toISOString()
      });
    }
  });

  app.get("/api/v1", (_req, res) => res.json({
    name: "چاشنی",
    version: "0.1.0",
    locale: "fa-IR",
    direction: "rtl"
  }));
  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41001);
  createApp().listen(port, "0.0.0.0", () => console.log("restaurant API listening on " + port));
}
