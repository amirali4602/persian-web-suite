import { useMemo, useState } from "react";

const menuItems = [
  { id: "espresso", name: "اسپرسو", category: "قهوه گرم", price: 95000, description: "قهوه‌ی تازه‌آسیاب‌شده با عصاره‌گیری کوتاه", note: "تلخ و پرقدرت" },
  { id: "americano", name: "آمریکانو", category: "قهوه گرم", price: 115000, description: "اسپرسو و آب داغ؛ ساده و متعادل", note: "سبک و روزانه" },
  { id: "latte", name: "لاته", category: "قهوه گرم", price: 155000, description: "اسپرسو با شیر بخار‌داده‌شده و فوم لطیف", note: "نرم و شیری" },
  { id: "cappuccino", name: "کاپوچینو", category: "قهوه گرم", price: 145000, description: "ترکیب متعادل اسپرسو، شیر و فوم", note: "کلاسیک" },
  { id: "coldbrew", name: "کلدبرو", category: "قهوه سرد", price: 165000, description: "دم‌آوری سرد و آرام برای طعمی شفاف", note: "خنک و ملایم" },
  { id: "icedlatte", name: "آیس لاته", category: "قهوه سرد", price: 175000, description: "اسپرسو، شیر سرد و یخ", note: "خنک و خامه‌ای" },
  { id: "matcha", name: "ماچا لاته", category: "چای و ماچا", price: 185000, description: "ماچای ژاپنی با شیر انتخابی شما", note: "گیاهی و لطیف" },
  { id: "tea", name: "چای ارل‌گری", category: "چای و ماچا", price: 85000, description: "چای سیاه معطر با رایحه‌ی برگاموت", note: "معطر" },
  { id: "brownie", name: "براونی شکلاتی", category: "شیرینی", price: 125000, description: "براونی دست‌ساز با شکلات تلخ", note: "پیشنهاد کنار قهوه" },
  { id: "croissant", name: "کروسان کره‌ای", category: "شیرینی", price: 110000, description: "خمیر لایه‌ای با کره‌ی تازه", note: "تازه از فر" }
];
const categories = ["همه", "قهوه گرم", "قهوه سرد", "چای و ماچا", "شیرینی"];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const priceFor = (item, options) => item.price + (options.size === "کوچک" ? -20000 : options.size === "بزرگ" ? 35000 : 0) + (options.milk === "شیر جو دوسر" ? 35000 : options.milk === "بدون لاکتوز" ? 20000 : 0) + (options.extras.includes("شات اضافه") ? 45000 : 0) + (options.extras.includes("سیروپ وانیل") ? 25000 : 0);

