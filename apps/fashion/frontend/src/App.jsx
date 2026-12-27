import { useMemo, useState } from "react";

const products = [
  { id: "overshirt", name: "پیراهن اورسایز", collection: "لباس روزمره", price: 1280000, description: "فرم آزاد با پارچه‌ی پنبه‌ای سنگین و دوخت تمیز برای استفاده‌ی روزانه.", art: "overshirt", variants: [{ size: "S", color: "شیری", price: 1280000, stock: 5, sku: "OS-S-CRM" }, { size: "M", color: "شیری", price: 1280000, stock: 8, sku: "OS-M-CRM" }, { size: "L", color: "شیری", price: 1280000, stock: 6, sku: "OS-L-CRM" }, { size: "M", color: "ذغالی", price: 1280000, stock: 4, sku: "OS-M-CHR" }, { size: "L", color: "ذغالی", price: 1280000, stock: 3, sku: "OS-L-CHR" }] },
  { id: "trench", name: "ترنچ کوتاه", collection: "لایه‌های بیرونی", price: 3450000, description: "لایه‌ی سبک با یقه‌ی ساختارمند و جزئیات مینیمال.", art: "trench", variants: [{ size: "S", color: "خاکی", price: 3450000, stock: 2, sku: "TR-S-SND" }, { size: "M", color: "خاکی", price: 3450000, stock: 4, sku: "TR-M-SND" }, { size: "L", color: "خاکی", price: 3550000, stock: 3, sku: "TR-L-SND" }, { size: "M", color: "مشکی", price: 3450000, stock: 5, sku: "TR-M-BLK" }] },
  { id: "trousers", name: "شلوار راسته", collection: "لباس روزمره", price: 1790000, description: "خط صاف و پارچه‌ی خوش‌فرم با کمر قابل تنظیم.", art: "trousers", variants: [{ size: "S", color: "مشکی", price: 1790000, stock: 6, sku: "PT-S-BLK" }, { size: "M", color: "مشکی", price: 1790000, stock: 9, sku: "PT-M-BLK" }, { size: "L", color: "مشکی", price: 1790000, stock: 5, sku: "PT-L-BLK" }, { size: "M", color: "سنگی", price: 1790000, stock: 3, sku: "PT-M-STN" }] },
  { id: "knit", name: "بافت یقه‌گرد", collection: "لباس روزمره", price: 2150000, description: "بافت نرم با برش ساده؛ مناسب لایه‌پوشی در روزهای خنک.", art: "knit", variants: [{ size: "S", color: "زیتونی", price: 2150000, stock: 3, sku: "KN-S-OLV" }, { size: "M", color: "زیتونی", price: 2150000, stock: 7, sku: "KN-M-OLV" }, { size: "L", color: "زیتونی", price: 2150000, stock: 4, sku: "KN-L-OLV" }] },
  { id: "tote", name: "کیف پارچه‌ای استودیو", collection: "اکسسوری", price: 690000, description: "کیف روزمره‌ی بادوام با جیب داخلی و بند پهن.", art: "tote", variants: [{ size: "ONE", color: "طبیعی", price: 690000, stock: 12, sku: "TB-ONE-NAT" }, { size: "ONE", color: "مشکی", price: 690000, stock: 7, sku: "TB-ONE-BLK" }] },
  { id: "belt", name: "کمربند مینیمال", collection: "اکسسوری", price: 840000, description: "چرم مصنوعی مات با سگک فلزی برس‌خورده.", art: "belt", variants: [{ size: "S", color: "قهوه‌ای", price: 840000, stock: 4, sku: "BL-S-BRN" }, { size: "M", color: "قهوه‌ای", price: 840000, stock: 5, sku: "BL-M-BRN" }, { size: "L", color: "مشکی", price: 840000, stock: 6, sku: "BL-L-BLK" }] }
];
const collections = ["همه", "لباس روزمره", "لایه‌های بیرونی", "اکسسوری"];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";

