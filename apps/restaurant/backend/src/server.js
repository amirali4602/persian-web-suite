import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/health", (_req, res) => res.status(200).json({
    status: "ok",
    application: "restaurant",
    database: process.env.DATABASE_URL ? "configured" : "not_configured",
    timestamp: new Date().toISOString()
  }));
  app.get("/api/v1", (_req, res) => res.json({ name: "چاشنی", version: "0.1.0", locale: "fa-IR", direction: "rtl" }));
  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}
const port = Number(process.env.PORT ?? 41001);
if (process.env.NODE_ENV !== "test") createApp().listen(port, "0.0.0.0", () => console.log("restaurant API listening on " + port));
