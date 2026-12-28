import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:41001";
const categories = ["همه", "ایرانی", "سنتی", "بین‌الملل"];
const presentation = {
  narenj: { area: "رشت · گلسار", category: "ایرانی", rating: "۴٫۸", time: "۲۵–۳۵ دقیقه", price: "اقتصادی", accent: "orange", tags: ["میرزاقاسمی", "باقالی‌قاتق", "کباب ترش"] },
  "dig-o-dizi": { area: "رشت · منظریه", category: "سنتی", rating: "۴٫۶", time: "۳۰–۴۰ دقیقه", price: "متوسط", accent: "green", tags: ["دیزی سنگی", "کشک بادمجان"] },
  "pasta-room": { area: "رشت · معلم", category: "بین‌الملل", rating: "۴٫۷", time: "۲۰–۳۰ دقیقه", price: "متوسط", accent: "red", tags: ["آلفردو", "پستو"] },
  "khane-kebab": { area: "رشت · منظریه", category: "ایرانی", rating: "۴٫۵", time: "۳۵–۴۵ دقیقه", price: "متوسط", accent: "gold", tags: ["کوبیده", "جوجه زعفرانی"] }
};
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const messageForError = (error) => error?.message || "ارتباط با سرویس چاشنی برقرار نشد. دوباره تلاش کن.";

async function readJson(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || "در دریافت اطلاعات مشکلی پیش آمد.");
    error.status = response.status;
    throw error;
  }
  return body;
}