function App() {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("همه");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);
  const [variant, setVariant] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchCollection = collection === "همه" || product.collection === collection;
      const matchQuery = `${product.name} ${product.collection} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase());
      return matchCollection && matchQuery;
    });
    if (sort === "price") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "name") return [...filtered].sort((a, b) => a.name.localeCompare(b.name, "fa"));
    return filtered;
  }, [query, collection, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  function openProduct(product) {
    setSelected(product);
    setVariant(product.variants[0]);
  }
  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addToCart() {
    const signature = `${selected.id}|${variant.size}|${variant.color}`;
    const line = { signature, id: selected.id, name: selected.name, size: variant.size, color: variant.color, price: variant.price, sku: variant.sku, quantity: 1 };
    setCart((current) => {
      const existing = current.find((item) => item.signature === signature);
      return existing ? current.map((item) => item.signature === signature ? { ...item, quantity: item.quantity + 1 } : item) : [...current, line];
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

  return <main className="fashion-shell" dir="rtl">
    <header className="fashion-header"><a className="fashion-logo" href="#home">POوشاک<span>®</span></a><nav><a href="#collections">کالکشن‌ها</a><a href="#products">زنانه / مردانه</a><a href="#studio">داستان استودیو</a></nav><div className="fashion-actions"><button onClick={() => setSavedOpen(true)} aria-label={`فهرست علاقه‌مندی، ${wishlist.length.toLocaleString("fa-IR")} محصول`}>♡ <span>{wishlist.length.toLocaleString("fa-IR")}</span></button><button className="fashion-cart" onClick={() => setCartOpen(true)} aria-label={`سبد خرید، ${cartCount.toLocaleString("fa-IR")} محصول`}>سبد خرید <b>{cartCount.toLocaleString("fa-IR")}</b></button></div></header>

    <section className="campaign-hero" id="home"><div className="campaign-copy"><span className="campaign-kicker">COLLECTION / 026 — FORM STUDY</span><h1>فراتر از<br /><em>روزمرگی.</em></h1><p>فرم‌های ساده، جزئیات دقیق و لایه‌هایی برای ساختن امضای شخصی تو.</p><a href="#products">مشاهده‌ی کالکشن <b>↙</b></a></div><div className="campaign-art" role="img" aria-label="کمپین تصویری کالکشن فرم"><div className="campaign-shape"></div><div className="campaign-type">NEW<br />FORM<br /><small>STUDIO / 026</small></div><span className="campaign-index">01 — EDITION</span><span className="campaign-side">POوشاک / OBJECTS FOR EVERYDAY</span></div><div className="hero-caption">SPRING / SUMMER — 2026</div></section>

    <section className="collection-bar" id="collections"><div><span className="fashion-kicker">THE EDIT</span><h2>کالکشن‌ها</h2></div><div className="collection-links">{collections.slice(1).map((item) => <button key={item} onClick={() => { setCollection(item); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>{item} <b>↙</b></button>)}</div></section>

    <section className="product-section" id="products"><div className="product-heading"><div><span className="fashion-kicker">SHOP THE EDIT</span><h2>قطعه‌ی بعدی تو.</h2></div><span>{visibleProducts.length.toLocaleString("fa-IR")} محصول</span></div><div className="product-tools"><label className="fashion-search"><span>⌕</span><input aria-label="جست‌وجوی محصول" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام محصول یا کالکشن..." /></label><div className="product-filters" role="group" aria-label="فیلتر کالکشن">{collections.map((item) => <button key={item} className={collection === item ? "filter-active" : ""} aria-pressed={collection === item} onClick={() => setCollection(item)}>{item}</button>)}</div><label className="fashion-sort">مرتب‌سازی<select aria-label="مرتب‌سازی محصولات" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">منتخب استودیو</option><option value="price">قیمت</option><option value="name">نام محصول</option></select></label></div>
      <div className="fashion-grid">{visibleProducts.map((product, index) => <article className="fashion-card" key={product.id}><div className="fashion-product-art"><button className={`product-visual ${product.art}`} onClick={() => openProduct(product)} aria-label={`مشاهده‌ی ${product.name}`}><span>POوشاک®</span><b>{String(index + 1).padStart(2, "0").replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</b></button><button className={wishlist.includes(product.id) ? "product-heart heart-active" : "product-heart"} onClick={() => toggleWishlist(product.id)} aria-label={wishlist.includes(product.id) ? `حذف ${product.name} از علاقه‌مندی` : `افزودن ${product.name} به علاقه‌مندی`} aria-pressed={wishlist.includes(product.id)}>♡</button><span className="product-sticker">{product.collection}</span></div><div className="fashion-card-meta"><h3>{product.name}</h3><span>{formatPrice(product.price)}</span></div><p>{product.description}</p><button className="quick-view" onClick={() => openProduct(product)}>انتخاب سایز و رنگ <b>↙</b></button></article>)}{visibleProducts.length === 0 && <div className="fashion-empty"><strong>محصولی با این مشخصات پیدا نشد.</strong><p>جست‌وجو یا فیلتر را تغییر بده.</p><button onClick={() => { setQuery(""); setCollection("همه"); }}>پاک کردن فیلترها</button></div>}</div>
    </section>

    <section className="studio-note" id="studio"><span className="fashion-kicker">THE ATELIER</span><h2>کمتر، اما دقیق‌تر.</h2><p>ما به لباس‌هایی فکر می‌کنیم که با زمان تغییر نمی‌کنند؛ فرم‌های کاربردی، انتخاب‌های آگاهانه و جزئیاتی که دیده می‌شوند.</p></section>
    <footer className="fashion-footer"><strong>POوشاک®</strong><span>پوشیدن، یک انتخاب شخصی است.</span><span>نسخه‌ی آزمایشی فروشگاه</span></footer>

    {selected && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="product-detail" role="dialog" aria-modal="true" aria-labelledby="product-title"><button className="fashion-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="fashion-kicker">{selected.collection} / PRODUCT STUDY</span><h2 id="product-title">{selected.name}</h2><p>{selected.description}</p><div className="variant-group"><strong>انتخاب سایز</strong><div className="variant-options">{[...new Set(selected.variants.map((item) => item.size))].map((size) => <button key={size} className={variant.size === size ? "variant-selected" : ""} aria-pressed={variant.size === size} onClick={() => setVariant(selected.variants.find((item) => item.size === size && item.color === variant.color) || selected.variants.find((item) => item.size === size))}>{size}</button>)}</div></div><div className="variant-group"><strong>انتخاب رنگ</strong><div className="variant-options">{[...new Set(selected.variants.map((item) => item.color))].map((color) => <button key={color} className={variant.color === color ? "variant-selected" : ""} aria-pressed={variant.color === color} onClick={() => setVariant(selected.variants.find((item) => item.color === color && item.size === variant.size) || selected.variants.find((item) => item.color === color))}>{color}</button>)}</div></div><div className="variant-summary"><span>کد محصول: {variant.sku}</span><span>موجودی: {variant.stock.toLocaleString("fa-IR")}</span></div><div className="variant-total"><strong>{formatPrice(variant.price)}</strong><button disabled={variant.stock < 1} onClick={addToCart}>{variant.stock < 1 ? "ناموجود" : "افزودن به سبد"}</button></div></section></div>}

    {cartOpen && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="product-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="fashion-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="fashion-kicker">YOUR SELECTION</span><h2 id="cart-title">سبد خرید</h2>{cart.length === 0 ? <p>هنوز محصولی انتخاب نکرده‌ای.</p> : <>{cart.map((item) => <article className="fashion-cart-line" key={item.signature}><div><strong>{item.name}</strong><small>{item.size} · {item.color} · {item.sku}</small><span>{formatPrice(item.price)}</span></div><div className="fashion-quantity"><button aria-label={`کم کردن ${item.name}`} onClick={() => changeQuantity(item.signature, -1)}>−</button><b>{item.quantity.toLocaleString("fa-IR")}</b><button aria-label={`زیاد کردن ${item.name}`} onClick={() => changeQuantity(item.signature, 1)}>＋</button></div></article>)}<div className="variant-total"><span>جمع سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><p className="fashion-demo">این سبد نمایشی است و به درگاه پرداخت یا سامانه‌ی موجودی متصل نیست.</p><button className="fashion-checkout" onClick={checkout}>ثبت سفارش آزمایشی</button></>}</section></div>}

    {savedOpen && <div className="fashion-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSavedOpen(false); }}><section className="product-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="saved-title"><button className="fashion-close" onClick={() => setSavedOpen(false)} aria-label="بستن">×</button><span className="fashion-kicker">SAVED OBJECTS</span><h2 id="saved-title">علاقه‌مندی‌ها</h2>{savedProducts.length === 0 ? <p>هنوز محصولی ذخیره نکرده‌ای.</p> : savedProducts.map((product) => <article className="fashion-saved" key={product.id}><strong>{product.name}</strong><button onClick={() => toggleWishlist(product.id)}>حذف</button></article>)}</section></div>}

    {order && <div className="fashion-overlay"><section className="product-detail order-detail" role="dialog" aria-modal="true" aria-labelledby="order-title"><span className="fashion-kicker">ORDER PREVIEW</span><h2 id="order-title">سفارش آزمایشی ثبت شد.</h2><p>{order.count.toLocaleString("fa-IR")} قلم در سفارش نمایشی شما قرار گرفت.</p><p className="order-items">{order.items.map((item) => `${item.name} (${item.size} · ${item.color})`).join("، ")}</p><div className="variant-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="fashion-demo">این تأیید فقط در مرورگر نمایش داده می‌شود و سفارشی در سرور ثبت نشده است.</p><button className="fashion-checkout" onClick={() => setOrder(null)}>بازگشت به کالکشن</button></section></div>}
  </main>;
}
export default App;
