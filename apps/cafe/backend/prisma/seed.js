import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const menu = [
  ["cafe-menu-espresso","اسپرسو","قهوه گرم","اسپرسوی دابل با کرمای غلیظ","تلخ و جدی",95000,[["size","تک",0],["size","دبل",35000]]],
  ["cafe-menu-americano","آمریکانو","قهوه گرم","اسپرسو با آب داغ","سبک و شفاف",115000,[["size","متوسط",0],["size","بزرگ",25000]]],
  ["cafe-menu-latte","لاته","قهوه گرم","اسپرسو و شیر بخار داده‌شده","کلاسیک",155000,[["size","متوسط",0],["size","بزرگ",35000],["milk","شیر معمولی",0],["milk","شیر جو دوسر",35000],["extras","شات اضافه",45000]]],
  ["cafe-menu-cappuccino","کاپوچینو","قهوه گرم","اسپرسو، شیر و فوم مخملی","متعادل",145000,[["size","متوسط",0],["size","بزرگ",30000],["extras","شات اضافه",45000]]],
  ["cafe-menu-mocha","موکا","قهوه گرم","ترکیب شکلات و اسپرسو","شیرین و شکلاتی",175000,[["size","متوسط",0],["size","بزرگ",35000],["milk","شیر جو دوسر",35000]]],
  ["cafe-menu-iced-latte","آیس لاته","قهوه سرد","اسپرسو و شیر خنک روی یخ","خنک و لطیف",165000,[["size","متوسط",0],["size","بزرگ",35000],["milk","شیر جو دوسر",35000],["sweetness","بدون شکر",0],["sweetness","شیرین",0]]],
  ["cafe-menu-cold-brew","کلد برو","قهوه سرد","قهوه دم‌آوری سرد با طعم نرم","خنک و میوه‌ای",150000,[["size","متوسط",0],["size","بزرگ",30000]]],
  ["cafe-menu-matcha","ماچا لاته","چای و ماچا","ماچای ژاپنی با شیر","گیاهی و آرام",185000,[["size","متوسط",0],["size","بزرگ",35000],["milk","شیر جو دوسر",35000]]],
  ["cafe-menu-cheesecake","چیزکیک روز","شیرینی","چیزکیک تازه‌ی روز","پیشنهاد باریستا",195000,[]],
  ["cafe-menu-croissant","کروسان کره‌ای","شیرینی","کروسان لایه‌ای و تازه","گرم و کره‌ای",125000,[]]
];

async function main() {
  const cafe = await prisma.cafe.upsert({
    where: { slug: "cafe-negar" },
    update: { name: "کافه‌نگار" },
    create: { id: "cafe-negar", name: "کافه‌نگار", slug: "cafe-negar" }
  });
  for (let n = 1; n <= 8; n++) {
    const label = String(n).padStart(2, "0");
    await prisma.cafeTable.upsert({
      where: { qrToken: `cafenegar-table-${label}-qr` },
      update: { cafeId: cafe.id, label },
      create: { id: `cafe-table-${label}`, cafeId: cafe.id, label, qrToken: `cafenegar-table-${label}-qr` }
    });
  }
  for (const [id,name,category,description,note,price,modifiers] of menu) {
    await prisma.cafeMenuItem.upsert({
      where: { id },
      update: { cafeId: cafe.id, name, category, description, note, price, isAvailable: true },
      create: { id, cafeId: cafe.id, name, category, description, note, price, isAvailable: true }
    });
    for (let i = 0; i < modifiers.length; i++) {
      const [group,modifierName,priceDelta] = modifiers[i];
      const modifierId = `${id}-modifier-${i+1}`;
      await prisma.modifier.upsert({
        where: { id: modifierId },
        update: { menuItemId: id, group, name: modifierName, priceDelta, isAvailable: true },
        create: { id: modifierId, menuItemId: id, group, name: modifierName, priceDelta, isAvailable: true }
      });
    }
  }
  console.log("Seeded Cafe Negar, 8 tables and 10 menu items.");
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
