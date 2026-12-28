import { useEffect, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:41004";
const collectionsFallback = ["همه", "لباس روزمره", "لایه‌های بیرونی", "اکسسوری"];
const artBySlug = { overshirt: "overshirt", trench: "trench", trousers: "trousers", knit: "knit", tote: "tote", belt: "belt" };
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const digits = (value) => Number(value || 0).toLocaleString("fa-IR");

async function api(path, options) {
  const response = await fetch(API_BASE + path, {
    ...options,
    headers: { ...(options?.body ? { "content-type": "application/json" } : {}), ...options?.headers }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || "ارتباط با سرور ناموفق بود.");
    error.status = response.status;
    error.code = body.error;
    throw error;
  }
  return body;
}

function App() {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("همه");
  const [sort, setSort] = useState("featured");
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState(collectionsFallback);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState(null);
  const [variant, setVariant] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [customer, setCustomer] = useState({ customerName: "", customerEmail: "", customerPhone: "" });
  const [order, setOrder] = useState(null);

  async function loadCatalogue() {
    setLoading(true);
    setLoadError("");
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (collection !== "همه") {
        const collectionMap = { "لباس روزمره": "everyday", "لایه‌های بیرونی": "outerwear", "اکسسوری": "accessories" };
        params.set("collection", collectionMap[collection] || collection);
      }
      params.set("sort", sort);
      const [catalogue, collectionData] = await Promise.all([
        api("/api/v1/products?" + params.toString()),
        api("/api/v1/collections")
      ]);
      setProducts(catalogue.products.map((product) => ({
        ...product, id: product.slug, name: product.title, art: artBySlug[product.slug] || "overshirt",
        collection: product.collection.title
      })));
      setCollections(["همه", ...collectionData.collections.map((item) => item.title)]);
    } catch (error) {
      setLoadError(error.message || "بارگذاری محصولات ممکن نشد.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCatalogue(); }, [query, collection, sort]);

  const visibleProducts = products;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartEstimate = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  function openProduct(product) {
    setSelected(product);
    setVariant(product.variants[0] || null);
  }
  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addToCart() {
    if (!selected || !variant) return;
    const signature = variant.id;
    setCart((current) => {
      const existing = current.find((item) => item.signature === signature);
      return existing
        ? current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { signature, variantId: variant.id, id: selected.id, name: selected.name, size: variant.size, color: variant.color, price: variant.price, sku: variant.sku, quantity: 1 }];
    });
    setSelected(null);
  }
  function changeQuantity(signature, amount) {
    setCart((current) => current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }
  async function checkout() {
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const result = await api("/api/v1/orders", {
        method: "POST",
        body: JSON.stringify({
          ...customer,
          items: cart.map((item) => ({ variantId: item.variantId, quantity: item.quantity }))
        })
      });
      setOrder(result.order);
      setCart([]);
      setCartOpen(false);
      setCustomer({ customerName: "", customerEmail: "", customerPhone: "" });
      await loadCatalogue();
    } catch (error) {
      setCheckoutError(error.message || "ثبت سفارش ممکن نشد.");
      if (error.status === 409) await loadCatalogue();
    } finally {
      setCheckoutBusy(false);
    }
  }

  return <main className="fashion-shell" dir="rtl">
    <header className="fashion-header"><a className="fashion-logo" href="#home">POوشاک<span>®</span></a><nav><a href="#collections">کالکشن‌ها</a><a href="#products">زنانه / مردانه</a><a href="#studio">داستان استودیو</a></nav><div className="fashion-actions"><button onClick={() => setSavedOpen(true)} aria-label={`فهرست علاقه‌مندی، ${digits(wishlist.length)} محصول`}>♡ <span>{digits(wishlist.length)}</span></button><button className="fashion-cart" onClick={() => setCartOpen(true)} aria-label={`سبد خرید، ${digits(cartCount)} محصول`}>سبد خرید <b>{digits(cartCount)}</b></button></div></header>

    <section className="campaign-hero" id="home"><div className="campaign-copy"><span className="campaign-kicker">COLLECTION / 026 — FORM STUDY</span><h1>فراتر از<br /><em>روزمرگی.</em></h1><p>فرم‌های ساده، جزئیات دقیق و لایه‌هایی برای ساختن امضای شخصی تو.</p><a href="#products">مشاهده‌ی کالکشن <b>↙</b></a></div><div className="campaign-art" role="img" aria-label="کمپین تصویری کالکشن فرم"><div className="campaign-shape"></div><div className="campaign-type">NEW<br />FORM<br /><small>STUDIO / 026</small></div><span className="campaign-index">01 — EDITION</span><span className="campaign-side">POوشاک / OBJECTS FOR EVERYDAY</span></div><div className="hero-caption">SPRING / SUMMER — 2026</div></section>

    <section className="collection-bar" id="collections"><div><span className="fashion-kicker">THE EDIT</span><h2>کالکشن‌ها</h2></div><div className="collection-links">{collections.filter((item) => item !== "همه").map((item) => <button key={item} onClick={() => { setCollection(item); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>{item} <b>↙</b></button>)}</div></section>

    <section className="product-section" id="products"><div className="product-heading"><div><span className="fashion-kicker">SHOP THE EDIT</span><h2>قطعه‌ی بعدی تو.</h2></div><span>{digits(visibleProducts.length)} محصول</span></div><div className="product-tools"><label className="fashion-search"><span>⌕</span><input aria-label="جست‌وجوی محصول" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام محصول یا کالکشن..." /></label><div className="product-filters" role="group" aria-label="فیلتر کالکشن">{collections.map((item) => <button key={item} className={collection === item ? "filter-active" : ""} aria-pressed={collection === item} onClick={() => setCollection(item)}>{item}</button>)}</div><label className="fashion-sort">مرتب‌سازی<select aria-label="مرتب‌سازی محصولات" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">منتخب استودیو</option><option value="price">قیمت</option><option value="name">نام محصول</option></select></label></div>
      {loadError && <div className="fashion-empty" role="alert"><strong>دریافت محصولات با خطا روبه‌رو شد.</strong><p>{loadError}</p><button onClick={loadCatalogue}>تلاش دوباره</button></div>}
      {loading && <div className="fashion-empty" role="status">در حال دریافت کالکشن…</div>}
      {!loading && !loadError && <div className="fashion-grid">{visibleProducts.map((product, index) => <article className="fashion-card" key={product.id}><div className="fashion-product-art"><button className={`product-visual ${product.art}`} onClick={() => openProduct(product)} aria-label={`مشاهده‌ی ${product.name}`}><span>POوشاک®</span><b>{String(index + 1).padStart(2, "0").replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</b></button><button className={wishlist.includes(product.id) ? "product-heart heart-active" : "product-heart"} onClick={() => toggleWishlist(product.id)} aria-label={wishlist.includes(product.id) ? `حذف ${product.name} از علاقه‌مندی` : `افزودن ${product.name} به علاقه‌مندی`} aria-pressed={wishlist.includes(product.id)}>♡</button><span className="product-sticker">{product.collection}</span></div><div className="fashion-card-meta"><h3>{product.name}</h3><span>{formatPrice(product.price)}</span></div><p>{product.description}</p><button className="quick-view" onClick={() => openProduct(product)}>انتخاب سایز و رنگ <b>↙</b></button></article>)}{visibleProducts.length === 0 && <div className="fashion-empty"><strong>محصولی با این مشخصات پیدا نشد.</strong><p>جست‌وجو یا فیلتر را تغییر بده.</p><button onClick={() => { setQuery(""); setCollection("همه"); }}>پاک کردن فیلترها</button></div>}</div>}
    </section>

    <section className="studio-note" id="studio"><span className="fashion-kicker">THE ATELIER</span><h2>کمتر، اما دقیق‌تر.</h2><p>ما به لباس‌هایی فکر می‌کنیم که با زمان تغییر نمی‌کنند؛ فرم‌های کاربردی، انتخاب‌های آگاهانه و جزئیاتی که دیده می‌شوند.</p></section>
    <footer className="fashion-footer"><strong>POوشاک®</strong><span>پوشیدن، یک انتخاب شخصی است.</span><span>فروشگاه آزمایشی — سفارش‌ها دریافت می‌شوند اما پرداخت نشده‌اند.</span></footer>

    {selected && variant && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="product-detail" role="dialog" aria-modal="true" aria-labelledby="product-title"><button className="fashion-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="fashion-kicker">{selected.collection} / PRODUCT STUDY</span><h2 id="product-title">{selected.name}</h2><p>{selected.description}</p><div className="variant-group"><strong>انتخاب سایز</strong><div className="variant-options">{[...new Set(selected.variants.map((item) => item.size))].map((size) => <button key={size} className={variant.size === size ? "variant-selected" : ""} aria-pressed={variant.size === size} onClick={() => setVariant(selected.variants.find((item) => item.size === size && item.color === variant.color) || selected.variants.find((item) => item.size === size))}>{size}</button>)}</div></div><div className="variant-group"><strong>انتخاب رنگ</strong><div className="variant-options">{[...new Set(selected.variants.map((item) => item.color))].map((color) => <button key={color} className={variant.color === color ? "variant-selected" : ""} aria-pressed={variant.color === color} onClick={() => setVariant(selected.variants.find((item) => item.color === color && item.size === variant.size) || selected.variants.find((item) => item.color === color))}>{color}</button>)}</div></div><div className="variant-summary"><span>کد محصول: {variant.sku}</span><span>موجودی: {digits(variant.stock)}</span></div><div className="variant-total"><strong>{formatPrice(variant.price)}</strong><button disabled={variant.stock < 1} onClick={addToCart}>{variant.stock < 1 ? "ناموجود" : "افزودن به سبد"}</button></div></section></div>}

    {cartOpen && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="product-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="fashion-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="fashion-kicker">YOUR SELECTION</span><h2 id="cart-title">سبد خرید</h2>{cart.length === 0 ? <p>هنوز محصولی انتخاب نکرده‌ای.</p> : <>{cart.map((item) => <article className="fashion-cart-line" key={item.signature}><div><strong>{item.name}</strong><small>{item.size} · {item.color} · {item.sku}</small><span>{formatPrice(item.price)}</span></div><div className="fashion-quantity"><button aria-label={`کم کردن ${item.name}`} onClick={() => changeQuantity(item.signature, -1)}>−</button><b>{digits(item.quantity)}</b><button aria-label={`زیاد کردن ${item.name}`} onClick={() => changeQuantity(item.signature, 1)}>＋</button></div></article>)}<div className="variant-total"><span>برآورد مبلغ (محاسبه‌ی نهایی در سرور)</span><strong>{formatPrice(cartEstimate)}</strong></div><form className="fashion-checkout-form" onSubmit={(event) => { event.preventDefault(); checkout(); }}><label>نام و نام خانوادگی<input required minLength="2" maxLength="100" value={customer.customerName} onChange={(event) => setCustomer({ ...customer, customerName: event.target.value })} /></label><label>ایمیل<input required type="email" maxLength="254" value={customer.customerEmail} onChange={(event) => setCustomer({ ...customer, customerEmail: event.target.value })} /></label><label>شماره تماس<input required type="tel" value={customer.customerPhone} onChange={(event) => setCustomer({ ...customer, customerPhone: event.target.value })} /></label>{checkoutError && <p role="alert">{checkoutError}</p>}<p className="fashion-demo">ثبت سفارش فقط به معنی دریافت سفارش است؛ پرداخت و ارسال در این نسخه انجام نمی‌شود.</p><button className="fashion-checkout" type="submit" disabled={checkoutBusy}>{checkoutBusy ? "در حال ثبت…" : "ثبت سفارش و دریافت شماره"}</button></form></>}</section></div>}

    {savedOpen && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSavedOpen(false); }}><section className="product-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="saved-title"><button className="fashion-close" onClick={() => setSavedOpen(false)} aria-label="بستن">×</button><span className="fashion-kicker">SAVED OBJECTS</span><h2 id="saved-title">علاقه‌مندی‌ها</h2>{savedProducts.length === 0 ? <p>هنوز محصولی ذخیره نکرده‌ای.</p> : savedProducts.map((product) => <article className="fashion-saved" key={product.id}><strong>{product.name}</strong><button onClick={() => toggleWishlist(product.id)}>حذف</button></article>)}</section></div>}

    {order && <div className="fashion-overlay"><section className="product-detail order-detail" role="dialog" aria-modal="true" aria-labelledby="order-title"><span className="fashion-kicker">ORDER RECEIVED</span><h2 id="order-title">سفارش دریافت شد.</h2><p>شماره سفارش: <strong>{order.orderNumber}</strong></p><p>{digits(order.items.reduce((sum, item) => sum + item.quantity, 0))} قلم در سفارش شما ثبت شد.</p><p className="order-items">{order.items.map((item) => `${item.productTitle} (${item.size} · ${item.color})`).join("، ")}</p><div className="variant-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="fashion-demo">وضعیت: دریافت‌شده / پرداخت‌نشده. هیچ پرداخت یا ارسال انجام نشده است.</p><button className="fashion-checkout" onClick={() => setOrder(null)}>بازگشت به کالکشن</button></section></div>}
  </main>;
}
export default App;
