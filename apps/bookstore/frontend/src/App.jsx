import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_BOOKSTORE_API_URL || "http://localhost:41003";
const categories = ["همه", "داستان", "شعر", "فلسفه", "جستار", "علم", "روان‌شناسی"];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";

function App() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [sort, setSort] = useState("recommended");
  const [selected, setSelected] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalogue() {
      setLoading(true);
      setCatalogueError("");
      try {
        const response = await fetch(API + "/api/v1/books", { signal: controller.signal });
        if (!response.ok) throw new Error("فهرست کتاب‌ها دریافت نشد.");
        const payload = await response.json();
        setBooks(Array.isArray(payload.items) ? payload.items : []);
      } catch (error) {
        if (error.name !== "AbortError") setCatalogueError("ارتباط با فهرست کتاب‌ها برقرار نشد. دوباره تلاش کن.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadCatalogue();
    return () => controller.abort();
  }, []);

  const visibleBooks = useMemo(() => {
    const filtered = books.filter((book) => {
      const matchesCategory = category === "همه" || book.category === category;
      const haystack = [book.title, book.author, book.publisher, ...(book.tags || [])].join(" ").toLowerCase();
      return matchesCategory && haystack.includes(query.trim().toLowerCase());
    });
    if (sort === "price") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "newest") return [...filtered].sort((a, b) => b.year - a.year);
    if (sort === "title") return [...filtered].sort((a, b) => a.title.localeCompare(b.title, "fa"));
    return filtered;
  }, [books, query, category, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedBooks = books.filter((book) => wishlist.includes(book.id));

  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addToCart(book) {
    if (book.stock < 1) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === book.id);
      if (existing) return current.map((item) => item.id === book.id
        ? { ...item, quantity: Math.min(item.quantity + 1, book.stock) } : item);
      return [...current, { ...book, quantity: 1 }];
    });
    setSelected(null);
  }
  function changeQuantity(id, amount) {
    const book = books.find((item) => item.id === id);
    setCart((current) => current.map((item) => item.id === id
      ? { ...item, quantity: Math.max(0, Math.min(item.quantity + amount, book?.stock ?? item.quantity)) } : item)
      .filter((item) => item.quantity > 0));
  }
  async function checkout(event) {
    event.preventDefault();
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const response = await fetch(API + "/api/v1/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          customerName, customerPhone,
          items: cart.map((item) => ({ bookId: item.id, quantity: item.quantity }))
        })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || "ثبت سفارش انجام نشد. سبد را تازه‌سازی کن.");
      setOrder(payload.order);
      setCart([]);
      setCartOpen(false);
      setCustomerName("");
      setCustomerPhone("");
      const refresh = await fetch(API + "/api/v1/books");
      if (refresh.ok) setBooks((await refresh.json()).items || []);
    } catch (error) {
      setCheckoutError(error.message);
    } finally {
      setCheckoutBusy(false);
    }
  }

  return <main className="bookstore" dir="rtl">
    <header className="store-header">
      <a className="store-brand" href="#home">کتاب‌خانه<span> /</span></a>
      <nav className="store-nav"><a href="#catalogue">تازه‌ها</a><a href="#catalogue">دسته‌بندی</a><a href="#authors">نویسندگان</a></nav>
      <div className="header-actions"><button className="saved-action" onClick={() => setWishlistOpen(true)} aria-label={"فهرست مطالعه، " + wishlist.length.toLocaleString("fa-IR") + " کتاب"}>فهرست مطالعه <b>{wishlist.length.toLocaleString("fa-IR")}</b></button><button className="cart-action" onClick={() => setCartOpen(true)} aria-label={"سبد خرید، " + cartCount + " کتاب"}>سبد خرید <b>{cartCount.toLocaleString("fa-IR")}</b></button></div>
    </header>

    <section className="book-hero" id="home"><div className="hero-text"><span className="store-kicker">READ / DISCOVER / KEEP</span><h1>کتاب بعدی‌ات<br /><em>منتظر توست.</em></h1><p>میان عنوان‌ها، نویسنده‌ها و جهان‌های تازه بگرد. جست‌وجو کن، مقایسه کن و کتابی را پیدا کن که با امروزت جور است.</p><a href="#catalogue" className="browse-link">رفتن به فهرست کتاب‌ها <b>←</b></a></div><div className="featured-stack" aria-label="سه کتاب منتخب" role="img"><div className="featured-book featured-one"><small>کتاب منتخب</small><strong>در ستایش<br />سایه‌ها</strong><span>جستاری درباره‌ی نور</span></div><div className="featured-book featured-two"><small>تازه در کتاب‌خانه</small><strong>خانه‌ای<br />در باران</strong><span>گلی ترقی</span></div><div className="featured-book featured-three"><small>برای مکث</small><strong>باغ<br />واژه‌ها</strong><span>داستان کوتاه</span></div></div></section>

    <section className="catalogue" id="catalogue"><div className="catalogue-heading"><div><span className="store-kicker">THE CATALOGUE</span><h2>از کجا شروع کنیم؟</h2><p>جست‌وجو در میان کتاب‌های کتاب‌خانه</p></div><span className="catalogue-count">{visibleBooks.length.toLocaleString("fa-IR")} عنوان</span></div>
      <label className="catalogue-search"><span>⌕</span><input aria-label="جست‌وجوی عنوان، نویسنده یا موضوع" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="عنوان کتاب، نام نویسنده یا یک موضوع..." /><kbd>جست‌وجو</kbd></label>
      <div className="catalogue-controls"><div className="book-categories" role="group" aria-label="دسته‌بندی کتاب‌ها">{categories.map((item) => <button key={item} className={category === item ? "book-category active" : "book-category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="sort-control">مرتب‌سازی<select aria-label="مرتب‌سازی کتاب‌ها" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">پیشنهاد کتاب‌خانه</option><option value="newest">تازه‌ترین</option><option value="price">ارزان‌ترین</option><option value="title">عنوان الفبایی</option></select></label></div>
      {loading ? <div className="no-books" role="status">در حال دریافت فهرست کتاب‌ها…</div> : catalogueError ? <div className="no-books" role="alert"><strong>{catalogueError}</strong><button onClick={() => window.location.reload()}>تلاش دوباره</button></div> : <div className="book-grid">{visibleBooks.map((book, index) => <article className="catalogue-card" key={book.id}><div className="cover-wrap"><button className={"book-cover " + book.cover} onClick={() => setSelected(book)} aria-label={"جزئیات کتاب " + book.title}><small>{book.publisher}</small><strong>{book.title}</strong><span>{book.author}</span><i>{String(index + 1).padStart(2, "0").replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</i></button><button className={wishlist.includes(book.id) ? "wish-button wished" : "wish-button"} onClick={() => toggleWishlist(book.id)} aria-label={wishlist.includes(book.id) ? "حذف " + book.title + " از فهرست مطالعه" : "افزودن " + book.title + " به فهرست مطالعه"} aria-pressed={wishlist.includes(book.id)}>♡</button></div><div className="catalogue-meta"><span>{book.category}</span><span className="book-rating">★ {book.rating}</span></div><h3>{book.title}</h3><p className="book-author">{book.author}</p><div className="book-card-bottom"><strong>{formatPrice(book.price)}</strong><button disabled={book.stock < 1} onClick={() => addToCart(book)}>{book.stock < 1 ? "ناموجود" : "افزودن +"}</button></div></article>)}{visibleBooks.length === 0 && <div className="no-books"><strong>کتابی با این مشخصات پیدا نشد.</strong><p>جست‌وجو یا دسته‌بندی را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); }}>پاک کردن فیلترها</button></div>}</div>}
    </section>

    <section className="authors" id="authors"><span className="store-kicker">BEHIND THE WORDS</span><h2>هر کتاب، صدایی از یک جهان دیگر.</h2><p>با نویسنده‌ها و ناشرهایی آشنا شو که هر کدام دری به یک جهان تازه باز می‌کنند.</p><div className="author-strip">{[...new Set(books.map((book) => book.author))].slice(0, 8).map((author) => <span key={author}>{author}</span>)}</div></section>
    <footer className="store-footer"><strong>کتاب‌خانه<span> /</span></strong><span>پناهی برای واژه‌ها و جهان‌های تازه.</span><span>سفارش‌ها در انتظار پرداخت هستند؛ درگاه پرداخت متصل نیست.</span></footer>

    {selected && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="book-detail" role="dialog" aria-modal="true" aria-labelledby="book-detail-title"><button className="detail-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="store-kicker">{selected.category} · امتیاز {selected.rating}</span><h2 id="book-detail-title">{selected.title}</h2><p className="detail-author">{selected.author} · {selected.publisher}</p><p className="detail-blurb">{selected.blurb}</p><dl><div><dt>شابک</dt><dd>{selected.isbn}</dd></div><div><dt>موجودی</dt><dd>{selected.stock.toLocaleString("fa-IR")} نسخه</dd></div><div><dt>سال انتشار</dt><dd>{selected.year.toLocaleString("fa-IR")}</dd></div></dl><div className="detail-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="detail-bottom"><strong>{formatPrice(selected.price)}</strong><button disabled={selected.stock < 1} onClick={() => addToCart(selected)}>افزودن به سبد</button><button className="detail-save" onClick={() => toggleWishlist(selected.id)}>{wishlist.includes(selected.id) ? "حذف از فهرست" : "ذخیره برای بعد"}</button></div></section></div>}

    {cartOpen && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="book-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="detail-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="store-kicker">YOUR BOOKS</span><h2 id="cart-title">سبد خرید</h2>{cart.length === 0 ? <p className="detail-blurb">سبد خرید خالی است؛ از فهرست کتاب‌ها یک عنوان انتخاب کن.</p> : <><form onSubmit={checkout}><div className="checkout-fields"><label>نام گیرنده<input required minLength="2" maxLength="80" value={customerName} onChange={(event) => setCustomerName(event.target.value)} /></label><label>شماره تماس<input required value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} inputMode="tel" /></label></div>{cart.map((item) => <article className="cart-book" key={item.id}><div><strong>{item.title}</strong><small>{item.author} · {formatPrice(item.price)}</small></div><div className="cart-quantity"><button type="button" aria-label={"کم کردن " + item.title} onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity.toLocaleString("fa-IR")}</span><button type="button" aria-label={"زیاد کردن " + item.title} disabled={item.quantity >= item.stock} onClick={() => changeQuantity(item.id, 1)}>＋</button></div></article>)}<div className="cart-total"><span>جمع تقریبی سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><p className="demo-disclaimer">مبلغ نهایی در سرور محاسبه می‌شود. سفارش پس از ثبت در وضعیت دریافت‌شده/پرداخت‌نشده قرار می‌گیرد؛ درگاه پرداخت و ارسال متصل نیست.</p>{checkoutError && <p className="demo-disclaimer" role="alert">{checkoutError}</p>}<button className="checkout-button" type="submit" disabled={checkoutBusy}>{checkoutBusy ? "در حال ثبت سفارش…" : "ثبت سفارش"}</button></form></>}</section></div>}

    {wishlistOpen && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setWishlistOpen(false); }}><section className="book-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="wishlist-title"><button className="detail-close" onClick={() => setWishlistOpen(false)} aria-label="بستن">×</button><span className="store-kicker">YOUR READING LIST</span><h2 id="wishlist-title">فهرست مطالعه</h2>{savedBooks.length === 0 ? <p className="detail-blurb">هنوز کتابی ذخیره نکرده‌ای.</p> : savedBooks.map((book) => <article className="saved-book" key={book.id}><div><strong>{book.title}</strong><small>{book.author}</small></div><button onClick={() => toggleWishlist(book.id)} aria-label={"حذف " + book.title + " از فهرست مطالعه"}>حذف</button></article>)}</section></div>}

    {order && <div className="store-overlay"><section className="book-detail order-detail" role="dialog" aria-modal="true" aria-labelledby="order-title"><span className="store-kicker">ORDER CONFIRMATION</span><h2 id="order-title">سفارش ثبت شد.</h2><p className="detail-blurb">شماره سفارش: {order.orderNumber}</p><p className="detail-blurb">{order.count.toLocaleString("fa-IR")} نسخه کتاب در سفارش شما قرار گرفت.</p><p className="order-titles">{order.titles.join("، ")}</p><div className="cart-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="demo-disclaimer">سفارش دریافت شد اما پرداخت نشده است. درگاه پرداخت و سامانه‌ی ارسال متصل نیست.</p><button className="checkout-button" onClick={() => setOrder(null)}>بازگشت به کتاب‌ها</button></section></div>}
  </main>;
}
export default App;
