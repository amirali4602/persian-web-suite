import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { fileURLToPath } from "node:url";

const prisma = new PrismaClient();

export const catalogue = [
  { title: "پیراهن اورسایز", slug: "overshirt", description: "فرم آزاد با پارچه‌ی پنبه‌ای سنگین و دوخت تمیز برای استفاده‌ی روزانه.", collection: "لباس روزمره", variants: [
    ["OS-S-CRM","S","شیری",1280000,5],["OS-M-CRM","M","شیری",1280000,8],["OS-L-CRM","L","شیری",1280000,6],["OS-M-CHR","M","ذغالی",1280000,4],["OS-L-CHR","L","ذغالی",1280000,3]
  ]},
  { title: "ترنچ کوتاه", slug: "trench", description: "لایه‌ی سبک با یقه‌ی ساختارمند و جزئیات مینیمال.", collection: "لایه‌های بیرونی", variants: [
    ["TR-S-SND","S","خاکی",3450000,2],["TR-M-SND","M","خاکی",3450000,4],["TR-L-SND","L","خاکی",3550000,3],["TR-M-BLK","M","مشکی",3450000,5]
  ]},
  { title: "شلوار راسته", slug: "trousers", description: "خط صاف و پارچه‌ی خوش‌فرم با کمر قابل تنظیم.", collection: "لباس روزمره", variants: [
    ["PT-S-BLK","S","مشکی",1790000,6],["PT-M-BLK","M","مشکی",1790000,9],["PT-L-BLK","L","مشکی",1790000,5],["PT-M-STN","M","سنگی",1790000,3]
  ]},
  { title: "بافت یقه‌گرد", slug: "knit", description: "بافت نرم با برش ساده؛ مناسب لایه‌پوشی در روزهای خنک.", collection: "لباس روزمره", variants: [
    ["KN-S-OLV","S","زیتونی",2150000,3],["KN-M-OLV","M","زیتونی",2150000,7],["KN-L-OLV","L","زیتونی",2150000,4]
  ]},
  { title: "کیف پارچه‌ای استودیو", slug: "tote", description: "کیف روزمره‌ی بادوام با جیب داخلی و بند پهن.", collection: "اکسسوری", variants: [
    ["TB-ONE-NAT","ONE","طبیعی",690000,12],["TB-ONE-BLK","ONE","مشکی",690000,7]
  ]},
  { title: "کمربند مینیمال", slug: "belt", description: "چرم مصنوعی مات با سگک فلزی برس‌خورده.", collection: "اکسسوری", variants: [
    ["BL-S-BRN","S","قهوه‌ای",840000,4],["BL-M-BRN","M","قهوه‌ای",840000,5],["BL-L-BLK","L","مشکی",840000,6]
  ]}
];

export async function seedFashion(client = prisma) {
  const collectionTitles = ["لباس روزمره", "لایه‌های بیرونی", "اکسسوری"];
  const collections = new Map();
  for (const title of collectionTitles) {
    const slug = title === "لباس روزمره" ? "everyday" : title === "لایه‌های بیرونی" ? "outerwear" : "accessories";
    const row = await client.collection.upsert({
      where: { slug }, create: { title, slug }, update: { title }
    });
    collections.set(title, row.id);
  }

  for (const product of catalogue) {
    const row = await client.fashionProduct.upsert({
      where: { slug: product.slug },
      create: { title: product.title, slug: product.slug, description: product.description, collectionId: collections.get(product.collection) },
      update: { title: product.title, description: product.description, collectionId: collections.get(product.collection) }
    });
    for (const [sku, size, color, price, stock] of product.variants) {
      await client.productVariant.upsert({
        where: { sku },
        create: { productId: row.id, sku, size, color, price, stock },
        update: { productId: row.id, size, color, price }
      });
    }
  }

  await client.campaign.upsert({
    where: { id: "pooshak-form-study-026" },
    create: { id: "pooshak-form-study-026", title: "COLLECTION / 026 — FORM STUDY", discountPercent: 0, startsAt: new Date("2026-01-01T00:00:00.000Z"), endsAt: new Date("2027-01-01T00:00:00.000Z") },
    update: { title: "COLLECTION / 026 — FORM STUDY", discountPercent: 0, startsAt: new Date("2026-01-01T00:00:00.000Z"), endsAt: new Date("2027-01-01T00:00:00.000Z") }
  });
  return { products: catalogue.length, variants: catalogue.reduce((sum, item) => sum + item.variants.length, 0), collections: collections.size };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    const result = await seedFashion();
    console.log("Pooshak seed complete:", result);
  } finally {
    await prisma.$disconnect();
  }
}
