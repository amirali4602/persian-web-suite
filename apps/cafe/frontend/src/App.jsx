const features = ["منوی QR میز","شخصی‌سازی نوشیدنی","صف باریستا","باشگاه مشتریان"];
function App() {
  return <main className="shell" dir="rtl">
    <nav className="nav"><a className="brand" href="/">کافه‌نگار<span>.</span></a><span className="nav-note">فضایی برای انتخاب‌های بهتر</span><button className="nav-action">ورود / عضویت</button></nav>
    <section className="hero"><div className="eyebrow">QR Café Experience <i></i> نسخه‌ی آغازین</div><h1>قهوه‌ات، میزت، انتخاب خودت</h1><p>منوی کافه را با اسکن QR باز کنید، نوشیدنی‌تان را شخصی‌سازی کنید و سفارش را سر میز ثبت کنید.</p><div className="actions"><button className="primary">شروع تجربه <b>←</b></button><a href="#features">آشنایی بیشتر</a></div><div className="hero-art"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-core"><span>کافه‌نگار</span><small>انتخابی متفاوت</small></div><div className="art-chip chip-one">۰۱ / کشف</div><div className="art-chip chip-two">تجربه‌ی تازه</div></div></section>
    <section className="features" id="features"><div><span className="eyebrow">امکانات اصلی</span><h2>همه‌چیز از اینجا شروع می‌شود.</h2></div><div className="feature-grid">{features.map((item,i)=><article className="feature" key={item}><span className="number">۰{i+1}</span><h3>{item}</h3><p>این بخش در گام بعدی با جریان واقعی محصول تکمیل می‌شود.</p></article>)}</div></section>
    <footer><span>کافه‌نگار</span><span>ساخته‌شده برای تجربه‌ای فارسی و راست‌چین</span></footer>
  </main>;
}
export default App;
