import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_EVENTS_API_URL || "http://localhost:41005";
const categories = ["همه", "موسیقی", "تئاتر", "نمایشگاه", "کارگاه", "خانواده"];
const dateOptions = [
  { value: "all", label: "همه", aria: "نمایش همه‌ی تاریخ‌ها" },
  { value: "2027-01-03", label: "۱۳ دی", aria: "نمایش رویدادهای ۱۳ دی" },
  { value: "2027-01-04", label: "۱۴ دی", aria: "نمایش رویدادهای ۱۴ دی" },
  { value: "2027-01-06", label: "۱۶ دی", aria: "نمایش رویدادهای ۱۶ دی" },
  { value: "2027-01-09", label: "۱۹ دی", aria: "نمایش رویدادهای ۱۹ دی" }
];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const formatDate = (value) => new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(value));

async function api(path, options) {
  const response = await fetch(API + path, {
    ...options,
    headers: { ...(options?.body ? { "content-type": "application/json" } : {}), ...options?.headers }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || "ارتباط با سرور رویدادها برقرار نشد.");
  return body;
}

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [date, setDate] = useState("all");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [quantity, setQuantity] = useState("1");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [customer, setCustomer] = useState({ customerName: "", customerEmail: "" });
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [cartError, setCartError] = useState("");
  const [order, setOrder] = useState(null);

  async function loadEvents(signal) {
    setLoading(true);
    setLoadError("");
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (category !== "همه") params.set("category", category);
      if (date !== "all") params.set("date", date);
      const result = await api("/api/v1/events?" + params.toString(), { signal });
      setEvents(result.events || []);
    } catch (error) {
      if (error.name !== "AbortError") setLoadError(error.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => loadEvents(controller.signal), 120);
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [query, category, date]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartEstimate = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedEvents = events.filter((event) => favorites.includes(event.id));

  function openEvent(event) {
    setSelected(event);
    setTicket(event.ticketTypes[0] || null);
    setQuantity("1");
  }
  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addTicket() {
    if (!selected || !ticket) return;
    if (cart.length && cart[0].eventId !== selected.id) {
      setCartError("برای هر رویداد یک رزرو جداگانه ثبت کن؛ ابتدا سبد فعلی را نهایی کن.");
      return;
    }
    const amount = Number(quantity);
    const existing = cart.find((item) => item.signature === ticket.id);
    if ((existing?.quantity || 0) + amount > 4 || cartCount + amount > 10) {
      setCartError("حداکثر ۴ بلیت از هر نوع و ۱۰ بلیت در هر رزرو مجاز است.");
      return;
    }
    const signature = ticket.id;
    setCart((current) => {
      const existing = current.find((item) => item.signature === signature);
      return existing
        ? current.map((item) => item.signature === signature ? { ...item, quantity: Math.min(item.quantity + amount, ticket.availableCount) } : item)
        : [...current, {
          signature, eventId: selected.id, eventTitle: selected.title, eventDate: selected.startsAt,
          venue: selected.venue.name, ticketTypeId: ticket.id, ticketTitle: ticket.title,
          price: ticket.price, quantity: amount
        }];
    });
    setCartError("");
    setSelected(null);
  }
  function changeQuantity(signature, amount) {
    setCart((current) => current.map((item) => item.signature === signature
      ? { ...item, quantity: Math.max(0, Math.min(item.quantity + amount, 4)) } : item)
      .filter((item) => item.quantity > 0));
  }
  async function checkout(event) {
    event.preventDefault();
    if (!cart.length) return;
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const result = await api("/api/v1/events/" + cart[0].eventId + "/bookings", {
        method: "POST",
        body: JSON.stringify({
          customerName: customer.customerName,
          customerEmail: customer.customerEmail,
          tickets: cart.map((item) => ({ ticketTypeId: item.ticketTypeId, quantity: item.quantity }))
        })
      });
      setOrder(result.booking);
      setCart([]);
      setCartOpen(false);
      setCustomer({ customerName: "", customerEmail: "" });
      await loadEvents();
    } catch (error) {
      setCheckoutError(error.message);
      await loadEvents();
    } finally {
      setCheckoutBusy(false);
    }
  }

  return <main className="events-shell" dir="rtl">
    <header className="events-header"><a href="#home" className="events-logo">رویدادینو<span>●</span></a><nav><a href="#discover">کشف رویداد</a><a href="#dates">تقویم</a><a href="#about">درباره‌ی ما</a></nav><div className="events-actions"><button onClick={() => setFavoritesOpen(true)} aria-label={`رویدادهای ذخیره‌شده، ${favorites.length.toLocaleString("fa-IR")}`}>♡ <b>{favorites.length.toLocaleString("fa-IR")}</b></button><button className="events-cart" onClick={() => setCartOpen(true)} aria-label={`سبد بلیت، ${cartCount.toLocaleString("fa-IR")} بلیت`}>سبد بلیت <b>{cartCount.toLocaleString("fa-IR")}</b></button></div></header>

    <section className="events-hero" id="home"><div className="events-copy"><span className="events-kicker">LIFE HAPPENS OUT THERE / 2027</span><h1>برای لحظه‌ای<br /><em>که می‌ماند.</em></h1><p>رویدادهای الهام‌بخش اطرافت را کشف کن، جای خودت را انتخاب کن و آماده‌ی یک خاطره‌ی تازه شو.</p><a href="#discover">کشف رویدادها <b>←</b></a></div><div className="hero-poster" role="img" aria-label="پوستر رویدادهای زنده"><div className="poster-sun"></div><strong>LIVE<br />YOUR<br />NIGHT</strong><small>EVENTS / CULTURE / PEOPLE</small><span>۰۱ — ۲۰۲۷</span></div></section>

    <section className="discovery" id="discover"><div className="discovery-heading"><div><span className="events-kicker">FIND YOUR NEXT MOMENT</span><h2>قرار بعدی‌ات را پیدا کن.</h2><p>از یک اجرای زنده تا یک تجربه‌ی تازه.</p></div><span>{events.length.toLocaleString("fa-IR")} رویداد</span></div>
      <div className="date-nav" id="dates"><div className="date-label"><b>تقویم رویدادها</b><small>دی ۱۴۰۵</small></div><div className="date-options" role="group" aria-label="انتخاب تاریخ">{dateOptions.map((item) => <button key={item.value} aria-label={item.aria} aria-pressed={date === item.value} className={date === item.value ? "date-active" : ""} onClick={() => setDate(item.value)}><span>{item.label}</span>{item.value !== "all" && <small>۱۴۰۵</small>}</button>)}</div></div>
      <div className="event-tools"><label className="event-search"><span>⌕</span><input aria-label="جست‌وجوی رویداد، مکان یا شهر" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام رویداد، سالن یا شهر..." /></label><div className="event-categories" role="group" aria-label="دسته‌بندی رویدادها">{categories.map((item) => <button key={item} className={category === item ? "event-category active" : "event-category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      {loading ? <div className="events-empty" role="status">در حال دریافت رویدادها…</div> : loadError ? <div className="events-empty" role="alert"><strong>{loadError}</strong><button onClick={() => loadEvents()}>تلاش دوباره</button></div> : <div className="event-grid">{events.map((event, index) => <article className={event.featured ? "event-card event-featured" : "event-card"} key={event.id}><div className={`event-art ${event.artwork}`}><span className="event-art-label">{event.category} / ۰{index + 1}</span><strong>{event.title}</strong><small>{event.venue.city} · {formatDate(event.startsAt)}</small><button className={favorites.includes(event.id) ? "event-heart saved" : "event-heart"} onClick={() => toggleFavorite(event.id)} aria-label={favorites.includes(event.id) ? `حذف ${event.title} از ذخیره‌شده‌ها` : `ذخیره‌ی ${event.title}`} aria-pressed={favorites.includes(event.id)}>♡</button></div><div className="event-card-body"><div className="event-card-meta"><span>{new Date(event.startsAt).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran" })}</span><span>{event.venue.name}</span></div><h3>{event.title}</h3><p>{event.description}</p><div className="event-card-bottom"><span>از {formatPrice(Math.min(...event.ticketTypes.map((item) => item.price)))}</span><button aria-label={`جزئیات رویداد ${event.title}`} onClick={() => openEvent(event)}>جزئیات و بلیت <b>←</b></button></div></div></article>)}{events.length === 0 && <div className="events-empty"><strong>رویدادی با این مشخصات پیدا نشد.</strong><p>تاریخ، دسته‌بندی یا عبارت جست‌وجو را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); setDate("all"); }}>نمایش همه‌ی رویدادها</button></div>}</div>}
    </section>

    <section className="events-about" id="about"><span className="events-kicker">MAKE ROOM FOR SOMETHING NEW</span><h2>شهر، صحنه‌ی اتفاق‌های تازه است.</h2><p>رویدادینو کمک می‌کند از برنامه‌های روزمره فاصله بگیری و تجربه‌ای را پیدا کنی که ارزش به خاطر سپردن دارد.</p></section>
    <footer className="events-footer"><strong>رویدادینو<span>●</span></strong><span>زندگی، بیرون از روزمرگی اتفاق می‌افتد.</span><span>رزروها ثبت می‌شوند؛ پرداخت آنلاین هنوز متصل نیست.</span></footer>

    {selected && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="event-detail" role="dialog" aria-modal="true" aria-labelledby="event-detail-title"><button className="events-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="events-kicker">{selected.category} / EVENT DETAILS</span><h2 id="event-detail-title">{selected.title}</h2><p>{selected.description}</p><div className="event-facts"><span>◷ {formatDate(selected.startsAt)} · {new Date(selected.startsAt).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran" })}</span><span>⌖ {selected.venue.name} · {selected.venue.city}</span><small>{selected.venue.address}</small><small>برگزارکننده: {selected.organizer.name}</small></div><div className="ticket-options"><strong>نوع بلیت</strong>{selected.ticketTypes.map((item) => <button key={item.id} className={ticket?.id === item.id ? "ticket-active" : ""} aria-pressed={ticket?.id === item.id} disabled={item.availableCount < 1} onClick={() => setTicket(item)}><span>{item.title}</span><b>{formatPrice(item.price)}</b><small>{item.availableCount.toLocaleString("fa-IR")} ظرفیت باقی‌مانده</small></button>)}</div><label className="ticket-quantity">تعداد بلیت<select aria-label="تعداد بلیت" value={quantity} onChange={(event) => setQuantity(event.target.value)}>{["1", "2", "3", "4"].map((item) => <option key={item} value={item}>{Number(item).toLocaleString("fa-IR")}</option>)}</select></label><div className="ticket-total"><span>جمع انتخاب</span><strong>{formatPrice((ticket?.price || 0) * Number(quantity))}</strong></div><button className="add-ticket" disabled={!ticket || ticket.availableCount < Number(quantity)} onClick={addTicket}>افزودن بلیت به سبد</button>{cartError && <p className="events-demo" role="alert">{cartError}</p>}</section></div>}

    {cartOpen && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="event-detail events-cart-panel" role="dialog" aria-modal="true" aria-labelledby="events-cart-title"><button className="events-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="events-kicker">YOUR NEXT MOMENT</span><h2 id="events-cart-title">سبد بلیت</h2>{cart.length === 0 ? <p>هنوز بلیتی انتخاب نکرده‌ای.</p> : <><form onSubmit={checkout}><div className="checkout-fields"><label>نام و نام خانوادگی<input required minLength="2" maxLength="100" value={customer.customerName} onChange={(event) => setCustomer({ ...customer, customerName: event.target.value })} /></label><label>ایمیل<input type="email" required maxLength="254" value={customer.customerEmail} onChange={(event) => setCustomer({ ...customer, customerEmail: event.target.value })} /></label></div>{cart.map((item) => <article className="ticket-line" key={item.signature}><div><strong>{item.eventTitle}</strong><small>{item.ticketTitle} · {formatDate(item.eventDate)} · {item.venue}</small><span>{formatPrice(item.price)}</span></div><div className="ticket-quantity-controls"><button type="button" aria-label={`کم کردن بلیت ${item.ticketTitle}`} onClick={() => changeQuantity(item.signature, -1)}>−</button><b>{item.quantity.toLocaleString("fa-IR")}</b><button type="button" aria-label={`زیاد کردن بلیت ${item.ticketTitle}`} onClick={() => changeQuantity(item.signature, 1)}>＋</button></div></article>)}<div className="ticket-total"><span>برآورد سبد</span><strong>{formatPrice(cartEstimate)}</strong></div><p className="events-demo">مبلغ نهایی در سرور محاسبه می‌شود. رزرو ثبت‌شده در انتظار پرداخت است؛ درگاه پرداخت متصل نیست.</p>{checkoutError && <p className="events-demo" role="alert">{checkoutError}</p>}<button className="add-ticket" type="submit" disabled={checkoutBusy}>{checkoutBusy ? "در حال ثبت رزرو…" : "ثبت رزرو و دریافت بلیت"}</button></form></>}</section></div>}

    {favoritesOpen && <div className="events-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setFavoritesOpen(false); }}><section className="event-detail events-cart-panel" role="dialog" aria-modal="true" aria-labelledby="favorites-title"><button className="events-close" onClick={() => setFavoritesOpen(false)} aria-label="بستن">×</button><span className="events-kicker">SAVED EVENTS</span><h2 id="favorites-title">رویدادهای ذخیره‌شده</h2>{savedEvents.length === 0 ? <p>هنوز رویدادی ذخیره نکرده‌ای.</p> : savedEvents.map((event) => <article className="saved-event" key={event.id}><strong>{event.title}</strong><span>{formatDate(event.startsAt)} · {event.venue.name}</span><button onClick={() => toggleFavorite(event.id)}>حذف</button></article>)}</section></div>}

    {order && <div className="events-overlay"><section className="event-detail order-confirmation" role="dialog" aria-modal="true" aria-labelledby="events-order-title"><span className="events-kicker">BOOKING RECEIVED</span><h2 id="events-order-title">رزرو ثبت شد.</h2><p>{order.event.title} · شماره رزرو {order.bookingNumber}</p><div className="order-event-list">{order.tickets.map((item) => <span key={item.id}>{item.ticketTitle} · {item.qrToken}</span>)}</div><div className="ticket-total"><span>مبلغ رزرو</span><strong>{formatPrice(order.total)}</strong></div><p className="events-demo">بلیت‌ها صادر شده‌اند و وضعیت رزرو «در انتظار پرداخت» است. توکن‌های یکتای بالا شناسه‌ی بلیت هستند؛ پرداخت و اعتبارسنجی ورودی هنوز فعال نیست.</p><button className="add-ticket" onClick={() => setOrder(null)}>بازگشت به رویدادها</button></section></div>}
  </main>;
}

export default App;
