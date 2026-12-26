const features = ["کشف رستوران","منوی هوشمند","رزرو و سفارش","پیگیری سفارش"];
function App() {
  return <main className="shell" dir="rtl">
    <nav className="nav"><a className="brand" href="/">چاشنی<span>.</span></a><span className="nav-note">فضایی برای انتخاب‌های بهتر</span><button className="nav-action">ورود / عضویت</button></nav>
    <section className="hero"><div className="eyebrow">Restaurant & Kitchen <i></i> نسخه‌ی آغازین</div><h1>تجربه‌ای برای کشف طعم‌های تازه</h1><p>رستوران‌های محبوب را پیدا کنید، منو را ببینید و میز یا غذای خود را رزرو کنید.</p><div className="actions"><button className="primary">شروع تجربه <b>←</b></button><a href="#features">آشنایی بیشتر</a></div><div className="hero-art"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-core"><span>چاشنی</span><small>انتخابی متفاوت</small></div><div className="art-chip chip-one">۰۱ / کشف</div><div className="art-chip chip-two">تجربه‌ی تازه</div></div></section>
    <section className="features" id="features"><div><span className="eyebrow">امکانات اصلی</span><h2>همه‌چیز از اینجا شروع می‌شود.</h2></div><div className="feature-grid">{features.map((item,i)=><article className="feature" key={item}><span className="number">۰{i+1}</span><h3>{item}</h3><p>این بخش در گام بعدی با جریان واقعی محصول تکمیل می‌شود.</p></article>)}</div></section>
    <footer><span>چاشنی</span><span>ساخته‌شده برای تجربه‌ای فارسی و راست‌چین</span></footer>
  </main>;
}
export default App;
