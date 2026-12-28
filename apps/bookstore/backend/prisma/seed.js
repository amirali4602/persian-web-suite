import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const catalogue = [
  { id: "shadows", title: "در ستایش سایه‌ها", author: "جون‌ایچیرو تانیزاکی", authorId: "tanizaki", publisher: "نشر چشمه", publisherId: "cheshmeh", category: "جستار", categoryId: "essay", price: 245000, isbn: "978-600-229-001-1", stock: 12, year: 1404, cover: "green", rating: "۴٫۸", blurb: "تأملی ظریف درباره‌ی زیبایی، نور، معماری و سایه‌ها؛ کتابی کوتاه که نگاه ما به جزئیات روزمره را تغییر می‌دهد.", tags: ["هنر", "زیبایی‌شناسی", "معماری"], featured: true },
  { id: "garden", title: "باغ واژه‌ها", author: "آنا گاوالدا", authorId: "gavalda", publisher: "نشر ثالث", publisherId: "sales", category: "داستان", categoryId: "fiction", price: 185000, isbn: "978-600-405-112-2", stock: 8, year: 1403, cover: "rust", rating: "۴٫۶", blurb: "مجموعه‌ای از داستان‌های کوتاه درباره‌ی آدم‌هایی که در میان شلوغی زندگی، راهی برای دوباره شروع کردن پیدا می‌کنند.", tags: ["داستان کوتاه", "ادبیات جهان"], featured: true },
  { id: "rain", title: "خانه‌ای در باران", author: "گلی ترقی", authorId: "taraghi", publisher: "نشر نیلوفر", publisherId: "niloufar", category: "داستان", categoryId: "fiction", price: 210000, isbn: "978-964-448-901-3", stock: 5, year: 1405, cover: "blue", rating: "۴٫۹", blurb: "روایت خانه، خاطره و بازگشت؛ داستانی آرام و عمیق از پیوند آدم‌ها با مکان‌هایی که در آن‌ها زندگی کرده‌اند.", tags: ["ادبیات فارسی", "خاطره"], featured: true },
  { id: "hafez", title: "گزیده‌ی غزلیات حافظ", author: "حافظ شیرازی", authorId: "hafez", publisher: "نشر سخن", publisherId: "sokhan", category: "شعر", categoryId: "poetry", price: 165000, isbn: "978-964-372-881-4", stock: 18, year: 1402, cover: "cream", rating: "۵٫۰", blurb: "گزیده‌ای خوش‌خوان از غزل‌های حافظ همراه با توضیح واژه‌ها و یادداشت‌های کوتاه برای خواندن روزانه.", tags: ["شعر کلاسیک", "ادبیات فارسی"], featured: false },
  { id: "thinking", title: "هنر شفاف اندیشیدن", author: "رولف دوبلی", authorId: "dobelli", publisher: "نشر چشمه", publisherId: "cheshmeh", category: "روان‌شناسی", categoryId: "psychology", price: 295000, isbn: "978-600-229-542-9", stock: 7, year: 1401, cover: "black", rating: "۴٫۵", blurb: "مروری کاربردی بر خطاهای رایج ذهن در تصمیم‌گیری و راه‌هایی برای دقیق‌تر فکر کردن در زندگی روزمره.", tags: ["تفکر", "تصمیم‌گیری"], featured: false },
  { id: "universe", title: "جهان در پوست گردو", author: "استیون هاوکینگ", authorId: "hawking", publisher: "نشر مازیار", publisherId: "maziar", category: "علم", categoryId: "science", price: 320000, isbn: "978-964-578-120-7", stock: 4, year: 1400, cover: "violet", rating: "۴٫۷", blurb: "سفری تصویری و قابل‌فهم به پرسش‌های بزرگ کیهان، زمان و فیزیک مدرن از نگاه یکی از برجسته‌ترین دانشمندان معاصر.", tags: ["فیزیک", "کیهان‌شناسی"], featured: false },
  { id: "smallthings", title: "چیزهای کوچک", author: "کلر کیگان", authorId: "keegan", publisher: "نشر برج", publisherId: "borj", category: "داستان", categoryId: "fiction", price: 155000, isbn: "978-622-725-440-1", stock: 14, year: 1405, cover: "orange", rating: "۴٫۷", blurb: "رمانی موجز درباره‌ی شجاعت اخلاقی و انتخاب‌های کوچکی که می‌توانند مسیر یک زندگی را عوض کنند.", tags: ["رمان", "ادبیات ایرلند"], featured: false },
  { id: "philosophy", title: "تسلی‌بخشی‌های فلسفه", author: "آلن دوباتن", authorId: "botton", publisher: "نشر ققنوس", publisherId: "ghoghnoos", category: "فلسفه", categoryId: "philosophy", price: 275000, isbn: "978-964-311-882-0", stock: 9, year: 1403, cover: "sand", rating: "۴٫۶", blurb: "شش فیلسوف و شش مسئله‌ی انسانی؛ از ناکامی و تنهایی تا کمبود پول و اضطراب، با نگاهی روشن و روزمره.", tags: ["فلسفه", "زندگی روزمره"], featured: false }
];

async function main() {
  const authors = [
    ["tanizaki", "جون‌ایچیرو تانیزاکی"], ["gavalda", "آنا گاوالدا"],
    ["taraghi", "گلی ترقی"], ["hafez", "حافظ شیرازی"],
    ["dobelli", "رولف دوبلی"], ["hawking", "استیون هاوکینگ"],
    ["keegan", "کلر کیگان"], ["botton", "آلن دوباتن"]
  ];
  const publishers = [
    ["cheshmeh", "نشر چشمه"], ["sales", "نشر ثالث"], ["niloufar", "نشر نیلوفر"],
    ["sokhan", "نشر سخن"], ["maziar", "نشر مازیار"], ["borj", "نشر برج"],
    ["ghoghnoos", "نشر ققنوس"]
  ];
  const categories = [
    ["fiction", "داستان"], ["poetry", "شعر"], ["philosophy", "فلسفه"],
    ["essay", "جستار"], ["science", "علم"], ["psychology", "روان‌شناسی"]
  ];
  for (const [id, name] of authors) await prisma.author.upsert({ where: { id }, update: { name }, create: { id, name } });
  for (const [id, name] of publishers) await prisma.publisher.upsert({ where: { id }, update: { name }, create: { id, name } });
  for (const [id, name] of categories) await prisma.category.upsert({ where: { id }, update: { name }, create: { id, name } });
  for (const book of catalogue) {
    await prisma.book.upsert({
      where: { id: book.id },
      update: {
        title: book.title, isbn: book.isbn, authorId: book.authorId,
        publisherId: book.publisherId, categoryId: book.categoryId,
        price: book.price, stock: book.stock, year: book.year,
        cover: book.cover, rating: book.rating, blurb: book.blurb,
        tags: book.tags, featured: book.featured
      },
      create: {
        id: book.id, title: book.title, isbn: book.isbn, authorId: book.authorId,
        publisherId: book.publisherId, categoryId: book.categoryId,
        price: book.price, stock: book.stock, year: book.year,
        cover: book.cover, rating: book.rating, blurb: book.blurb,
        tags: book.tags, featured: book.featured
      }
    });
  }
  console.log("Seeded " + catalogue.length + " Ketabkhane books.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
