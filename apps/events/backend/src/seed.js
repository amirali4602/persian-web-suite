import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const prisma = new PrismaClient();

const events = [
  { id: "event-indie", slug: "indie-night", title: "شب موسیقی مستقل", category: "موسیقی", description: "یک شب برای صداهای تازه؛ اجرای زنده‌ی چهار گروه مستقل با حال‌وهوای متفاوت.", startsAt: "2027-01-03T20:30:00+03:30", artwork: "coral", featured: true, organizer: ["org-seda", "استودیو صدا", "events@seda.example"], venue: ["venue-roberoo", "عمارت روبه‌رو", "roberoo", "تهران، خیابان انقلاب", "تهران"], tickets: [["ticket-indie-standard", "عادی", 750000, 120], ["ticket-indie-vip", "ویژه", 1200000, 24]] },
  { id: "event-theatre", slug: "the-last-room", title: "اتاق آخر", category: "تئاتر", description: "نمایشی درباره‌ی خاطره، انتخاب و گفت‌وگوهایی که دیر گفته می‌شوند.", startsAt: "2027-01-04T19:00:00+03:30", artwork: "violet", featured: true, organizer: ["org-scene", "گروه صحنه", "scene@example.test"], venue: ["venue-city-theatre", "سالن تئاتر شهر", "city-theatre", "رشت، میدان فرهنگ", "رشت"], tickets: [["ticket-theatre-balcony", "بالکن", 420000, 45], ["ticket-theatre-floor", "همکف", 650000, 30]] },
  { id: "event-photo", slug: "city-through-window", title: "شهر از پنجره", category: "نمایشگاه", description: "مجموعه‌ای از عکس‌های شهری درباره‌ی پنجره‌ها، آدم‌ها و لحظه‌های عبوری.", startsAt: "2027-01-06T11:00:00+03:30", artwork: "yellow", featured: false, organizer: ["org-gallery", "گالری هفت", "gallery@example.test"], venue: ["venue-gallery-seven", "گالری هفت", "gallery-seven", "تهران، خیابان کریم‌خان", "تهران"], tickets: [["ticket-photo-entry", "ورودی آزاد", 180000, 200]] },
  { id: "event-design", slug: "poster-story-workshop", title: "کارگاه پوستر و روایت", category: "کارگاه", description: "یک کارگاه عملی برای ساختن روایت بصری از ایده تا پوستر نهایی.", startsAt: "2027-01-06T16:00:00+03:30", artwork: "blue", featured: false, organizer: ["org-form", "مدرسه‌ی فرم", "form@example.test"], venue: ["venue-design-house", "خانه‌ی طراحی", "design-house", "تهران، خیابان طالقانی", "تهران"], tickets: [["ticket-design-workshop", "شرکت در کارگاه", 980000, 18]] },
  { id: "event-comedy", slug: "friday-laughs", title: "جمعه‌های خنده", category: "موسیقی", description: "استندآپ و موسیقی زنده در یک شب صمیمی و پرانرژی.", startsAt: "2027-01-09T21:00:00+03:30", artwork: "green", featured: false, organizer: ["org-city-nights", "شب‌های شهر", "nights@example.test"], venue: ["venue-cafe-theatre", "کافه تئاتر", "cafe-theatre", "کرمانشاه، بلوار شهید بهشتی", "کرمانشاه"], tickets: [["ticket-comedy-general", "عمومی", 520000, 90]] },
  { id: "event-family", slug: "colorful-stories", title: "قصه‌های رنگی", category: "خانواده", description: "نمایش تعاملی و موسیقی برای کودکان و خانواده‌ها.", startsAt: "2027-01-03T17:00:00+03:30", artwork: "pink", featured: false, organizer: ["org-play", "گروه بازی", "play@example.test"], venue: ["venue-baran", "تالار باران", "baran", "رشت، بلوار گیلان", "رشت"], tickets: [["ticket-family", "بلیت خانواده", 600000, 60]] }
];

export async function seed(client = prisma) {
  for (const item of events) {
    const [organizerId, organizerName, organizerEmail] = item.organizer;
    await client.organizer.upsert({
      where: { email: organizerEmail },
      create: { id: organizerId, name: organizerName, email: organizerEmail },
      update: { name: organizerName }
    });
    const [venueId, venueName, venueSlug, address, city] = item.venue;
    await client.venue.upsert({
      where: { slug: venueSlug },
      create: { id: venueId, name: venueName, slug: venueSlug, address, city },
      update: { name: venueName, address, city }
    });
    await client.event.upsert({
      where: { slug: item.slug },
      create: {
        id: item.id, slug: item.slug, title: item.title, category: item.category,
        description: item.description, startsAt: new Date(item.startsAt), artwork: item.artwork,
        featured: item.featured, organizerId, venueId
      },
      update: {
        title: item.title, category: item.category, description: item.description,
        startsAt: new Date(item.startsAt), artwork: item.artwork, featured: item.featured,
        organizerId, venueId
      }
    });
    for (const [id, title, price, capacity] of item.tickets) {
      await client.ticketType.upsert({
        where: { id },
        create: { id, eventId: item.id, title, price, capacity, availableCount: capacity },
        update: { title, price, capacity, eventId: item.id }
      });
    }
  }
  console.log("Seeded six Roydadino events; existing ticket availability was preserved.");
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && import.meta.url === pathToFileURL(invokedPath).href) {
  seed().catch((error) => { console.error(error); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
}
