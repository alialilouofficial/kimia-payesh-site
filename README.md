# پروژه سایت کیمیا پایش آب تبریز (بیس طرح A)

```
kpat-project/
├─ index.html          صفحه نمونه کامل (آزمایش‌های آب و فاضلاب)
├─ _template.html      صفحه خالی؛ برای هر صفحه جدید کپی کنید
├─ assets/
│  ├─ css/main.css     همه استایل‌ها (رنگ‌ها در :root ابتدای فایل)
│  ├─ js/main.js       منوی موبایل
│  ├─ fonts/           وزیرمتن (OFL)، بدون نیاز به اینترنت
│  └─ img/             لوگو، عکس بنر، favicon
└─ aspnet/
   ├─ Site.master      همان بیس به‌صورت Master Page (ASP.NET Web Forms)
   └─ Example.aspx     نمونه صفحه با Master
```

## ساخت صفحه جدید
1. `_template.html` را کپی و نام‌گذاری کنید.
2. عوض کنید: `<title>`، `description`، مسیر صفحه (`.crumb`)، `<h1>` و توضیح، عکس بنر (`.ph`)، و داخل `<article class="main">`.
3. منوی فعال: `class="on" aria-current="page"` را روی لینک همان صفحه بگذارید.

## بلوک‌های آماده داخل محتوا
`h2`، `p`، `ul > li`، `.cards > a.card` (با `.ic` آیکون)، `table.tbl`، دکمه `a.btn`

## ASP.NET
محتوای `aspnet/` را کنار پوشه `assets` در ریشه سایت بگذارید (`Site.master` و `assets` هم‌سطح باشند). هر صفحه ۵ ContentPlaceHolder دارد: Title، Breadcrumb، H1، Lead، Content.
حسن آقا نجورسن














/* کیمیا پایش آب تبریز — استایل اصلی (طرح A) */
@font-face {
  font-family: "Vazirmatn";
  src: url("../fonts/Vazirmatn-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

:root {
  --brand: #005a9e;
  --deep: #0b2a4a;
  --sky: #2bb3e8;
  --bg: #f3f8fc;
  --ink: #14263a;
  --mute: #4b5f75;
  --line: #dbe6f0;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: "Vazirmatn", Tahoma, sans-serif;
  color: var(--ink);
  background: var(--bg);
  line-height: 1.9;
  font-size: 16px;
}

img {
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 2px;
}

.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Header & Top Bar */
.top {
  background: var(--deep);
  color: #d7e6f5;
  font-size: 13px;
}

.top .wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  align-items: center;
  min-height: 42px;
}

.top .sp {
  flex: 1;
}

.top svg {
  vertical-align: middle;
  margin-left: 6px;
}

.hd {
  position: relative;
  margin-top: 18px;
}

.bar {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 12px 36px rgba(0, 60, 110, 0.1);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 10px;
  padding: 12px 18px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: transparent;
}

.brand img {
  width: 54px;
  height: 54px;
}

.brand b {
  display: block;
  font-size: 18px;
  font-weight: 800;
  color: var(--deep);
  line-height: 1.4;
}

.brand small {
  display: block;
  font-size: 12px;
  color: var(--mute);
  direction: ltr;
  text-align: right;
  letter-spacing: 0.3px;
}

/* Navigation */
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  flex: 1;
  justify-content: center;
}

nav > a,
nav .nav-item {
  position: relative;
}

nav a {
  padding: 8px 7px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
  white-space: nowrap;
  display: block;
}

nav > a:hover,
nav > a.on,
nav .nav-item:hover > .nav-link {
  background: #e8f2fb;
  color: var(--brand);
}

nav a.on {
  font-weight: 600;
}

/* Dropdown Menu */
.nav-item {
  position: relative;
}

.nav-item .nav-link {
  cursor: pointer;
}

.dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 60, 110, 0.15);
  min-width: 220px;
  padding: 8px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s;
  z-index: 1000;
  margin-top: 4px;
}

.nav-item:hover > .dropdown,
.nav-item.active > .dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown a {
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  color: var(--ink);
  display: block;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.dropdown a:hover {
  background: #e8f2fb;
  color: var(--brand);
}

/* ---- زیرمنوی سطح سوم (دسکتاپ) ---- */
.nav-item.sub {
  position: relative;
  display: block;
}

.nav-item.sub > .nav-link {
  padding-left: 30px;
}

.nav-item.sub > .nav-link::after {
  content: "‹";
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  line-height: 1;
  color: var(--mute);
  pointer-events: none;
}

.dropdown.submenu {
  top: 0;
  right: 100%;
  margin-top: 0;
  margin-right: 0;
  min-width: 210px;
  transform: translateX(8px);
  z-index: 1001;
}

.nav-item.sub:hover > .dropdown.submenu,
.nav-item.sub.active > .dropdown.submenu {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--brand);
  color: #fff !important;
  padding: 10px 20px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 14px;
}

