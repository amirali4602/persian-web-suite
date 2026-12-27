import { useMemo, useState } from "react";

const books = [
  { id: "shadows", title: "در ستایش سایه‌ها", author: "جون‌ایچیرو تانیزاکی", publisher: "نشر چشمه", category: "جستار", price: 245000, isbn: "978-600-229-001-1", stock: 12, rating: "۴٫۸", year: 1404, cover: "green", blurb: "تأملی ظریف درباره‌ی زیبایی، نور، معماری و سایه‌ها؛ کتابی کوتاه که نگاه ما به جزئیات روزمره را تغییر می‌دهد.", tags: ["هنر", "زیبایی‌شناسی", "معماری"] },
  { id: "garden", title: "باغ واژه‌ها", author: "آنا گاوالدا", publisher: "نشر ثالث", category: "داستان", price: 185000, isbn: "978-600-405-112-2", stock: 8, rating: "۴٫۶", year: 1403, cover: "rust", blurb: "مجموعه‌ای از داستان‌های کوتاه درباره‌ی آدم‌هایی که در میان شلوغی زندگی، راهی برای دوباره شروع کردن پیدا می‌کنند.", tags: ["داستان کوتاه", "ادبیات جهان"] },
  { id: "rain", title: "خانه‌ای در باران", author: "گلی ترقی", publisher: "نشر نیلوفر", category: "داستان", price: 210000, isbn: "978-964-448-901-3", stock: 5, rating: "۴٫۹", year: 1405, cover: "blue", blurb: "روایت خانه، خاطره و بازگشت؛ داستانی آرام و عمیق از پیوند آدم‌ها با مکان‌هایی که در آن‌ها زندگی کرده‌اند.", tags: ["ادبیات فارسی", "خاطره"] },
  { id: "hafez", title: "گزیده‌ی غزلیات حافظ", author: "حافظ شیرازی", publisher: "نشر سخن", category: "شعر", price: 165000, isbn: "978-964-372-881-4", stock: 18, rating: "۵٫۰", year: 1402, cover: "cream", blurb: "گزیده‌ای خوش‌خوان از غزل‌های حافظ همراه با توضیح واژه‌ها و یادداشت‌های کوتاه برای خواندن روزانه.", tags: ["شعر کلاسیک", "ادبیات فارسی"] },
  { id: "thinking", title: "هنر شفاف اندیشیدن", author: "رولف دوبلی", publisher: "نشر چشمه", category: "روان‌شناسی", price: 295000, isbn: "978-600-229-542-9", stock: 7, rating: "۴٫۵", year: 1401, cover: "black", blurb: "مروری کاربردی بر خطاهای رایج ذهن در تصمیم‌گیری و راه‌هایی برای دقیق‌تر فکر کردن در زندگی روزمره.", tags: ["تفکر", "تصمیم‌گیری"] },
  { id: "universe", title: "جهان در پوست گردو", author: "استیون هاوکینگ", publisher: "نشر مازیار", category: "علم", price: 320000, isbn: "978-964-578-120-7", stock: 4, rating: "۴٫۷", year: 1400, cover: "violet", blurb: "سفری تصویری و قابل‌فهم به پرسش‌های بزرگ کیهان، زمان و فیزیک مدرن از نگاه یکی از برجسته‌ترین دانشمندان معاصر.", tags: ["فیزیک", "کیهان‌شناسی"] },
  { id: "smallthings", title: "چیزهای کوچک", author: "کلر کیگان", publisher: "نشر برج", category: "داستان", price: 155000, isbn: "978-622-725-440-1", stock: 14, rating: "۴٫۷", year: 1405, cover: "orange", blurb: "رمانی موجز درباره‌ی شجاعت اخلاقی و انتخاب‌های کوچکی که می‌توانند مسیر یک زندگی را عوض کنند.", tags: ["رمان", "ادبیات ایرلند"] },
  { id: "philosophy", title: "تسلی‌بخشی‌های فلسفه", author: "آلن دوباتن", publisher: "نشر ققنوس", category: "فلسفه", price: 275000, isbn: "978-964-311-882-0", stock: 9, rating: "۴٫۶", year: 1403, cover: "sand", blurb: "شش فیلسوف و شش مسئله‌ی انسانی؛ از ناکامی و تنهایی تا کمبود پول و اضطراب، با نگاهی روشن و روزمره.", tags: ["فلسفه", "زندگی روزمره"] }
];
const categories = ["همه", "داستان", "شعر", "فلسفه", "جستار", "علم", "روان‌شناسی"];
const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value) + " تومان";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [sort, setSort] = useState("recommended");
  const [selected, setSelected] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const visibleBooks = useMemo(() => {
    const filtered = books.filter((book) => {
      const matchesCategory = category === "همه" || book.category === category;
      const haystack = `${book.title} ${book.author} ${book.publisher} ${book.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(query.trim().toLowerCase());
    });
    if (sort === "price") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "newest") return [...filtered].sort((a, b) => b.year - a.year);
    if (sort === "title") return [...filtered].sort((a, b) => a.title.localeCompare(b.title, "fa"));
    return filtered;
  }, [query, category, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savedBooks = books.filter((book) => wishlist.includes(book.id));

  function toggleWishlist(id) {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function addToCart(book) {
    setCart((current) => {
      const existing = current.find((item) => item.id === book.id);
      return existing ? current.map((item) => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...book, quantity: 1 }];
    });
    setSelected(null);
  }
  function changeQuantity(id, amount) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }
  function checkout() {
    setOrder({ count: cartCount, total: cartTotal, titles: cart.map((item) => item.title) });
    setCart([]);
    setCartOpen(false);
  }

  return <main className="bookstore" dir="rtl">
    <header className="store-header">
      <a className="store-brand" href="#home">کتاب‌خانه<span> /</span></a>
      <nav className="store-nav"><a href="#catalogue">تازه‌ها</a><a href="#catalogue">دسته‌بندی</a><a href="#authors">نویسندگان</a></nav>
      <div className="header-actions"><button className="saved-action" onClick={() => setWishlistOpen(true)} aria-label={`فهرست مطالعه، ${wishlist.length.toLocaleString("fa-IR")} کتاب`}>فهرست مطالعه <b>{wishlist.length.toLocaleString("fa-IR")}</b></button><button className="cart-action" onClick={() => setCartOpen(true)} aria-label={`سبد خرید، ${cartCount} کتاب`}>سبد خرید <b>{cartCount.toLocaleString("fa-IR")}</b></button></div>
    </header>

    <section className="book-hero" id="home"><div className="hero-text"><span className="store-kicker">READ / DISCOVER / KEEP</span><h1>کتاب بعدی‌ات<br /><em>منتظر توست.</em></h1><p>میان عنوان‌ها، نویسنده‌ها و جهان‌های تازه بگرد. جست‌وجو کن، مقایسه کن و کتابی را پیدا کن که با امروزت جور است.</p><a href="#catalogue" className="browse-link">رفتن به فهرست کتاب‌ها <b>←</b></a></div><div className="featured-stack" aria-label="سه کتاب منتخب" role="img"><div className="featured-book featured-one"><small>کتاب منتخب</small><strong>در ستایش<br />سایه‌ها</strong><span>جستاری درباره‌ی نور</span></div><div className="featured-book featured-two"><small>تازه در کتاب‌خانه</small><strong>خانه‌ای<br />در باران</strong><span>گلی ترقی</span></div><div className="featured-book featured-three"><small>برای مکث</small><strong>باغ<br />واژه‌ها</strong><span>داستان کوتاه</span></div></div></section>

    <section className="catalogue" id="catalogue"><div className="catalogue-heading"><div><span className="store-kicker">THE CATALOGUE</span><h2>از کجا شروع کنیم؟</h2><p>جست‌وجو در میان کتاب‌های کتاب‌خانه</p></div><span className="catalogue-count">{visibleBooks.length.toLocaleString("fa-IR")} عنوان</span></div>
      <label className="catalogue-search"><span>⌕</span><input aria-label="جست‌وجوی عنوان، نویسنده یا موضوع" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="عنوان کتاب، نام نویسنده یا یک موضوع..." /><kbd>جست‌وجو</kbd></label>
      <div className="catalogue-controls"><div className="book-categories" role="group" aria-label="دسته‌بندی کتاب‌ها">{categories.map((item) => <button key={item} className={category === item ? "book-category active" : "book-category"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="sort-control">مرتب‌سازی<select aria-label="مرتب‌سازی کتاب‌ها" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">پیشنهاد کتاب‌خانه</option><option value="newest">تازه‌ترین</option><option value="price">ارزان‌ترین</option><option value="title">عنوان الفبایی</option></select></label></div>
      <div className="book-grid">{visibleBooks.map((book, index) => <article className="catalogue-card" key={book.id}><div className="cover-wrap"><button className={`book-cover ${book.cover}`} onClick={() => setSelected(book)} aria-label={`جزئیات کتاب ${book.title}`}><small>{book.publisher}</small><strong>{book.title}</strong><span>{book.author}</span><i>{String(index + 1).padStart(2, "0").replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</i></button><button className={wishlist.includes(book.id) ? "wish-button wished" : "wish-button"} onClick={() => toggleWishlist(book.id)} aria-label={wishlist.includes(book.id) ? `حذف ${book.title} از فهرست مطالعه` : `افزودن ${book.title} به فهرست مطالعه`} aria-pressed={wishlist.includes(book.id)}>♡</button></div><div className="catalogue-meta"><span>{book.category}</span><span className="book-rating">★ {book.rating}</span></div><h3>{book.title}</h3><p className="book-author">{book.author}</p><div className="book-card-bottom"><strong>{formatPrice(book.price)}</strong><button onClick={() => addToCart(book)}>افزودن +</button></div></article>)}{visibleBooks.length === 0 && <div className="no-books"><strong>کتابی با این مشخصات پیدا نشد.</strong><p>جست‌وجو یا دسته‌بندی را تغییر بده.</p><button onClick={() => { setQuery(""); setCategory("همه"); }}>پاک کردن فیلترها</button></div>}</div>
    </section>

    <section className="authors" id="authors"><span className="store-kicker">BEHIND THE WORDS</span><h2>هر کتاب، صدایی از یک جهان دیگر.</h2><p>با نویسنده‌ها و ناشرهایی آشنا شو که هر کدام دری به یک جهان تازه باز می‌کنند.</p><div className="author-strip"><span>گلی ترقی</span><span>حافظ شیرازی</span><span>استیون هاوکینگ</span><span>آلن دوباتن</span><span>کلر کیگان</span></div></section>
    <footer className="store-footer"><strong>کتاب‌خانه<span> /</span></strong><span>پناهی برای واژه‌ها و جهان‌های تازه.</span><span>نسخه‌ی آزمایشی فروشگاه</span></footer>

    {selected && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><section className="book-detail" role="dialog" aria-modal="true" aria-labelledby="book-detail-title"><button className="detail-close" onClick={() => setSelected(null)} aria-label="بستن">×</button><span className="store-kicker">{selected.category} · امتیاز {selected.rating}</span><h2 id="book-detail-title">{selected.title}</h2><p className="detail-author">{selected.author} · {selected.publisher}</p><p className="detail-blurb">{selected.blurb}</p><dl><div><dt>شابک</dt><dd>{selected.isbn}</dd></div><div><dt>موجودی</dt><dd>{selected.stock.toLocaleString("fa-IR")} نسخه</dd></div><div><dt>سال انتشار</dt><dd>{selected.year.toLocaleString("fa-IR")}</dd></div></dl><div className="detail-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="detail-bottom"><strong>{formatPrice(selected.price)}</strong><button onClick={() => addToCart(selected)}>افزودن به سبد</button><button className="detail-save" onClick={() => toggleWishlist(selected.id)}>{wishlist.includes(selected.id) ? "حذف از فهرست" : "ذخیره برای بعد"}</button></div></section></div>}

    {cartOpen && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><section className="book-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="cart-title"><button className="detail-close" onClick={() => setCartOpen(false)} aria-label="بستن">×</button><span className="store-kicker">YOUR BOOKS</span><h2 id="cart-title">سبد خرید</h2>{cart.length === 0 ? <p className="detail-blurb">سبد خرید خالی است؛ از فهرست کتاب‌ها یک عنوان انتخاب کن.</p> : <>{cart.map((item) => <article className="cart-book" key={item.id}><div><strong>{item.title}</strong><small>{item.author} · {formatPrice(item.price)}</small></div><div className="cart-quantity"><button aria-label={`کم کردن ${item.title}`} onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity.toLocaleString("fa-IR")}</span><button aria-label={`زیاد کردن ${item.title}`} onClick={() => changeQuantity(item.id, 1)}>＋</button></div></article>)}<div className="cart-total"><span>جمع سفارش</span><strong>{formatPrice(cartTotal)}</strong></div><p className="demo-disclaimer">این سبد نمایشی است و به درگاه پرداخت یا سامانه‌ی ارسال متصل نیست.</p><button className="checkout-button" onClick={checkout}>ثبت سفارش آزمایشی</button></>}</section></div>}

    {wishlistOpen && <div className="store-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setWishlistOpen(false); }}><section className="book-detail cart-detail" role="dialog" aria-modal="true" aria-labelledby="wishlist-title"><button className="detail-close" onClick={() => setWishlistOpen(false)} aria-label="بستن">×</button><span className="store-kicker">YOUR READING LIST</span><h2 id="wishlist-title">فهرست مطالعه</h2>{savedBooks.length === 0 ? <p className="detail-blurb">هنوز کتابی ذخیره نکرده‌ای.</p> : savedBooks.map((book) => <article className="saved-book" key={book.id}><div><strong>{book.title}</strong><small>{book.author}</small></div><button onClick={() => toggleWishlist(book.id)} aria-label={`حذف ${book.title} از فهرست مطالعه`}>حذف</button></article>)}</section></div>}

    {order && <div className="store-overlay"><section className="book-detail order-detail" role="dialog" aria-modal="true" aria-labelledby="order-title"><span className="store-kicker">ORDER PREVIEW</span><h2 id="order-title">سفارش آزمایشی ثبت شد.</h2><p className="detail-blurb">{order.count.toLocaleString("fa-IR")} نسخه کتاب در سفارش نمایشی شما قرار گرفت.</p><p className="order-titles">{order.titles.join("، ")}</p><div className="cart-total"><span>مبلغ سفارش</span><strong>{formatPrice(order.total)}</strong></div><p className="demo-disclaimer">این تأیید فقط در مرورگر نمایش داده می‌شود و سفارشی در سرور ثبت نشده است.</p><button className="checkout-button" onClick={() => setOrder(null)}>بازگشت به کتاب‌ها</button></section></div>}
  </main>;
}
export default App;
