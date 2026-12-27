import test from "node:test";
import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";
import { seedRestaurantCatalogue } from "../prisma/seed.js";

test("restaurant seed is deterministic and idempotent", {
  skip: process.env.RUN_DATABASE_INTEGRATION !== "true"
}, async () => {
  const prisma = new PrismaClient();
  try {
    const seededCount = await seedRestaurantCatalogue(prisma);
    const secondRunCount = await seedRestaurantCatalogue(prisma);
    assert.equal(seededCount, 4);
    assert.equal(secondRunCount, 4);

    const restaurants = await prisma.restaurant.findMany({
      where: { slug: { in: ["narenj", "dig-o-dizi", "pasta-room", "khane-kebab"] } },
      include: { branches: true, menuItems: true }
    });
    assert.equal(restaurants.length, 4);
    const narenj = restaurants.find((item) => item.slug === "narenj");
    assert.equal(narenj.branches.length, 1);
    assert.equal(narenj.menuItems.length, 3);
    assert.equal(narenj.menuItems.find((item) => item.name === "میرزاقاسمی").price, 185000);
  } finally {
    await prisma.$disconnect();
  }
});