function App() {
  const tableNumber = new URLSearchParams(window.location.search).get("table") || "04";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [selected, setSelected] = useState(null);
  const [options, setOptions] = useState({ size: "متوسط", milk: "شیر معمولی", sugar: "معمولی", extras: [] });
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [order, setOrder] = useState(null);
  const [notice, setNotice] = useState("");

  const visibleItems = useMemo(() => menuItems.filter((item) => {
    const matchesCategory = category === "همه" || item.category === category;
    const matchesQuery = `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function openCustomizer(item) {
    setSelected(item);
    setOptions({ size: "متوسط", milk: "شیر معمولی", sugar: "معمولی", extras: [] });
  }

  function toggleExtra(extra) {
    setOptions((current) => ({ ...current, extras: current.extras.includes(extra) ? current.extras.filter((item) => item !== extra) : [...current.extras, extra] }));
  }

  function addToOrder() {
    const price = priceFor(selected, options);
    const signature = [selected.id, options.size, options.milk, options.sugar, ...options.extras].join("|");
    const line = { signature, id: selected.id, name: selected.name, price, quantity: 1, options: { ...options, extras: [...options.extras] } };
    setCart((current) => {
      const existing = current.find((item) => item.signature === signature);
      return existing ? current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + 1 } : item) : [...current, line];
    });
    setSelected(null);
    setNotice(`${selected.name} به سفارش میز اضافه شد`);
  }

  function changeQuantity(signature, amount) {
    setCart((current) => current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }

  function submitOrder() {
    setOrder({ tableNumber, total: cartTotal, count: cartCount, items: cart });
    setCart([]);
    setCartOpen(false);
  }

  return <main className="cafe-shell" dir="rtl">
    <header className="cafe-nav">
      <a className="cafe-brand" href="#home">کافه‌نگار<span>.</span></a>
      <span className="nav-caption">منوی روز · قهوه و آرامش</span>
      <button className="table-pill" aria-label={`میز شماره ${Number(tableNumber).toLocaleString("fa-IR")}`}>میز {Number(tableNumber).toLocaleString("fa-IR")}</button>
      <button className="order-button" onClick={() => setCartOpen(true)} aria-label={`سفارش میز، ${cartCount.toLocaleString("fa-IR")} قلم`}>سفارش شما <b>{cartCount.toLocaleString("fa-IR")}</b></button>
    </header>

    <section className="cafe-welcome" id="home">
      <div className="welcome-copy"><span className="cafe-kicker">A LITTLE PAUSE, A GOOD CUP</span><h1>چند دقیقه<br /><em>برای خودت.</em></h1><p>منوی کافه‌نگار را ببین، نوشیدنی‌ات را همان‌طور که دوست داری بساز و سفارش را برای میزت بفرست.</p><a href="#menu" className="menu-anchor">رفتن به منو <b>↓</b></a></div>
      <div className="cup-scene" role="img" aria-label="تصویر گرافیکی فنجان قهوه"><div className="cup-shadow"></div><div className="saucer"></div><div className="cup"><span>کافه‌نگار</span></div><div className="cup-handle"></div><div className="steam steam-one"></div><div className="steam steam-two"></div><span className="cup-caption">SLOW DOWN / SIP / REPEAT</span></div>
    </section>

    <section className="menu-section" id="menu">
      <div className="menu-intro"><div><span className="cafe-kicker">THE MENU</span><h2>از اینجا انتخاب کن.</h2><p>هر فنجان، با سلیقه‌ی تو.</p></div><span className="menu-counter">{visibleItems.length.toLocaleString("fa-IR")} انتخاب</span></div>
      <label className="cafe-search"><span>⌕</span><input aria-label="جست‌وجو در منو" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="دنبال چه طعمی هستی؟" /><span className="search-hint">جست‌وجو</span></label>
      <div className="menu-categories" role="group" aria-label="دسته‌بندی منو">{categories.map((item) => <button key={item} className={category === item ? "menu-category selected" : "menu-category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="menu-list">
        {visibleItems.map((item, index) => <article className="menu-row" key={item.id}>
          <div className="menu-number">{String(index + 1).padStart(2, "0").replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</div>
          <div className="menu-copy"><div className="menu-name-line"><h3>{item.name}</h3><span>{item.note}</span></div><p>{item.description}</p><small>{item.category}</small></div>
          <div className="menu-price"><strong>{formatPrice(item.price)}</strong><button onClick={() => openCustomizer(item)}>سفارشی‌سازی <b>＋</b></button></div>
        </article>)}
        {visibleItems.length === 0 && <div className="cafe-empty"><strong>این طعم را پیدا نکردیم.</strong><p>نام دیگری را امتحان کن یا دسته‌بندی را عوض کن.</p><button onClick={() => { setQuery(""); setCategory("همه"); }}>نمایش همه‌ی منو</button></div>}
      </div>
    </section>

    <footer className="cafe-footer"><strong>کافه‌نگار<span>.</span></strong><span>یک مکث کوچک، یک حال خوب.</span><span>سفارش برای میز {Number(tableNumber).toLocaleString("fa-IR")}</span></footer>

    {selected && <div className="cafe-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="customizer" role="dialog" aria-modal="true" aria-labelledby="custom-title"><button className="cafe-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="cafe-kicker">MAKE IT YOURS</span><h2 id="custom-title">{selected.name}</h2><p className="custom-description">{selected.description}</p>
      <fieldset><legend>اندازه‌ی فنجان</legend><div className="option-row">{["کوچک", "متوسط", "بزرگ"].map((size) => <button type="button" key={size} className={options.size === size ? "option active-option" : "option"} aria-pressed={options.size === size} onClick={() => setOptions({ ...options, size })}>{size}</button>)}</div></fieldset>
      <fieldset><legend>انتخاب شیر</legend><div className="option-row milk-options">{["شیر معمولی", "شیر جو دوسر", "بدون لاکتوز"].map((milk) => <button type="button" key={milk} className={options.milk === milk ? "option active-option" : "option"} aria-pressed={options.milk === milk} onClick={() => setOptions({ ...options, milk })}>{milk}</button>)}</div></fieldset>
      <fieldset><legend>میزان شیرینی</legend><div className="option-row">{["بدون شکر", "کم", "معمولی", "شیرین"].map((sugar) => <button type="button" key={sugar} className={options.sugar === sugar ? "option active-option" : "option"} aria-pressed={options.sugar === sugar} onClick={() => setOptions({ ...options, sugar })}>{sugar}</button>)}</div></fieldset>
      <fieldset><legend>افزودنی‌ها</legend><div className="option-row">{["شات اضافه", "سیروپ وانیل"].map((extra) => <button type="button" key={extra} className={options.extras.includes(extra) ? "option active-option" : "option"} aria-pressed={options.extras.includes(extra)} onClick={() => toggleExtra(extra)}>{extra} <small>{extra === "شات اضافه" ? "+۴۵٬۰۰۰" : "+۲۵٬۰۰۰"}</small></button>)}</div></fieldset>
      <div className="custom-total"><span>قیمت نهایی</span><strong>{formatPrice(priceFor(selected, options))}</strong></div><button className="add-to-order" onClick={addToOrder}>افزودن به سفارش میز</button>
    </section></div>}

    {cartOpen && <div className="cafe-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="customizer cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="cafe-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="cafe-kicker">YOUR TABLE ORDER</span><h2 id="cart-title">سفارش میز {Number(tableNumber).toLocaleString("fa-IR")}</h2>{cart.length === 0 ? <p className="custom-description">هنوز چیزی انتخاب نکرده‌ای. از منو یک نوشیدنی یا شیرینی بردار.</p> : <>{cart.map((item) => <article className="cart-line" key={item.signature}><div><strong>{item.name}</strong><small>{[item.options.size, item.options.milk, item.options.sugar, ...item.options.extras].join(" · ")}</small><span>{formatPrice(item.price)}</span></div><div className="cart-quantity"><button aria-label={`کم کردن ${item.name}`} onClick={() => changeQuantity(item.signature, -1)}>−</button><b>{item.quantity.toLocaleString("fa-IR")}</b><button aria-label={`زیاد کردن ${item.name}`} onClick={() => changeQuantity(item.signature, 1)}>＋</button></div></article>)}<div className="custom-total"><span>جمع سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><p className="demo-note">این سفارش نمایشی است و هنوز به سامانه‌ی واقعی کافه متصل نیست.</p><button className="add-to-order" onClick={submitOrder}>ارسال سفارش به باریستا</button></>}</section></div>}

    {order && <div className="cafe-overlay"><section className="customizer order-confirmation" role="dialog" aria-modal="true" aria-labelledby="order-confirm-title"><span className="confirmation-mark">✓</span><span className="cafe-kicker">ORDER RECEIVED · DEMO</span><h2 id="order-confirm-title">سفارش آماده‌ی ارسال است.</h2><p>سفارش آزمایشی میز {Number(order.tableNumber).toLocaleString("fa-IR")} شامل {order.count.toLocaleString("fa-IR")} قلم به صف باریستا اضافه می‌شود.</p><div className="custom-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="demo-note">در نسخه‌ی فعلی، این تأیید فقط در مرورگر نمایش داده می‌شود و سفارشی در سرور ثبت نشده است.</p><button className="add-to-order" onClick={() => setOrder(null)}>بازگشت به منو</button></section></div>}
    {notice && <div className="cafe-toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="بستن پیام">×</button></div>}
  </main>;
}
export default App;