.bar > .btn {
  padding: 10px 14px;
  font-size: 13px;
}

.btn:hover {
  background: #00497f;
}

.btn.ghost {
  background: #fff;
  color: var(--brand) !important;
  border: 1.5px solid var(--brand);
}

/* Mobile Toggle */
.toggle {
  display: none;
  margin-inline-start: auto;
  width: 46px;
  height: 46px;
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 14px;
  cursor: pointer; /* تصحیح غلط املایی cvrs0r */
  padding: 0;
}

/* دکمه toggle زیرمنو در موبایل */
.submenu-toggle {
  display: none;
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: var(--mute);
  font-size: 18px;
  line-height: 1;
  transition:
    transform 0.3s ease,
    color 0.2s ease;
  flex-shrink: 0;
}

.submenu-toggle::before {
  content: "▼";
}

.nav-item.active > .submenu-toggle {
  transform: rotate(-180deg);
  color: var(--brand);
}

.toggle span,
.toggle span::before,
.toggle span::after {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--deep);
  margin: 0 auto;
  position: relative;
  content: "";
}

.toggle span::before {
  position: absolute;
  top: -6px;
  right: 0;
}

.toggle span::after {
  position: absolute;
  top: 6px;
  right: 0;
}

/* Banner */
.ban {
  margin-top: 22px;
  border-radius: 28px;
  overflow: hidden;
  position: relative;
  background: linear-gradient(120deg, #004b86 0%, #0a78c2 55%, #2bb3e8 100%);
  color: #fff;
  display: flex;
  flex-wrap: wrap;
  min-height: 260px;
}

.ban .tx {
  flex: 1 1 480px;
  padding: 44px 48px;
  position: relative;
  z-index: 1;
}

.crumb {
  font-size: 13px;
  color: #cfe6f8;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.crumb a:hover {
  text-decoration: underline;
}

.ban h1 {
  margin: 10px 0 8px;
  font-size: 38px;
  font-weight: 800;
  line-height: 1.5;
}

.ban p {
  margin: 0;
  max-width: 560px;
  color: #e3f1fc;
  font-size: 16px;
}

.ban .ph {
  flex: 0 1 380px;
  min-height: 220px;
  background-size: cover;
  background-position: center;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 40%);
  mask-image: linear-gradient(to right, transparent, #000 40%);
  opacity: 0.95;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.badges span {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 999px;
  padding: 3px 14px;
  font-size: 13px;
}

/* Main Content & Grid */
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  margin: 32px 0 48px;
  align-items: flex-start;
}

.main {
  flex: 999 1 620px;
  min-width: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 24px;
  padding: 40px 44px;
}

.main h2 {
  font-size: 24px;
  font-weight: 800;
  color: var(--deep);
  margin: 0 0 10px;
  line-height: 1.6;
}

.main h2:not(:first-child) {
  margin-top: 34px;
}

.main p {
  margin: 0 0 14px;
  color: #27405a;
}

.main ul {
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.main li {
  padding-right: 26px;
  position: relative;
  color: #27405a;
}

.main li:before {
  content: "";
  position: absolute;
  right: 0;
  top: 12px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--sky);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 18px 0 8px;
}

.card {
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 20px;
  background: var(--bg);
}

.card:hover {
  border-color: var(--sky);
  box-shadow: 0 8px 24px rgba(0, 90, 158, 0.12);
}

.ic {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #dcedfa;
  color: var(--brand);
  display: grid;
  place-items: center;
  margin-bottom: 10px;
}

.card b {
  display: block;
  font-size: 16px;
  color: var(--deep);
}

.card span {
  font-size: 14px;
  color: var(--mute);
  line-height: 1.8;
}

.tbl {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 10px 0;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  font-size: 14px;
}

.tbl th {
  background: #e8f2fb;
  color: var(--deep);
  text-align: right;
  padding: 10px 16px;
}

.tbl td {
  padding: 10px 16px;
  border-top: 1px solid var(--line);
}

/* Sidebar */
.side {
  flex: 1 1 280px;
  max-width: 340px;
  display: grid;
  gap: 20px;
}

.box {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 22px;
}

.box h3 {
  margin: 0 0 10px;
  font-size: 16px;
  color: var(--deep);
}

.box a.l {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 12px;
  border-radius: 12px;
  font-size: 14px;
  color: var(--ink);
}

.box a.l:hover,
.box a.l.on {
  background: #e8f2fb;
  color: var(--brand);
}

.box.cta {
  background: var(--deep);
  color: #e3eefa;
  border: 0;
}

.box.cta h3 {
  color: #fff;
}

.box.cta .btn {
  background: var(--sky);
  color: #06253f !important;
  width: 100%;
  justify-content: center;
}

/* Company / Slot Components */
.slot {
  border: 2px dashed var(line);
  border-radius: 12px;
  background: #fff;
  color: var(--mute);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 170px;
  text-align: center;
  padding: 12px;
  font-size: 14px;
}

.co {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 22px;
  margin-bottom: 22px;
}

.co-head {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.co-head h3 {
  margin: 0;
  flex: 1;
  color: var(--deep);
}

.co-head h3 small {
  color: var(--mute);
  font-weight: 400;
}

.co-logo {
  height: 56px;
  width: auto;
  max-width: 140px;
  object-fit: contain;
}

.co-body {
  display: grid;
  grid-template-columns: 1fr 240px;
  gap: 20px;
  align-items: start;
}

.co-body h4 {
  margin: 0 0 6px;
  color: var(--brand);
}

.co-body p {
  margin: 0 0 10px;
}

.ext {
  color: var(--brand);
  font-size: 14px;
}

.more {
  position: relative;
  display: inline-block;
  margin-top: 10px;
}

.more-btn {
  border: 1px solid var(--brand);
  background: none;
  color: var(--brand);
  border-radius: 8px;
  padding: 6px 14px;
  font: inherit;
  cursor: pointer; /* تصحیح غلط املایی cvrs0r */
}

.panel {
  display: none;
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  width: 320px;
  max-width: 80vw;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(11, 42, 74, 0.15);
  padding: 14px;
  z-index: 5;
  font-size: 14px;
}

.more:hover .panel,
.more:focus-within .panel {
  display: block;
}

/* Footer */
.ft {
  background: var(--deep);
  color: #b9cde1;
  margin-top: 20px;
  border-radius: 32px 32px 0 0;
  padding: 52px 0 0;
  font-size: 14px;
}

.fcols {
  display: flex;
  flex-wrap: wrap;
  gap: 36px;
}

.fcols > div {
  flex: 1 1 200px;
}

.fcols h4 {
  color: #fff;
  margin: 0 0 12px;
  font-size: 15px;
}

.fcols a {
  display: block;
  padding: 3px 0;
  color: #b9cde1;
}

.fcols a:hover {
  color: #fff;
}

.fcols .about {
  flex: 2 1 320px;
}

.fb {
  margin-top: 36px;
  border-top: 1px solid #20456b;
  padding: 18px 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  color: #93adc7;
}

/* Responsive Media Queries */
@media (max-width: 1020px) {
  .toggle {
    display: block;
  }
  .bar > .btn {
    display: none;
  }
  nav {
    display: none;
    flex: 1 0 100%;
    flex-direction: column;
    align-items: stretch;
    order: 3;
  }
  nav.open {
    display: flex;
  }
  nav a {
    padding: 11px 14px;
  }

  /* ---- نمایش toggle در موبایل ---- */
  .submenu-toggle {
    display: block;
  }

  .nav-item.has-dropdown {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  .nav-item.has-dropdown > .nav-link {
    flex: 1;
  }

  .nav-item.has-dropdown > .dropdown {
    flex-basis: 100%;
  }

  /* ---- Dropdown در موبایل ---- */
  .nav-item {
    display: flex;
    flex-direction: column;
  }

  .dropdown {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    border: none;
    border-right: 2px solid var(--line);
    border-radius: 0;
    margin-right: 16px;
    padding: 4px 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .nav-item.active > .dropdown {
    max-height: 500px;
  }

  /* سطح سوم در موبایل: آکاردئون تو در تو */
  .nav-item.sub {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  .nav-item.sub > .nav-link {
    flex: 1;
    padding-left: 12px;
  }

  .nav-item.sub > .nav-link::after {
    content: none;
  }

  .dropdown.submenu {
    position: static;
    right: auto;
    top: auto;
    transform: none;
    min-width: 0;
    margin-top: 0;
    margin-right: 16px;
    opacity: 1;
    visibility: visible;
    box-shadow: none;
    border: none;
    border-right: 2px solid var(--line);
  }

  .dropdown a {
    padding: 8px 12px;
    font-size: 12.5px;
  }
}

@media (max-width: 760px) {
  .ban .tx {
    padding: 30px 24px;
  }
  .ban h1 {
    font-size: 28px;
  }
  .ban .ph {
    flex-basis: 100%;
    min-height: 160px;
    -webkit-mask-image: none;
    mask-image: none;
  }
  .main {
    padding: 26px 22px;
    border-radius: 20px;
  }
  .side {
    max-width: none;
    flex-basis: 100%;
  }
  .top .wrap {
    padding-top: 6px;
    padding-bottom: 6px;
  }
}

@media (max-width: 700px) {
  .co-body {
    grid-template-columns: 1fr;
  }
}

@media print {
  .top,
  nav,
  .toggle,
  .side,
  .ft {
    display: none;
  }
  .ban {
    background: none;
    color: #000;
  }
}
