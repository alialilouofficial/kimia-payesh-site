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
