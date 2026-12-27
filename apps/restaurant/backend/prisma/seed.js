import { PrismaClient } from "@prisma/client";
import { pathToFileURL } from "node:url";

const seedRestaurants = [
  {
    id: "seed-restaurant-narenj",
    slug: "narenj",
    name: "نارنج",
    description: "غذاهای شمالی با سبزی‌های تازه و دستورهای خانگی.",
    branch: { id: "seed-branch-narenj", name: "شعبه گلسار", address: "رشت، گلسار" },
    menu: [
      { id: "seed-menu-narenj-mirza", name: "میرزاقاسمی", description: "بادمجان دودی، سیر تازه و تخم‌مرغ", price: 185000 },
      { id: "seed-menu-narenj-baghali", name: "باقالی‌قاتق", description: "باقالی رشتی، شوید و تخم‌مرغ", price: 210000 },
      { id: "seed-menu-narenj-kabab", name: "کباب ترش", description: "گوشت مزه‌دارشده با رب انار", price: 390000 }
    ]
  },
  {
    id: "seed-restaurant-dizi",
    slug: "dig-o-dizi",
    name: "دیگ و دیزی",
    description: "دیزی سنگی و خوراک‌های آرام‌پز، هر روز تازه.",
    branch: { id: "seed-branch-dizi", name: "شعبه منظریه", address: "رشت، منظریه" },
    menu: [
      { id: "seed-menu-dizi-stone", name: "دیزی سنگی", description: "گوشت گوسفندی، نخود و لوبیا", price: 275000 },
      { id: "seed-menu-dizi-kashk", name: "کشک بادمجان", description: "بادمجان کبابی، کشک و نعنا", price: 165000 }
    ]
  },
  {
    id: "seed-restaurant-pasta",
    slug: "pasta-room",
    name: "پاستا روم",
    description: "پاستاهای دست‌ساز با سس‌های روز و مواد تازه.",
    branch: { id: "seed-branch-pasta", name: "شعبه معلم", address: "رشت، معلم" },
    menu: [
      { id: "seed-menu-pasta-alfredo", name: "پاستا آلفردو", description: "مرغ گریل، قارچ و سس خامه‌ای", price: 320000 },
      { id: "seed-menu-pasta-pesto", name: "پاستا پستو", description: "ریحان، گردو و پنیر پارمزان", price: 295000 }
    ]
  },
  {
    id: "seed-restaurant-kebab",
    slug: "khane-kebab",
    name: "خانه کباب",
    description: "کباب زغالی و برنج ایرانی با عطر کره محلی.",
    branch: { id: "seed-branch-kebab", name: "شعبه منظریه", address: "رشت، منظریه" },
    menu: [
      { id: "seed-menu-kebab-koobideh", name: "کباب کوبیده", description: "دو سیخ گوشت تازه با برنج ایرانی", price: 340000 },
      { id: "seed-menu-kebab-joojeh", name: "جوجه زعفرانی", description: "مرغ زعفرانی با دورچین", price: 310000 }
    ]
  }
];

export async function seedRestaurantCatalogue(prismaClient) {
  for (const item of seedRestaurants) {
    await prismaClient.restaurant.upsert({
      where: { slug: item.slug },
      create: {
        id: item.id,
        slug: item.slug,
        name: item.name,
        description: item.description
      },
      update: { name: item.name, description: item.description }
    });

    const restaurant = await prismaClient.restaurant.findUnique({ where: { slug: item.slug }, select: { id: true } });
    await prismaClient.branch.upsert({
      where: { id: item.branch.id },
      create: { id: item.branch.id, restaurantId: restaurant.id, name: item.branch.name, address: item.branch.address },
      update: { restaurantId: restaurant.id, name: item.branch.name, address: item.branch.address }
    });

    for (const menuItem of item.menu) {
      await prismaClient.menuItem.upsert({
        where: { id: menuItem.id },
        create: { ...menuItem, restaurantId: restaurant.id, available: true },
        update: { ...menuItem, restaurantId: restaurant.id, available: true }
      });
    }
  }

  return seedRestaurants.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const prisma = new PrismaClient();
  try {
    const count = await seedRestaurantCatalogue(prisma);
    console.log(`Seeded ${count} Chashni restaurants (idempotent).`);
  } catch (error) {
    console.error("Chashni seed failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}
