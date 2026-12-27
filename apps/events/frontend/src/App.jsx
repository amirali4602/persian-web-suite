import { useMemo, useState } from "react";

const events = [
  { id: "indie", title: "شب موسیقی مستقل", category: "موسیقی", date: "2027-01-03", time: "۲۰:۳۰", city: "تهران", venue: "عمارت روبه‌رو", address: "تهران، خیابان انقلاب", organizer: "استودیو صدا", art: "coral", featured: true, description: "یک شب برای صداهای تازه؛ اجرای زنده‌ی چهار گروه مستقل با حال‌وهوای متفاوت.", tickets: [{ id: "standard", title: "عادی", price: 750000, capacity: 120 }, { id: "vip", title: "ویژه", price: 1200000, capacity: 24 }] },
  { id: "theatre", title: "اتاق آخر", category: "تئاتر", date: "2027-01-04", time: "۱۹:۰۰", city: "رشت", venue: "سالن تئاتر شهر", address: "رشت، میدان فرهنگ", organizer: "گروه صحنه", art: "violet", featured: true, description: "نمایشی درباره‌ی خاطره، انتخاب و گفت‌وگوهایی که دیر گفته می‌شوند.", tickets: [{ id: "balcony", title: "بالکن", price: 420000, capacity: 45 }, { id: "floor", title: "همکف", price: 650000, capacity: 30 }] },
  { id: "photo", title: "شهر از پنجره", category: "نمایشگاه", date: "2027-01-06", time: "۱۱:۰۰", city: "تهران", venue: "گالری هفت", address: "تهران، خیابان کریم‌خان", organizer: "گالری هفت", art: "yellow", featured: false, description: "مجموعه‌ای از عکس‌های شهری درباره‌ی پنجره‌ها، آدم‌ها و لحظه‌های عبوری.", tickets: [{ id: "entry", title: "ورودی آزاد", price: 180000, capacity: 200 }] },
  { id: "design", title: "کارگاه پوستر و روایت", category: "کارگاه", date: "2027-01-06", time: "۱۶:۰۰", city: "تهران", venue: "خانه‌ی طراحی", address: "تهران، خیابان طالقانی", organizer: "مدرسه‌ی فرم", art: "blue", featured: false, description: "یک کارگاه عملی برای ساختن روایت بصری از ایده تا پوستر نهایی.", tickets: [{ id: "workshop", title: "شرکت در کارگاه", price: 980000, capacity: 18 }] },
  { id: "comedy", title: "جمعه‌های خنده", category: "موسیقی", date: "2027-01-09", time: "۲۱:۰۰", city: "کرمانشاه", venue: "کافه تئاتر", address: "کرمانشاه، بلوار شهید بهشتی", organizer: "شب‌های شهر", art: "green", featured: false, description: "استندآپ و موسیقی زنده در یک شب صمیمی و پرانرژی.", tickets: [{ id: "general", title: "عمومی", price: 520000, capacity: 90 }] },
  { id: "family", title: "قصه‌های رنگی", category: "خانواده", date: "2027-01-03", time: "۱۷:۰۰", city: "رشت", venue: "تالار باران", address: "رشت، بلوار گیلان", organizer: "گروه بازی", art: "pink", featured: false, description: "نمایش تعاملی و موسیقی برای کودکان و خانواده‌ها.", tickets: [{ id: "family", title: "بلیت خانواده", price: 600000, capacity: 60 }] }
];
const categories = ["همه", "موسیقی", "تئاتر", "نمایشگاه", "کارگاه", "خانواده"];
const dateOptions = [{ value: "all", label: "همه", aria: "نمایش همه‌ی تاریخ‌ها" }, { value: "2027-01-03", label: "۳ دی", aria: "نمایش رویدادهای ۳ دی" }, { value: "2027-01-04", label: "۴ دی", aria: "نمایش رویدادهای ۴ دی" }, { value: "2027-01-06", label: "۶ دی", aria: "نمایش رویدادهای ۶ دی" }, { value: "2027-01-09", label: "۹ دی", aria: "نمایش رویدادهای ۹ دی" }];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const formatDate = (date) => new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(date + "T12:00:00"));

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [date, setDate] = useState("all");
  const [selected, setSelected] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [quantity, setQuantity] = useState("1");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const visibleEvents = useMemo(() => events.filter((event) => {
    const matchesCategory = category === "همه" || event.category === category;
    const matchesDate = date === "all" || event.date === date;
    const text = `${event.title} ${event.venue} ${event.city} ${event.organizer} ${event.description}`.toLowerCase();
    return matchesCategory && matchesDate && text.includes(query.trim().toLowerCase());
  }), [category, date, query]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedEvents = events.filter((event) => favorites.includes(event.id));

  function openEvent(event) {
    setSelected(event);
    setTicket(event.tickets[0]);
    setQuantity("1");
  }
  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addTicket() {
    const signature = `${selected.id}|${ticket.id}`;
    const line = { signature, eventId: selected.id, title: selected.title, date: selected.date, time: selected.time, venue: selected.venue, ticket: ticket.title, price: ticket.price, quantity: Number(quantity) };
    setCart((current) => {
      const existing = current.find((item) => item.signature === signature);
      return existing ? current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + Number(quantity) } : item) : [...current, line];
    });
    setSelected(null);
  }
  function changeQuantity(signature, amount) {
    setCart((current) => current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }
  function checkout() {
    setOrder({ count: cartCount, total: cartTotal, items: cart });
    setCart([]);
    setCartOpen(false);
  }

  return <main className="events-shell" dir="rtl">
    <header className="events-header"><a href="#home" className="events-logo">رویدادینو<span>●</span></a><nav><a href="#discover">کشف رویداد</a><a href="#dates">تقویم</a><a href="#about">درباره‌ی ما</a></nav><div className="events-actions"><button onClick={() => setFavoritesOpen(true)} aria-label={`رویدادهای ذخیره‌شده، ${favorites.length.toLocaleString("fa-IR")}`}>♡ <b>{favorites.length.toLocaleString("fa-IR")}</b></button><button className="events-cart" onClick={() => setCartOpen(true)} aria-label={`سبد بلیت، ${cartCount.toLocaleString("fa-IR")} بلیت`}>سبد بلیت <b>{cartCount.toLocaleString("fa-IR")}</b></button></div></header>

    <section className="events-hero" id="home"><div className="events-copy"><span className="events-kicker">LIFE HAPPENS OUT THERE / 2027</span><h1>برای لحظه‌ای<br /><em>که می‌ماند.</em></h1><p>رویدادهای الهام‌بخش اطرافت را کشف کن، جای خودت را انتخاب کن و آماده‌ی یک خاطره‌ی تازه شو.</p><a href="#discover">کشف رویدادها <b>←</b></a></div><div className="hero-poster" role="img" aria-label="پوستر رویدادهای زنده"><div className="poster-sun"></div><strong>LIVE<br />YOUR<br />NIGHT</strong><small>EVENTS / CULTURE / PEOPLE</small><span>۰۱ — ۲۰۲۷</span></div></section>

    <section className="discovery" id="discover"><div className="discovery-heading"><div><span className="events-kicker">FIND YOUR NEXT MOMENT</span><h2>قرار بعدی‌ات را پیدا کن.</h2><p>از یک اجرای زنده تا یک تجربه‌ی تازه.</p></div><span>{visibleEvents.length.toLocaleString("fa-IR")} رویداد</span></div>
      <div className="date-nav" id="dates"><div className="date-label"><b>تقویم رویدادها</b><small>دی ۱۴۰۵</small></div><div className="date-options" role="group" aria-label="انتخاب تاریخ">{dateOptions.map((item) => <button key={item.value} aria-label={item.aria} aria-pressed={date === item.value} className={date === item.value ? "date-active" : ""} onClick={() => setDate(item.value)}><span>{item.label}</span>{item.value !== "all" && <small>{item.value.slice(-2).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</small>}</button>)}</div></div>
      <div className="event-tools"><label className="event-search"><span>⌕</span><input aria-label="جست‌وجوی رویداد، مکان یا شهر" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام رویداد، سالن یا شهر..." /></label><div className="event-categories" role="group" aria-label="دسته‌بندی رویدادها">{categories.map((item) => <button key={item} className={category === item ? "event-category active" : "event-category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      <div className="event-grid">{visibleEvents.map((event, index) => <article className={event.featured ? "event-card event-featured" : "event-card"} key={event.id}><div className={`event-art ${event.art}`}><span className="event-art-label">{event.category} / ۰{index + 1}</span><strong>{event.title}</strong><small>{event.city} · {formatDate(event.date)}</small><button className={favorites.includes(event.id) ? "event-heart saved" : "event-heart"} onClick={() => toggleFavorite(event.id)} aria-label={favorites.includes(event.id) ? `حذف ${event.title} از ذخیره‌شده‌ها` : `ذخیره‌ی ${event.title}`} aria-pressed={favorites.includes(event.id)}>♡</button></div><div className="event-card-body"><div className="event-card-meta"><span>{event.time}</span><span>{event.venue}</span></div><h3>{event.title}</h3><p>{event.description}</p><div className="event-card-bottom"><span>از {formatPrice(Math.min(...event.tickets.map((item) => item.price)))}</span><button onClick={() => openEvent(event)}>جزئیات و بلیت <b>←</b></button></div></div></article>)}{visibleEvents.length === 0 && <div className="events-empty"><strong>رویدادی با این مشخصات پیدا نشد.</strong><p>تاریخ، دسته‌بندی یا عبارت جست‌وجو را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); setDate("all"); }}>نمایش همه‌ی رویدادها</button></div>}</div>
    </section>

    <section className="events-about" id="about"><span className="events-kicker">MAKE ROOM FOR SOMETHING NEW</span><h2>شهر، صحنه‌ی اتفاق‌های تازه است.</h2><p>رویدادینو کمک می‌کند از برنامه‌های روزمره فاصله بگیری و تجربه‌ای را پیدا کنی که ارزش به خاطر سپردن دارد.</p></section>
    <footer className="events-footer"><strong>رویدادینو<span>●</span></strong><span>زندگی، بیرون از روزمرگی اتفاق می‌افتد.</span><span>نسخه‌ی آزمایشی کشف رویداد</span></footer>

    {selected && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="event-detail" role="dialog" aria-modal="true" aria-labelledby="event-detail-title"><button className="events-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="events-kicker">{selected.category} / EVENT DETAILS</span><h2 id="event-detail-title">{selected.title}</h2><p>{selected.description}</p><div className="event-facts"><span>◷ {formatDate(selected.date)} · {selected.time}</span><span>⌖ {selected.venue} · {selected.city}</span><small>{selected.address}</small></div><div className="ticket-options"><strong>نوع بلیت</strong>{selected.tickets.map((item) => <button key={item.id} className={ticket.id === item.id ? "ticket-active" : ""} aria-pressed={ticket.id === item.id} onClick={() => setTicket(item)}><span>{item.title}</span><b>{formatPrice(item.price)}</b><small>{item.capacity.toLocaleString("fa-IR")} ظرفیت اولیه</small></button>)}</div><label className="ticket-quantity">تعداد بلیت<select aria-label="تعداد بلیت" value={quantity} onChange={(event) => setQuantity(event.target.value)}>{["1", "2", "3", "4"].map((item) => <option key={item} value={item}>{Number(item).toLocaleString("fa-IR")}</option>)}</select></label><div className="ticket-total"><span>جمع انتخاب</span><strong>{formatPrice(ticket.price * Number(quantity))}</strong></div><button className="add-ticket" onClick={addTicket}>افزودن بلیت به سبد</button></section></div>}

    {cartOpen && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="event-detail events-cart-panel" role="dialog" aria-modal="true" aria-labelledby="events-cart-title"><button className="events-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="events-kicker">YOUR NEXT MOMENT</span><h2 id="events-cart-title">سبد بلیت</h2>{cart.length === 0 ? <p>هنوز بلیتی انتخاب نکرده‌ای.</p> : <>{cart.map((item) => <article className="ticket-line" key={item.signature}><div><strong>{item.title}</strong><small>{item.ticket} · {formatDate(item.date)} · {item.venue}</small><span>{formatPrice(item.price)}</span></div><div className="ticket-quantity-controls"><button aria-label={`کم کردن بلیت ${item.title}`} onClick={() => changeQuantity(item.signature, -1)}>−</button><b>{item.quantity.toLocaleString("fa-IR")}</b><button aria-label={`زیاد کردن بلیت ${item.title}`} onClick={() => changeQuantity(item.signature, 1)}>＋</button></div></article>)}<div className="ticket-total"><span>جمع بلیت‌ها</span><strong>{formatPrice(cartTotal)}</strong></div><p className="events-demo">این سبد نمایشی است و به درگاه پرداخت یا سامانه‌ی صدور بلیت متصل نیست.</p><button className="add-ticket" onClick={checkout}>ثبت سفارش آزمایشی</button></>}</section></div>}

    {favoritesOpen && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setFavoritesOpen(false); }}><section className="event-detail events-cart-panel" role="dialog" aria-modal="true" aria-labelledby="favorites-title"><button className="events-close" onClick={() => setFavoritesOpen(false)} aria-label="بستن">×</button><span className="events-kicker">SAVED EVENTS</span><h2 id="favorites-title">رویدادهای ذخیره‌شده</h2>{savedEvents.length === 0 ? <p>هنوز رویدادی ذخیره نکرده‌ای.</p> : savedEvents.map((event) => <article className="saved-event" key={event.id}><strong>{event.title}</strong><span>{formatDate(event.date)} · {event.venue}</span><button onClick={() => toggleFavorite(event.id)}>حذف</button></article>)}</section></div>}

    {order && <div className="events-overlay"><section className="event-detail order-confirmation" role="dialog" aria-modal="true" aria-labelledby="events-order-title"><span className="events-kicker">BOOKING PREVIEW</span><h2 id="events-order-title">سفارش آزمایشی آماده شد.</h2><p>{order.count.toLocaleString("fa-IR")} بلیت در سفارش نمایشی شما قرار گرفت.</p><div className="order-event-list">{order.items.map((item) => <span key={item.signature}>{item.title} · {item.ticket} × {item.quantity.toLocaleString("fa-IR")}</span>)}</div><div className="ticket-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="events-demo">این تأیید فقط در مرورگر نمایش داده می‌شود و رزروی در سرور ثبت نشده است.</p><button className="add-ticket" onClick={() => setOrder(null)}>بازگشت به رویدادها</button></section></div>}
  </main>;
}
export default App;
