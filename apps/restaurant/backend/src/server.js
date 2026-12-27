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
    version: "0.2.0",
    locale: "fa-IR",
    direction: "rtl"
  }));

  app.get("/api/v1/restaurants", async (_req, res) => {
    try {
      const restaurants = await prismaClient.restaurant.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          branches: { select: { id: true, name: true, address: true } }
        },
        orderBy: { name: "asc" },
        take: 100
      });
      return res.status(200).json({ data: restaurants });
    } catch (error) {
      console.error("restaurant catalogue query failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.get("/api/v1/restaurants/:slug", async (req, res) => {
    try {
      const restaurant = await prismaClient.restaurant.findUnique({
        where: { slug: req.params.slug },
        include: {
          branches: { select: { id: true, name: true, address: true } },
          menuItems: {
            where: { available: true },
            orderBy: { name: "asc" },
            select: { id: true, name: true, description: true, price: true }
          }
        }
      });
      if (!restaurant) return res.status(404).json({ error: "RESTAURANT_NOT_FOUND" });
      return res.status(200).json({ data: restaurant });
    } catch (error) {
      console.error("restaurant detail query failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.post("/api/v1/branches/:branchId/reservations", async (req, res) => {
    const guestName = typeof req.body?.guestName === "string" ? req.body.guestName.trim() : "";
    const startsAt = typeof req.body?.startsAt === "string" ? new Date(req.body.startsAt) : null;
    const partySize = req.body?.partySize;

    if (
      guestName.length < 2 ||
      guestName.length > 100 ||
      !startsAt ||
      Number.isNaN(startsAt.getTime()) ||
      startsAt.getTime() <= Date.now() ||
      !Number.isInteger(partySize) ||
      partySize < 1 ||
      partySize > 20
    ) {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        message: "نام مهمان، زمان آینده و تعداد ۱ تا ۲۰ نفر الزامی است."
      });
    }

    try {
      const result = await prismaClient.$transaction(async (tx) => {
        // Serialize reservation decisions per branch. The following aggregate runs
        // after any previous holder commits, preventing concurrent overbooking.
        const lockedBranches = await tx.$queryRaw`SELECT "id" FROM "Branch" WHERE "id" = ${req.params.branchId} FOR UPDATE`;
        if (lockedBranches.length === 0) return { notFound: true };

        const branch = await tx.branch.findUnique({
          where: { id: req.params.branchId },
          select: { id: true, reservationCapacity: true, reservationDurationMinutes: true }
        });
        if (!branch) return { notFound: true };

        if (
          !Number.isInteger(branch.reservationCapacity) || branch.reservationCapacity < 1 ||
          !Number.isInteger(branch.reservationDurationMinutes) || branch.reservationDurationMinutes < 1
        ) {
          throw new Error("Invalid branch reservation configuration");
        }

        const durationMs = branch.reservationDurationMinutes * 60_000;
        const lowerBound = new Date(startsAt.getTime() - durationMs);
        const upperBound = new Date(startsAt.getTime() + durationMs);
        const occupied = await tx.reservation.aggregate({
          where: {
            branchId: branch.id,
            status: { not: "cancelled" },
            startsAt: { gt: lowerBound, lt: upperBound }
          },
          _sum: { partySize: true }
        });
        const occupiedPartySize = occupied._sum.partySize ?? 0;
        if (occupiedPartySize + partySize > branch.reservationCapacity) {
          return { capacityExceeded: true };
        }

        const reservation = await tx.reservation.create({
          data: {
            branchId: branch.id,
            guestName,
            startsAt,
            partySize
          },
          select: {
            id: true,
            branchId: true,
            guestName: true,
            startsAt: true,
            partySize: true,
            status: true,
            createdAt: true
          }
        });
        return { reservation };
      });

      if (result.notFound) return res.status(404).json({ error: "BRANCH_NOT_FOUND" });
      if (result.capacityExceeded) {
        return res.status(409).json({
          error: "RESERVATION_CAPACITY_EXCEEDED",
          message: "در این بازه ظرفیت کافی برای این تعداد مهمان باقی نمانده است."
        });
      }
      return res.status(201).json({ data: result.reservation });
    } catch (error) {
      console.error("restaurant reservation creation failed:", error);
      return res.status(500).json({ error: "INTERNAL_ERROR" });
    }
  });

  app.use((req, res) => res.status(404).json({ error: "NOT_FOUND", path: req.path }));
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 41001);
  createApp().listen(port, "0.0.0.0", () => console.log("restaurant API listening on " + port));
}