function mapRestaurant(item) {
  return {
    ...presentation[item.slug],
    id: item.slug,
    slug: item.slug,
    name: item.name,
    description: item.description ?? "",
    branches: item.branches ?? []
  };
}

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [catalogueLoading, setCatalogueLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [reservationForm, setReservationForm] = useState({ name: "", date: "", time: "19:00", guests: "2" });
  const [reservationError, setReservationError] = useState("");
  const [reservationSubmitting, setReservationSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [checkoutForm, setCheckoutForm] = useState({ customerName: "", customerPhone: "" });
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutSubmitting, setCheckoutSubmitting] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [orderTracking, setOrderTracking] = useState(null);
  const [trackingError, setTrackingError] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);

  async function loadCatalogue(signal) {
    setCatalogueLoading(true);
    setCatalogueError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/restaurants`, { signal });
      const body = await readJson(response);
      setRestaurants((body.data ?? []).map(mapRestaurant));
    } catch (error) {
      if (error.name !== "AbortError") setCatalogueError(messageForError(error));
    } finally {
      if (!signal?.aborted) setCatalogueLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadCatalogue(controller.signal);
    return () => controller.abort();
  }, []);

  const visibleRestaurants = useMemo(() => restaurants.filter((item) => {
    const matchesCategory = category === "همه" || item.category === category;
    const matchesQuery = `${item.name} ${item.area ?? ""} ${(item.tags ?? []).join(" ")}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [restaurants, category, query]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  async function openRestaurant(restaurant) {
    setSelected({ ...restaurant, menu: [], menuLoading: true, menuError: "" });
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/restaurants/${encodeURIComponent(restaurant.slug)}`);
      const body = await readJson(response);
      setSelected((current) => current?.slug === restaurant.slug
        ? { ...current, ...body.data, menu: body.data.menuItems ?? [], menuLoading: false, menuError: "" }
        : current);
    } catch (error) {
      setSelected((current) => current?.slug === restaurant.slug
        ? { ...current, menuLoading: false, menuError: messageForError(error) }
        : current);
    }
  }

  function addToCart(restaurant, menuItem) {
    const branchId = restaurant.branches?.[0]?.id;
    if (!branchId) {
      setNotice("برای این رستوران شعبه‌ی قابل سفارش ثبت نشده است.");
      return;
    }
    if (cart.length > 0 && cart[0].restaurantSlug !== restaurant.slug) {
      setNotice("هر سفارش باید از یک رستوران باشد؛ ابتدا سبد فعلی را خالی کن.");
      return;
    }
    setCart((current) => {
      const existing = current.find((item) => item.id === menuItem.id);
      if (existing) return current.map((item) => item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, {
        ...menuItem,
        restaurant: restaurant.name,
        restaurantSlug: restaurant.slug,
        branchId,
        quantity: 1
      }];
    });
    setNotice(`${menuItem.name} به سبد اضافه شد`);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }

  async function submitReservation(event) {
    event.preventDefault();
    setReservationError("");
    if (!reservation?.branchId) {
      setReservationError("برای این رستوران هنوز شعبه‌ای جهت رزرو ثبت نشده است.");
      return;
    }
    setReservationSubmitting(true);
    try {
      const startsAt = new Date(`${reservationForm.date}T${reservationForm.time}:00`).toISOString();
      const response = await fetch(`${API_BASE_URL}/api/v1/branches/${encodeURIComponent(reservation.branchId)}/reservations`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          guestName: reservationForm.name.trim(),
          startsAt,
          partySize: Number(reservationForm.guests)
        })
      });
      const body = await readJson(response);
      setReservation({ open: false, confirmed: true, restaurant: reservation.restaurant, data: body.data });
      setNotice("درخواست رزرو در سامانه ثبت شد.");
    } catch (error) {
      setReservationError(error.status === 400
        ? "اطلاعات رزرو معتبر نیست؛ تاریخ آینده و تعداد مهمان را بررسی کن."
        : error.status === 409
          ? "ظرفیت این بازه تکمیل شده است؛ لطفاً ساعت دیگری را انتخاب کن."
          : messageForError(error));
    } finally {
      setReservationSubmitting(false);
    }
  }

  async function submitOrder(event) {
    event.preventDefault();
    setCheckoutError("");
    if (cart.length === 0 || !cart[0].branchId) {
      setCheckoutError("سبد سفارش یا شعبه‌ی انتخاب‌شده معتبر نیست.");
      return;
    }
    setCheckoutSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/orders`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          branchId: cart[0].branchId,
          customerName: checkoutForm.customerName.trim(),
          customerPhone: checkoutForm.customerPhone.trim(),
          fulfillmentMethod: "pickup",
          items: cart.map((item) => ({ menuItemId: item.id, quantity: item.quantity }))
        })
      });
      const body = await readJson(response);
      setOrderTracking(null);
      setTrackingError("");
      setOrderConfirmation(body.data);
      setCart([]);
      setCartOpen(false);
      setNotice("سفارش با موفقیت در چاشنی ثبت شد.");
    } catch (error) {
      setCheckoutError(error.status === 409
        ? "یکی از غذاها دیگر موجود نیست؛ منو را بررسی و دوباره تلاش کن."
        : error.status === 400
          ? "اطلاعات تماس یا سبد سفارش معتبر نیست."
          : messageForError(error));
    } finally {
      setCheckoutSubmitting(false);
    }
  }

  async function loadOrderTracking() {
    if (!orderConfirmation?.trackingToken) return;
    setTrackingLoading(true);
    setTrackingError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/orders/track`, { headers: { authorization: `Bearer ${orderConfirmation.trackingToken}` } });
      const body = await readJson(response);
      setOrderTracking(body.data);
    } catch (error) {
      setTrackingError(messageForError(error));
    } finally {
      setTrackingLoading(false);
    }
  }
  return <main className="shell" dir="rtl">
    <nav className="nav">
      <a className="brand" href="#top" aria-label="چاشنی، صفحه‌ی اصلی">چاشنی<span>.</span></a>
      <div className="nav-links"><a href="#discover">رستوران‌ها</a><a href="#how">چطور کار می‌کند؟</a></div>
      <button className="nav-action" onClick={() => setCartOpen(true)} aria-label={`سبد سفارش، ${cartCount} قلم`}>سبد سفارش <b>{cartCount.toLocaleString("fa-IR")}</b></button>
    </nav>

    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow">طعم خوب، نزدیک‌تر از همیشه <i /></div>
        <h1>برای حالِ خوب،<br /><em>یک میز بچین.</em></h1>
        <p>رستوران‌های شهر را کشف کن، منوها را با خیال راحت ببین و انتخاب بعدی‌ات را همین‌جا انجام بده.</p>
        <div className="hero-actions"><a className="primary" href="#discover">کشف رستوران‌ها <b>←</b></a><span>منتخب‌های رشت، برای شروع</span></div>
      </div>
      <div className="hero-art" aria-label="تصویر گرافیکی غذا و میز" role="img">
        <div className="plate plate-back" /><div className="plate plate-front"><span>چاشنی</span><small>از شهر تو</small></div>
        <span className="art-note note-top">تازه و روزانه</span><span className="art-note note-bottom">Rasht · 2026</span>
      </div>
    </section>

    <section className="discover" id="discover">
      <div className="section-heading"><div><span className="eyebrow">انتخاب با توست</span><h2>امروز چی می‌چسبه؟</h2></div><span className="result-count">{visibleRestaurants.length.toLocaleString("fa-IR")} رستوران</span></div>
      <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="جست‌وجوی رستوران یا غذا" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام رستوران، محله یا غذای دلخواه..." /><kbd>جست‌وجو</kbd></label>
      <div className="category-list" role="group" aria-label="دسته‌بندی رستوران‌ها">{categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="restaurant-grid">
        {catalogueLoading && <div className="api-state" role="status">در حال دریافت رستوران‌ها از چاشنی…</div>}
        {catalogueError && <div className="api-error" role="alert"><strong>دریافت رستوران‌ها ناموفق بود.</strong><p>{catalogueError}</p><button onClick={() => loadCatalogue()}>تلاش دوباره</button></div>}
        {!catalogueLoading && !catalogueError && visibleRestaurants.map((item, index) => <article className={`restaurant-card ${item.accent ?? ""}`} key={item.id}>
          <button className="card-visual" onClick={() => openRestaurant(item)} aria-label={`مشاهده‌ی منوی ${item.name}`}><span className="visual-index">۰{index + 1}</span><span className="visual-stamp">{item.category ?? "رستوران"}</span><span className="visual-title">{item.name}</span></button>
          <div className="card-body"><div className="card-title"><h3>{item.name}</h3><span className="rating">★ {item.rating ?? "جدید"}</span></div><p>{item.description}</p><div className="card-meta"><span>⌖ {item.area ?? item.branches?.[0]?.address}</span><span>◷ {item.time ?? "ثبت سفارش"}</span></div><div className="card-bottom"><span>{item.price ?? "مشاهده منو"}</span><button onClick={() => openRestaurant(item)}>مشاهده منو <b>←</b></button></div></div>
        </article>)}
        {!catalogueLoading && !catalogueError && visibleRestaurants.length === 0 && <div className="empty-state"><strong>چیزی پیدا نکردیم.</strong><p>عبارت دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); }}>پاک کردن فیلترها</button></div>}
      </div>
    </section>

    <section className="how" id="how"><span className="eyebrow">ساده و بی‌دردسر</span><h2>از انتخاب تا تجربه، سه قدم فاصله است.</h2><div className="how-grid"><article><b>۰۱</b><h3>کشف کن</h3><p>رستوران و غذای مناسب حال‌وهوایت را پیدا کن.</p></article><article><b>۰۲</b><h3>بررسی کن</h3><p>منو، قیمت و اطلاعات هر رستوران را ببین.</p></article><article><b>۰۳</b><h3>برنامه‌ریزی کن</h3><p>غذا را به سبد اضافه کن یا برای میزت درخواست رزرو بساز.</p></article></div></section>
    <footer><strong>چاشنی<span>.</span></strong><span>یک انتخاب خوش‌طعم، برای هر روز.</span><span>نسخه‌ی آزمایشی تجربه‌ی مشتری</span></footer>

    {selected && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="modal-close" onClick={() => setSelected(null)} aria-label="بستن">×</button>
        <span className="eyebrow">{selected.area ?? selected.branches?.[0]?.address} · امتیاز {selected.rating ?? "جدید"}</span><h2 id="detail-title">{selected.name}</h2><p>{selected.description}</p>
        <div className="menu-list"><h3>منوی پیشنهادی</h3>
          {selected.menuLoading && <p className="api-state" role="status">در حال دریافت منو…</p>}
          {selected.menuError && <p className="api-error" role="alert">{selected.menuError}</p>}
          {!selected.menuLoading && !selected.menuError && selected.menu.length === 0 && <p>فعلاً آیتمی در منو ثبت نشده است.</p>}
          {selected.menu.map((item) => <article className="menu-item" key={item.id}><div><strong>{item.name}</strong><p>{item.description}</p><span>{formatPrice(item.price)}</span></div><button onClick={() => addToCart(selected, item)}>افزودن +</button></article>)}
        </div>
        <button className="reserve-link" disabled={selected.menuLoading || !selected.branches?.length} onClick={() => { setReservationError(""); setReservationForm((form) => ({ ...form, restaurant: selected.name })); setReservation({ open: true, restaurant: selected.name, branchId: selected.branches?.[0]?.id }); setSelected(null); }}>درخواست رزرو میز</button>
      </section>
    </div>}

    {reservation?.open && <div className="modal-backdrop"><form className="detail-modal reservation-form" role="dialog" aria-modal="true" aria-labelledby="reserve-title" onSubmit={submitReservation}><button type="button" className="modal-close" onClick={() => setReservation(null)} aria-label="بستن">×</button><span className="eyebrow">قرار خوش‌طعم شما</span><h2 id="reserve-title">رزرو میز در {reservation.restaurant}</h2>{reservationError && <p className="api-error" role="alert">{reservationError}</p>}<label>نام شما<input required minLength="2" maxLength="100" value={reservationForm.name} onChange={(event) => setReservationForm({ ...reservationForm, name: event.target.value })} placeholder="نام و نام خانوادگی" /></label><div className="form-row"><label>تاریخ<input required type="date" min={new Date().toISOString().slice(0, 10)} value={reservationForm.date} onChange={(event) => setReservationForm({ ...reservationForm, date: event.target.value })} /></label><label>ساعت<select value={reservationForm.time} onChange={(event) => setReservationForm({ ...reservationForm, time: event.target.value })}><option value="18:00">۱۸:۰۰</option><option value="19:00">۱۹:۰۰</option><option value="20:00">۲۰:۰۰</option><option value="21:00">۲۱:۰۰</option></select></label></div><label>تعداد نفرات<select value={reservationForm.guests} onChange={(event) => setReservationForm({ ...reservationForm, guests: event.target.value })}><option value="2">۲ نفر</option><option value="3">۳ نفر</option><option value="4">۴ نفر</option><option value="5">۵ نفر</option><option value="6">۶ نفر</option></select></label><button className="primary submit-reservation" type="submit" disabled={reservationSubmitting}>{reservationSubmitting ? "در حال ثبت…" : "ثبت درخواست رزرو"}</button></form></div>}

    {reservation?.confirmed && <div className="modal-backdrop"><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="confirmed-title"><button className="modal-close" onClick={() => setReservation(null)} aria-label="بستن">×</button><span className="eyebrow">درخواست ثبت شد · کد {reservation.data?.id}</span><h2 id="confirmed-title">ممنون، {reservation.data?.guestName}!</h2><p>درخواست شما برای {reservation.restaurant} در تاریخ {new Date(reservation.data.startsAt).toLocaleString("fa-IR")} و برای {reservation.data.partySize.toLocaleString("fa-IR")} نفر در سامانه ثبت شد. وضعیت فعلی: در انتظار تأیید رستوران.</p><button className="primary" onClick={() => setReservation(null)}>متوجه شدم</button></section></div>}

    {cartOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="detail-modal cart-modal" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="modal-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="eyebrow">انتخاب‌های خوشمزه</span><h2 id="cart-title">سبد سفارش</h2>{cart.length === 0 ? <p>سبدت هنوز خالی است. از منوی رستوران‌ها چیزی انتخاب کن.</p> : <>{cart.map((item) => <article className="cart-item" key={item.id}><div><strong>{item.name}</strong><small>{item.restaurant} · {formatPrice(item.price)}</small></div><div className="quantity"><button aria-label={`کم کردن ${item.name}`} onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity.toLocaleString("fa-IR")}</span><button aria-label={`زیاد کردن ${item.name}`} onClick={() => changeQuantity(item.id, 1)}>+</button></div></article>)}<div className="cart-total"><span>جمع سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><form className="reservation-form checkout-form" onSubmit={submitOrder}><span className="eyebrow">ثبت سفارش · تحویل حضوری</span><label>نام شما<input required minLength="2" maxLength="100" value={checkoutForm.customerName} onChange={(event) => setCheckoutForm({ ...checkoutForm, customerName: event.target.value })} placeholder="نام و نام خانوادگی" /></label><label>شماره تماس<input required type="tel" minLength="7" maxLength="20" value={checkoutForm.customerPhone} onChange={(event) => setCheckoutForm({ ...checkoutForm, customerPhone: event.target.value })} placeholder="مثلاً 09121234567" /></label>{checkoutError && <p className="api-error" role="alert">{checkoutError}</p>}<p className="prototype-note">پرداخت آنلاین فعال نیست؛ پرداخت هنگام دریافت سفارش انجام می‌شود.</p><button className="primary submit-reservation" type="submit" disabled={checkoutSubmitting}>{checkoutSubmitting ? "در حال ثبت سفارش…" : "ثبت نهایی سفارش"}</button></form></>}</section></div>}
    {orderConfirmation && <div className="modal-backdrop"><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="order-confirmed-title"><button className="modal-close" onClick={() => setOrderConfirmation(null)} aria-label="بستن">×</button><span className="eyebrow">سفارش ثبت شد · کد {orderConfirmation.id}</span><h2 id="order-confirmed-title">ممنون، {orderConfirmation.customerName}!</h2><p>سفارش شما با مبلغ {formatPrice(orderConfirmation.total)} ثبت شد. وضعیت سفارش: دریافت‌شده؛ وضعیت پرداخت: پرداخت‌نشده. هزینه را هنگام دریافت حضوری پرداخت می‌کنی.</p><p className="tracking-token">کد خصوصی پیگیری: <strong>{orderConfirmation.trackingToken}</strong></p><button className="primary" disabled={trackingLoading} onClick={loadOrderTracking}>{trackingLoading ? "در حال دریافت وضعیت…" : "پیگیری وضعیت سفارش"}</button>{trackingError && <p className="api-error" role="alert">{trackingError}</p>}{orderTracking && <p className="tracking-result" role="status">وضعیت فعلی سفارش: {orderTracking.status} · {orderTracking.items.length} قلم</p>}<button className="reserve-link" onClick={() => setOrderConfirmation(null)}>بستن</button></section></div>}
    {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="بستن پیام">×</button></div>}
  </main>;
}

export default App;
