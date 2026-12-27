import { useMemo, useState } from "react";

const restaurants = [
  { id: "narenj", name: "نارنج", area: "رشت · گلسار", category: "ایرانی", rating: "۴٫۸", time: "۲۵–۳۵ دقیقه", price: "اقتصادی", description: "غذاهای شمالی با سبزی‌های تازه و دستورهای خانگی.", accent: "orange", tags: ["میرزاقاسمی", "باقالی‌قاتق", "کباب ترش"], menu: [{ id: "m1", name: "میرزاقاسمی", description: "بادمجان دودی، سیر تازه و تخم‌مرغ", price: 185000 }, { id: "m2", name: "باقالی‌قاتق", description: "باقالی رشتی، شوید و تخم‌مرغ", price: 210000 }, { id: "m3", name: "کباب ترش", description: "گوشت مزه‌دارشده با رب انار", price: 390000 }] },
  { id: "dizi", name: "دیگ و دیزی", area: "رشت · منظریه", category: "سنتی", rating: "۴٫۶", time: "۳۰–۴۰ دقیقه", price: "متوسط", description: "دیزی سنگی و خوراک‌های آرام‌پز، هر روز تازه.", accent: "green", tags: ["دیزی سنگی", "کشک بادمجان"], menu: [{ id: "m4", name: "دیزی سنگی", description: "گوشت گوسفندی، نخود و لوبیا", price: 275000 }, { id: "m5", name: "کشک بادمجان", description: "بادمجان کبابی، کشک و نعنا", price: 165000 }] },
  { id: "pasta", name: "پاستا روم", area: "رشت · معلم", category: "بین‌الملل", rating: "۴٫۷", time: "۲۰–۳۰ دقیقه", price: "متوسط", description: "پاستاهای دست‌ساز با سس‌های روز و مواد تازه.", accent: "red", tags: ["آلفردو", "پستو"], menu: [{ id: "m6", name: "پاستا آلفردو", description: "مرغ گریل، قارچ و سس خامه‌ای", price: 320000 }, { id: "m7", name: "پاستا پستو", description: "ریحان، گردو و پنیر پارمزان", price: 295000 }] },
  { id: "kebab", name: "خانه کباب", area: "رشت · منظریه", category: "ایرانی", rating: "۴٫۵", time: "۳۵–۴۵ دقیقه", price: "متوسط", description: "کباب زغالی و برنج ایرانی با عطر کره محلی.", accent: "gold", tags: ["کوبیده", "جوجه زعفرانی"], menu: [{ id: "m8", name: "کباب کوبیده", description: "دو سیخ گوشت تازه با برنج ایرانی", price: 340000 }, { id: "m9", name: "جوجه زعفرانی", description: "مرغ زعفرانی با دورچین", price: 310000 }] }
];
const categories = ["همه", "ایرانی", "سنتی", "بین‌الملل"];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [reservationForm, setReservationForm] = useState({ name: "", date: "", time: "۱۹:۰۰", guests: "۲" });
  const [notice, setNotice] = useState("");

  const visibleRestaurants = useMemo(() => restaurants.filter((item) => {
    const matchesCategory = category === "همه" || item.category === category;
    const matchesQuery = `${item.name} ${item.area} ${item.tags.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToCart(restaurant, menuItem) {
    setCart((current) => {
      const existing = current.find((item) => item.id === menuItem.id);
      if (existing) return current.map((item) => item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...menuItem, restaurant: restaurant.name, quantity: 1 }];
    });
    setNotice(`${menuItem.name} به سبد اضافه شد`);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }

  function submitReservation(event) {
    event.preventDefault();
    setReservation({ ...reservationForm, restaurant: selected.name });
    setSelected(null);
    setNotice("درخواست رزرو شما آماده‌ی ثبت است؛ اتصال به سامانه‌ی رزرو در گام بعدی اضافه می‌شود.");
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
        {visibleRestaurants.map((item, index) => <article className={`restaurant-card ${item.accent}`} key={item.id}>
          <button className="card-visual" onClick={() => setSelected(item)} aria-label={`مشاهده‌ی منوی ${item.name}`}><span className="visual-index">۰{index + 1}</span><span className="visual-stamp">{item.category}</span><span className="visual-title">{item.name}</span></button>
          <div className="card-body"><div className="card-title"><h3>{item.name}</h3><span className="rating">★ {item.rating}</span></div><p>{item.description}</p><div className="card-meta"><span>⌖ {item.area}</span><span>◷ {item.time}</span></div><div className="card-bottom"><span>{item.price}</span><button onClick={() => setSelected(item)}>مشاهده منو <b>←</b></button></div></div>
        </article>)}
        {visibleRestaurants.length === 0 && <div className="empty-state"><strong>چیزی پیدا نکردیم.</strong><p>عبارت دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); }}>پاک کردن فیلترها</button></div>}
      </div>
    </section>

    <section className="how" id="how"><span className="eyebrow">ساده و بی‌دردسر</span><h2>از انتخاب تا تجربه، سه قدم فاصله است.</h2><div className="how-grid"><article><b>۰۱</b><h3>کشف کن</h3><p>رستوران و غذای مناسب حال‌وهوایت را پیدا کن.</p></article><article><b>۰۲</b><h3>بررسی کن</h3><p>منو، قیمت و اطلاعات هر رستوران را ببین.</p></article><article><b>۰۳</b><h3>برنامه‌ریزی کن</h3><p>غذا را به سبد اضافه کن یا برای میزت درخواست رزرو بساز.</p></article></div></section>
    <footer><strong>چاشنی<span>.</span></strong><span>یک انتخاب خوش‌طعم، برای هر روز.</span><span>نسخه‌ی آزمایشی تجربه‌ی مشتری</span></footer>

    {selected && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="modal-close" onClick={() => setSelected(null)} aria-label="بستن">×</button>
        <span className="eyebrow">{selected.area} · امتیاز {selected.rating}</span><h2 id="detail-title">{selected.name}</h2><p>{selected.description}</p>
        <div className="menu-list"><h3>منوی پیشنهادی</h3>{selected.menu.map((item) => <article className="menu-item" key={item.id}><div><strong>{item.name}</strong><p>{item.description}</p><span>{formatPrice(item.price)}</span></div><button onClick={() => addToCart(selected, item)}>افزودن +</button></article>)}</div>
        <button className="reserve-link" onClick={() => setReservationForm((form) => ({ ...form, restaurant: selected.name })) || setReservation({ open: true, restaurant: selected.name })}>درخواست رزرو میز</button>
      </section>
    </div>}

    {reservation?.open && <div className="modal-backdrop"><form className="detail-modal reservation-form" role="dialog" aria-modal="true" aria-labelledby="reserve-title" onSubmit={(event) => { event.preventDefault(); setReservation({ open: false, confirmed: true, restaurant: reservation.restaurant }); setNotice("درخواست رزرو به‌صورت آزمایشی ثبت شد."); }}><button type="button" className="modal-close" onClick={() => setReservation(null)} aria-label="بستن">×</button><span className="eyebrow">قرار خوش‌طعم شما</span><h2 id="reserve-title">رزرو میز در {reservation.restaurant}</h2><label>نام شما<input required value={reservationForm.name} onChange={(event) => setReservationForm({ ...reservationForm, name: event.target.value })} placeholder="نام و نام خانوادگی" /></label><div className="form-row"><label>تاریخ<input required type="date" value={reservationForm.date} onChange={(event) => setReservationForm({ ...reservationForm, date: event.target.value })} /></label><label>ساعت<select value={reservationForm.time} onChange={(event) => setReservationForm({ ...reservationForm, time: event.target.value })}><option>۱۸:۰۰</option><option>۱۹:۰۰</option><option>۲۰:۰۰</option><option>۲۱:۰۰</option></select></label></div><label>تعداد نفرات<select value={reservationForm.guests} onChange={(event) => setReservationForm({ ...reservationForm, guests: event.target.value })}><option value="۲">۲ نفر</option><option value="۳">۳ نفر</option><option value="۴">۴ نفر</option><option value="۵">۵ نفر</option><option value="۶">۶ نفر</option></select></label><button className="primary submit-reservation" type="submit">ثبت درخواست رزرو</button></form></div>}

    {reservation?.confirmed && <div className="modal-backdrop"><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="confirmed-title"><button className="modal-close" onClick={() => setReservation(null)} aria-label="بستن">×</button><span className="eyebrow">درخواست آماده شد</span><h2 id="confirmed-title">ممنون، {reservationForm.name}!</h2><p>درخواست آزمایشی شما برای {reservation.restaurant} در تاریخ {reservationForm.date}، ساعت {reservationForm.time} و برای {reservationForm.guests} نفر ثبت شد.</p><button className="primary" onClick={() => setReservation(null)}>متوجه شدم</button></section></div>}

    {cartOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="detail-modal cart-modal" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="modal-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="eyebrow">انتخاب‌های خوشمزه</span><h2 id="cart-title">سبد سفارش</h2>{cart.length === 0 ? <p>سبدت هنوز خالی است. از منوی رستوران‌ها چیزی انتخاب کن.</p> : <>{cart.map((item) => <article className="cart-item" key={item.id}><div><strong>{item.name}</strong><small>{item.restaurant} · {formatPrice(item.price)}</small></div><div className="quantity"><button aria-label={`کم کردن ${item.name}`} onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity.toLocaleString("fa-IR")}</span><button aria-label={`زیاد کردن ${item.name}`} onClick={() => changeQuantity(item.id, 1)}>+</button></div></article>)}<div className="cart-total"><span>جمع سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><p className="prototype-note">این سبد در حال حاضر نمایشی است و به درگاه پرداخت متصل نیست.</p></>}</section></div>}
    {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="بستن پیام">×</button></div>}
  </main>;
}
export default App;
