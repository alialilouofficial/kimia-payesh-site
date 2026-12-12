// منوی موبایل
(function () {
  var b = document.getElementById("navToggle"),
    n = document.getElementById("mainNav");
  if (!b || !n) return;
  b.addEventListener("click", function () {
    var o = n.classList.toggle("open");
    b.setAttribute("aria-expanded", o ? "true" : "false");
  });
})();

// Dropdown Menu - برای موبایل
(function () {
  var navItems = document.querySelectorAll(".nav-item.has-dropdown");

  navItems.forEach(function (item) {
    var link = item.querySelector(":scope > .nav-link");
    var dropdown = item.querySelector(":scope > .dropdown");
    var toggle = item.querySelector(":scope > .submenu-toggle");

    if (toggle) {
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        item.classList.toggle("active");

        var siblings = Array.from(item.parentElement.children).filter(
          function (el) {
            return el !== item && el.classList.contains("nav-item");
          },
        );
        siblings.forEach(function (sibling) {
          sibling.classList.remove("active");
        });
      });
    } else if (link) {
      link.addEventListener("click", function (e) {
        if (window.innerWidth <= 1020) {
          if (dropdown) {
            e.preventDefault();
            item.classList.toggle("active");

            var siblings = Array.from(item.parentElement.children).filter(
              function (el) {
                return el !== item && el.classList.contains("nav-item");
              },
            );
            siblings.forEach(function (sibling) {
              sibling.classList.remove("active");
            });
          }
        }
      });
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item")) {
      navItems.forEach(function (item) {
        item.classList.remove("active");
      });
    }
  });
})();

// اسلایدر هیرو (فید نرم و یکدست)
(function () {
  var slides = document.querySelectorAll(".hero-slider .slide");
  if (slides.length < 2) return;
  var cur = 0,
    timer;

  function go(n) {
    var oldSlide = slides[cur];
    cur = (n + slides.length) % slides.length;
    var nextSlide = slides[cur];

    if (oldSlide === nextSlide) return;

    // فقط کلاس اکتیو جابجا می‌شود تا ترانزیشن فید CSS بدون پرش اجرا شود
    oldSlide.classList.remove("active");
    nextSlide.classList.add("active");
  }

  function auto() {
    clearInterval(timer);
    timer = setInterval(function () {
      go(cur + 1);
    }, 6000);
  }

  var nextBtn = document.querySelector(".sl-next");
  var prevBtn = document.querySelector(".sl-prev");

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      go(cur + 1);
      auto();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      go(cur - 1);
      auto();
    });
  }

  auto();
})();

// منوی کناری درختی برای بخش دستورالعمل و استانداردها
(function () {
  var sc = [].slice.call(document.scripts).filter(function (s) {
    return /assets\/js\/main\.js/.test(s.getAttribute("src") || "");
  })[0];
  if (!sc || location.pathname.indexOf("/pages/standards/") < 0) return;
  var root =
    sc.getAttribute("src").replace("assets/js/main.js", "") +
    "pages/standards/";
  var box = document.querySelector(".side .box:not(.cta)");
  if (!box) return;
  var tree = [
    {
      t: "آب و فاضلاب",
      h: "water.html",
      c: [
        {
          t: "دستورالعمل آزمایش‌ها",
          h: "water-wastewater/water-tests.html",
        },
        {
          t: "قوانین و استانداردها",
          h: "water-wastewater/laws-standards.html",
        },
      ],
    },
    { t: "هوا", h: "air.html" },
    {
      t: "خاک",
      h: "soil.html",
      c: [
        { t: "دستور کار آزمایشات", h: "soil/soil-tests.html" },
        {
          t: "دستورالعمل آماده‌سازی نمونه‌ها",
          h: "soil/sample-preparation.html",
        },
      ],
    },
    {
      t: "آیین‌نامه‌های ملی و بین‌المللی",
      h: "national-international-regulations.html",
    },
    { t: "تعرفه خدمات", h: "service-tariffs.html" },
  ];
  var cur = location.pathname.split("/pages/standards/")[1] || "";
  function has(n) {
    return n.h === cur || (n.c || []).some(has);
  }
  function build(list, lvl) {
    var ul = document.createElement("div");
    ul.className = "tr tr" + lvl;
    list.forEach(function (n) {
      var item = document.createElement("div");
      item.className = "ti";
      var a = document.createElement("a");
      a.className = "l";
      a.href = root + n.h;
      a.innerHTML =
        "<b>" + n.t + "</b>" + (n.c ? '<span class="ar">›</span>' : "");
      if (n.h === cur) {
        a.classList.add("on");
        a.setAttribute("aria-current", "page");
      }
      item.appendChild(a);
      if (n.c) {
        var p = document.createElement("div");
        p.className = "acc-panel";
        var i = document.createElement("div");
        i.className = "acc-inner";
        i.appendChild(build(n.c, lvl + 1));
        p.appendChild(i);
        item.appendChild(p);
        if (has(n)) item.classList.add("open");
        a.addEventListener("click", function (e) {
          e.preventDefault();
          var o = !item.classList.contains("open");
          [].forEach.call(ul.children, function (s) {
            s.classList.remove("open");
          });
          item.classList.toggle("open", o);
        });
      }
      ul.appendChild(item);
    });
    return ul;
  }
  var h = box.querySelector("h3");
  var title = h ? h.cloneNode(true) : document.createElement("h3");
  title.textContent = "دستورالعمل و استانداردها";
  box.innerHTML = "";
  box.classList.add("tree");
  box.appendChild(title);
  var wrap = document.createElement("div");
  wrap.className = "acc-panel";
  var inn = document.createElement("div");
  inn.className = "acc-inner";
  inn.appendChild(build(tree, 0));
  wrap.appendChild(inn);
  box.appendChild(wrap);
  title.setAttribute("role", "button");
  title.setAttribute("tabindex", "0");
  function set(o) {
    box.classList.toggle("open", o);
    title.setAttribute("aria-expanded", o ? "true" : "false");
  }
  set(true);
  title.addEventListener("click", function () {
    set(!box.classList.contains("open"));
  });
  title.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      set(!box.classList.contains("open"));
    }
  });
})();

// منوی کناری سایر بخش‌ها: بدون فلش، عنوان بازشونده
(function () {
  if (
    location.pathname.indexOf("/pages/standards/") >= 0 ||
    location.pathname.indexOf("/pages/laboratory/") >= 0
  )
    return;
  [].forEach.call(
    document.querySelectorAll(".side .box:not(.cta)"),
    function (box) {
      var h = box.querySelector("h3");
      if (!h || box.classList.contains("flat")) return;
      var links = [].slice.call(box.querySelectorAll("a.l"));
      links.forEach(function (a) {
        var s = a.querySelector("span");
        if (s) s.remove();
      });
      var wrap = document.createElement("div");
      wrap.className = "acc-panel";
      var inn = document.createElement("div");
      inn.className = "acc-inner";
      links.forEach(function (a) {
        inn.appendChild(a);
      });
      wrap.appendChild(inn);
      box.appendChild(wrap);
      box.classList.add("flat", "open");
      h.setAttribute("role", "button");
      h.setAttribute("tabindex", "0");
      function set(o) {
        box.classList.toggle("open", o);
        h.setAttribute("aria-expanded", o ? "true" : "false");
      }
      h.addEventListener("click", function () {
        set(!box.classList.contains("open"));
      });
      h.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          set(!box.classList.contains("open"));
        }
      });
    },
  );
})();

// منوی درختی خدمات آزمایشگاهی
(function () {
  var sc = [].slice.call(document.scripts).filter(function (s) {
    return /assets\/js\/main\.js/.test(s.getAttribute("src") || "");
  })[0];
  if (!sc || location.pathname.indexOf("/pages/laboratory/") < 0) return;
  var root =
    sc.getAttribute("src").replace("assets/js/main.js", "") +
    "pages/laboratory/";
  var box = document.querySelector(".side .box:not(.cta)");
  if (!box || box.classList.contains("flat")) return;
  var tree = [
    {
      t: "آزمایشگاه معتمد",
      h: "trusted/TrustMain.html",
      c: [
        {
          t: "آلاینده‌های هوا",
          h: "trusted/air.html",
          c: [
            { t: "گازهای حاصل از احتراق", h: "trusted/Air/Ehteragh.html" },
            { t: "ذرات معلق", h: "trusted/Air/Zarat.html" },
          ],
        },
        {
          t: "خاک",
          h: "trusted/heavy-metals.html",
          c: [
            { t: "کشاورزی", h: "trusted/Dirt/keshavrzi.html" },
            { t: "معدن", h: "trusted/Dirt/maadan.html" },
            { t: "پسماند", h: "trusted/Dirt/pasmand.html" },
          ],
        },
        { t: "زباله عفونی", h: "trusted/infectious-waste.html" },
        {
          t: "آب، فاضلاب و منابع آب",
          h: "trusted/water-wastewater.html",
          c: [
            { t: "آزمون‌های میکروبی آب", h: "trusted/Water/Mircorbe.html" },
            { t: "آزمون‌های فیزیکوشیمیایی آب", h: "trusted/Water/Azmoon.html" },
            { t: "فلزات سنگین آب", h: "trusted/Water/FelezatSangin.html" },
            { t: "کنترل آب", h: "water-control.html" },
          ],
        },
      ],
    },
  ];
  var cur = location.pathname.split("/pages/laboratory/")[1] || "";
  if (cur === "") cur = "laboratory.html";
  function has(n) {
    return n.h === cur || (n.c || []).some(has);
  }
  function build(list, lvl) {
    var ul = document.createElement("div");
    ul.className = "tr tr" + lvl;
    list.forEach(function (n) {
      var item = document.createElement("div");
      item.className = "ti";
      var a = document.createElement("a");
      a.className = "l";
      a.href = root + n.h;
      a.innerHTML =
        "<b>" + n.t + "</b>" + (n.c ? '<span class="ar">›</span>' : "");
      if (n.h === cur) {
        a.classList.add("on");
        a.setAttribute("aria-current", "page");
      }
      item.appendChild(a);
      if (n.c) {
        var p = document.createElement("div");
        p.className = "acc-panel";
        var i = document.createElement("div");
        i.className = "acc-inner";
        i.appendChild(build(n.c, lvl + 1));
        p.appendChild(i);
        item.appendChild(p);
        if (has(n)) item.classList.add("open");
        a.addEventListener("click", function (e) {
          e.preventDefault();
          item.classList.toggle("open");
        });
      }
      ul.appendChild(item);
    });
    return ul;
  }
  var h = box.querySelector("h3");
  var title = h.cloneNode(true);
  title.textContent = "خدمات آزمایشگاهی";
  box.innerHTML = "";
  box.classList.add("tree");
  box.appendChild(title);
  var w = document.createElement("div");
  w.className = "acc-panel";
  var inn = document.createElement("div");
  inn.className = "acc-inner";
  inn.appendChild(build(tree, 0));
  w.appendChild(inn);
  box.appendChild(w);
  function set(o) {
    box.classList.toggle("open", o);
  }
  set(true);
  title.addEventListener("click", function () {
    set(!box.classList.contains("open"));
  });
})();

/* ═══ ویدیوی پس‌زمینه ═══ */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var mobile = window.matchMedia("(max-width: 760px)").matches;
  if (reduce || saveData || mobile) return;

  var isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(
    navigator.userAgent,
  );

  // مسیر پایه‌ی سایت از روی آدرس main.js (مثل منوهای درختی بالا)
  var sc = [].slice.call(document.scripts).filter(function (s) {
    return /assets\/js\/main\.js/.test(s.getAttribute("src") || "");
  })[0];
  var base = sc
    ? sc.getAttribute("src").replace(/assets\/js\/main\.js.*$/, "")
    : "/";

  var wrap = document.createElement("div");
  wrap.className = "bg-video" + (isSafari ? " fallback" : "");
  wrap.setAttribute("aria-hidden", "true");

  var video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");

  // Safari: مستقیم MP4 ، بقیه: WebM شفاف و در صورت نبود، MP4
  if (!isSafari) {
    var s1 = document.createElement("source");
    s1.src = base + "assets/video/Hassan-compressed.webm";
    s1.type = "video/webm";
    video.appendChild(s1);
  }
  var s2 = document.createElement("source");
  s2.src = base + "assets/video/Hassan-compressed.webm";
  s2.type = "video/mp4";
  video.appendChild(s2);

  wrap.appendChild(video);
  document.body.prepend(wrap);

  var p = video.play();
  if (p && p.catch) p.catch(function () {});
})();

/* ============================================================
   about.js — انیمیشن‌های صفحه «درباره ما»
   مسیر پیشنهادی: assets/js/about.js  (بعد از main.js لود شود)
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- نوار پیشرفت اسکرول ---- */
  var bar = document.querySelector(".ab-progress");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)) + ")";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- ظاهر شدن عناصر هنگام اسکرول ---- */
  var items = document.querySelectorAll(".ab-reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* ---- شمارنده‌های آماری ---- */
  var faDigits = "۰۱۲۳۴۵۶۷۸۹";
  function toFa(n) {
    return String(n).replace(/\d/g, function (d) {
      return faDigits[d];
    });
  }
  function count(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) {
      el.textContent = toFa(target) + suffix;
      return;
    }
    var start = null,
      dur = 1800;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = toFa(Math.round(target * eased)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            count(e.target);
            co.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach(function (el) {
      co.observe(el);
    });
  } else {
    counters.forEach(count);
  }

  /* ---- لایت‌باکس گالری ---- */
  var lb = document.getElementById("abLightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll(".ab-gallery figure").forEach(function (fig) {
      fig.addEventListener("click", function () {
        var img = fig.querySelector("img");
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.classList.add("open");
      });
    });
    var close = function () {
      lb.classList.remove("open");
    };
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.tagName === "BUTTON") close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }
})();

/* قبل از </body> و بعد از main.js اضافه کنید */
(() => {
  const fa = (n) => n.toLocaleString("fa-IR", { useGrouping: false });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ظاهر شدن بخش‌ها (فقط یک بار)
  document
    .querySelectorAll(".kp-fields .kp-field,.kp-why li,.kp-steps li")
    .forEach((el) => el.classList.add("kp-hide"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll(".kp-hide,.kp-process").forEach((el, i) => {
    el.style.transitionDelay = el.classList.contains("kp-hide")
      ? (i % 4) * 90 + "ms"
      : "";
    io.observe(el);
  });

  // شمارنده آمار
  const so = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        so.unobserve(e.target);
        const el = e.target,
          end = +el.dataset.count,
          pre = el.dataset.prefix || "";
        if (reduce) return;
        const t0 = performance.now(),
          dur = 1400;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1),
            v = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = pre + fa(v);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll("[data-count]").forEach((el) => so.observe(el));
})();

/* قبل از </body> و بعد از main.js اضافه کنید */
(() => {
  const fa = (n) => n.toLocaleString("fa-IR", { useGrouping: false });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ظاهر شدن بخش‌ها (فقط یک بار)
  document
    .querySelectorAll(".kp-fields .kp-field,.kp-why li,.kp-steps li")
    .forEach((el) => el.classList.add("kp-hide"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll(".kp-hide,.kp-process").forEach((el, i) => {
    el.style.transitionDelay = el.classList.contains("kp-hide")
      ? (i % 4) * 90 + "ms"
      : "";
    io.observe(el);
  });

  // شمارنده آمار
  const so = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        so.unobserve(e.target);
        const el = e.target,
          end = +el.dataset.count,
          pre = el.dataset.prefix || "";
        if (reduce) return;
        const t0 = performance.now(),
          dur = 1400;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1),
            v = Math.round(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = pre + fa(v);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll("[data-count]").forEach((el) => so.observe(el));
})();

// جستجوی سراسری عنوان واقعی تمام PDFهای موجود در بخش‌های سایت
(() => {
  const input = document.getElementById("kpDocsSearch");
  if (!input) return;

  const links = [...document.querySelectorAll(".kp-doc-list a")];
  const cols = [...document.querySelectorAll(".kp-doc-col")];
  const empty = document.querySelector(".kp-docs-empty");
  const results = document.getElementById("kpPdfSearchResults");
  const pdfIndex = [
    {
      title: "حد مجاز خروجی آلاینده‌های گازی - مصوب ۱۳۹۵",
      path: "assets/pdf/DasturEstandard/Hava/Hade_Mojaz-1395_3415.pdf",
      section: "هوا",
      filename: "Hade_Mojaz-1395_3415.pdf",
    },
    {
      title: "قانون نحوه جلوگیری از آلودگی هوا - مصوب ۱۳۷۴",
      path: "assets/pdf/DasturEstandard/Hava/Ganon_Alodegi_Hava_3232.pdf",
      section: "هوا",
      filename: "Ganon_Alodegi_Hava_3232.pdf",
    },
    {
      title: "استانداردهای هوای پاک - ۱۳۸۲",
      path: "assets/pdf/DasturEstandard/Hava/Standard_Havae_Pak_3431.pdf",
      section: "هوا",
      filename: "Standard_Havae_Pak_3431.pdf",
    },
    {
      title: "قانون مدیریت پسماند - مصوب ۱۳۸۳",
      path: "assets/pdf/DasturEstandard/Meli/Ganon_pasmand_5153.pdf",
      section: "آیین‌نامه‌های ملی و بین‌المللی",
      filename: "Ganon_pasmand_5153.pdf",
    },
    {
      title: "کنوانسیون بین‌المللی بازل",
      path: "assets/pdf/DasturEstandard/Meli/Basel_Convention__4937.pdf",
      section: "آیین‌نامه‌های ملی و بین‌المللی",
      filename: "Basel_Convention__4937.pdf",
    },
    {
      title: "تعرفه سازمان حفاظت محیط زیست - ۱۳۹۴",
      path: "assets/pdf/DasturEstandard/Khadamat/Tarefe_Mohit_Zist_4602.pdf",
      section: "تعرفه خدمات",
      filename: "Tarefe_Mohit_Zist_4602.pdf",
    },
    {
      title: "دستورالعمل تجزیه آزمایشگاهی نمونه‌های خاک و آب - نشریه شماره ۴۶۷",
      path: "assets/pdf/DasturEstandard/Khak/Azmayesh/Nashriye_467_3311.pdf",
      section: "خاک",
      filename: "Nashriye_467_3311.pdf",
    },
    {
      title: "استانداردهای خروجی فاضلاب‌های تصفیه‌شده - مصوب ۱۳۷۳",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Wastewater_Standard_0845.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Wastewater_Standard_0845.pdf",
    },
    {
      title: "استانداردها و ویژگی‌های آب شرب - استاندارد ملی ۱۰۵۳",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/1053_0940.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "1053_0940.pdf",
    },
    {
      title: "استانداردهای آب آشامیدنی - EPA",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Drinking_Water_Standards_-_2012_0858.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Drinking_Water_Standards_-_2012_0858.pdf",
    },
    {
      title: "استانداردهای آب شرب - سازمان بهداشت جهانی",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/WHO-_drinking_water_standards_4005.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "WHO-_drinking_water_standards_4005.pdf",
    },
    {
      title: "تفسیر پارامترهای کیفی آب - EPA",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Water_Quality-_EPA_0749.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Water_Quality-_EPA_0749.pdf",
    },
    {
      title: "استاندارد کیفی آب برای طیور",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Tiuor_Standard_2646.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Tiuor_Standard_2646.pdf",
    },
    {
      title: "استاندارد کیفی آب برای پرورش آبزیان",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Abziyan_standard_2707.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Abziyan_standard_2707.pdf",
    },
    {
      title: "آیین‌نامه جلوگیری از آلودگی آب - مصوب ۱۳۷۳",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Jelojiri_alodagi_ab_2655.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Jelojiri_alodagi_ab_2655.pdf",
    },
    {
      title: "دستورالعمل نمونه‌برداری آب - نشریه ۲۷۴ سازمان مدیریت",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/gavanin/Nemone_Bardari_Ab_2303.pdf",
      section: "آب و فاضلاب / قوانین و استانداردها",
      filename: "Nemone_Bardari_Ab_2303.pdf",
    },
    {
      title: "COD - دستور کار فارسی",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/COD-_Farsi_4512.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "COD-_Farsi_4512.pdf",
    },
    {
      title: "Standard Methods - COD",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_COD_5252.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_COD_5252.pdf",
    },
    {
      title: "Standard Methods - BOD",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_BOD_5004.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_BOD_5004.pdf",
    },
    {
      title: "اسیدیته - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-ACIDITY_0251.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-ACIDITY_0251.pdf",
    },
    {
      title: "قلیائیت - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-ALKALINITY_0300.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-ALKALINITY_0300.pdf",
    },
    {
      title: "آمونیاک - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_AMMONIA_4621.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_AMMONIA_4621.pdf",
    },
    {
      title: "نیترات - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Nitrate_5458.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Nitrate_5458.pdf",
    },
    {
      title: "نیتریت - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Nitrite_5558.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Nitrite_5558.pdf",
    },
    {
      title: "ازت آلی - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Organic_Nitrogen_5634.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Organic_Nitrogen_5634.pdf",
    },
    {
      title: "فسفات - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_PHOSPHORUS_5927.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_PHOSPHORUS_5927.pdf",
    },
    {
      title: "سولفات - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_SULFATE_0020.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_SULFATE_0020.pdf",
    },
    {
      title: "سولفید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_SULFIDE_0148.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_SULFIDE_0148.pdf",
    },
    {
      title: "سولفیت - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_SULFITE_0200.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_SULFITE_0200.pdf",
    },
    {
      title: "کلرید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_CHLORIDE_5158.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_CHLORIDE_5158.pdf",
    },
    {
      title: "اکسیژن محلول - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_DISSOLVED_OXYGEN_5755.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_DISSOLVED_OXYGEN_5755.pdf",
    },
    {
      title: "کلر آزاد - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Residual_Chlorine_5954.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Residual_Chlorine_5954.pdf",
    },
    {
      title: "دترجنت - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_SURFACTANTS_0216.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_SURFACTANTS_0216.pdf",
    },
    {
      title: "بور - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Boron_5100.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Boron_5100.pdf",
    },
    {
      title: "برمید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_Bromide_5117.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_Bromide_5117.pdf",
    },
    {
      title: "کربنات کلسیم اشباع - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-CALCIUM_CARBONATE_SATURATION_0310.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-CALCIUM_CARBONATE_SATURATION_0310.pdf",
    },
    {
      title: "فلوراید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_FLUORIDE_5407.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_FLUORIDE_5407.pdf",
    },
    {
      title: "سیانید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_CYANIDE_5327.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_CYANIDE_5327.pdf",
    },
    {
      title: "دی‌اکسید کربن - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_CARBON_DIOXIDE_5125.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_CARBON_DIOXIDE_5125.pdf",
    },
    {
      title: "ازن - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_OZONE_5901.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_OZONE_5901.pdf",
    },
    {
      title: "یدات - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_IODATE_5415.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_IODATE_5415.pdf",
    },
    {
      title: "ید - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_IODINE_5427.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_IODINE_5427.pdf",
    },
    {
      title: "دی‌اکسید کلر - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_CHLORINE_DIOXIDE_5232.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_CHLORINE_DIOXIDE_5232.pdf",
    },
    {
      title: "چربی و روغن - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_OIL_AND_GREASE_5606.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_OIL_AND_GREASE_5606.pdf",
    },
    {
      title: "سیلیس - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_SILICA_0002.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_SILICA_0002.pdf",
    },
    {
      title: "تانن و لیگنین - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_TANNIN_AND_LIGNIN_0223.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_TANNIN_AND_LIGNIN_0223.pdf",
    },
    {
      title: "فنل - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_PHENOLS_5916.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_PHENOLS_5916.pdf",
    },
    {
      title: "پتاسیم پرمنگنات - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_POTASSIUM_PERMANGANATE_5940.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_POTASSIUM_PERMANGANATE_5940.pdf",
    },
    {
      title: "Standard Methods - pH",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_pH_5910.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_pH_5910.pdf",
    },
    {
      title: "کدورت - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_TURBIDITY_0242.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_TURBIDITY_0242.pdf",
    },
    {
      title: "هالوژن‌های آلی حل‌شده - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_DISSOLVED_ORGANIC_HALOGEN_5339.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_DISSOLVED_ORGANIC_HALOGEN_5339.pdf",
    },
    {
      title: "هدایت الکتریکی - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_CONDUCTIVITY_5308.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_CONDUCTIVITY_5308.pdf",
    },
    {
      title: "خاک - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-Metals_0408.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-Metals_0408.pdf",
    },
    {
      title: "Standard Methods - TOC",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_TOC_0233.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_TOC_0233.pdf",
    },
    {
      title: "موجودات زنده آبزی - Standard Methods",
      path: "assets/pdf/DasturEstandard/AbVaFazelab/Azmayesh/SM-_AQUATIC_HUMIC_SUBSTANCES_3643.pdf",
      section: "آب و فاضلاب / دستورالعمل آزمایش‌ها",
      filename: "SM-_AQUATIC_HUMIC_SUBSTANCES_3643.pdf",
    },
  ];

  const normalize = (value) =>
    String(value || "")
      .normalize("NFKC")
      .toLocaleLowerCase("fa")
      .replace(/[يى]/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[\u200c\u200f\u200e]/g, " ")
      .replace(/[_\-./\\]+/g, " ")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

  function renderPdfResults(query) {
    if (!results) return 0;
    results.replaceChildren();
    if (!query) {
      results.hidden = true;
      return 0;
    }

    const terms = query.split(" ").filter(Boolean);
    const matches = pdfIndex.filter((item) => {
      const searchable = normalize(
        `${item.title} ${item.filename} ${item.section}`,
      );
      return terms.every((term) => searchable.includes(term));
    });

    if (matches.length) {
      const heading = document.createElement("h3");
      heading.className = "kp-pdf-results-title";
      heading.textContent = `فایل‌های PDF پیدا شده (${matches.length})`;
      results.appendChild(heading);

      const list = document.createElement("div");
      list.className = "kp-pdf-results-list";

      matches.forEach((item) => {
        const card = document.createElement("div");
        card.className = "kp-pdf-result-card";

        const link = document.createElement("a");
        link.className = "kp-pdf-result";
        // مسیر از ریشه سایت ساخته می‌شود و روی GitHub Pages در زیرپوشه هم درست است.
        link.href = new URL(item.path, document.baseURI).href;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = item.title;

        const meta = document.createElement("span");
        meta.className = "kp-pdf-result-section";
        meta.textContent = `${item.section} · ${item.filename}`;

        card.append(link, meta);
        list.appendChild(card);
      });

      results.appendChild(list);
    }

    results.hidden = matches.length === 0;
    return matches.length;
  }

  input.addEventListener("input", () => {
    const query = normalize(input.value);

    links.forEach((link) => {
      const category =
        link.closest(".kp-doc-col")?.querySelector("h3")?.textContent || "";
      const searchable = normalize(
        `${link.textContent} ${category} ${link.getAttribute("href")}`,
      );
      link.hidden =
        Boolean(query) &&
        !query
          .split(" ")
          .filter(Boolean)
          .every((term) => searchable.includes(term));
    });

    cols.forEach((column) => {
      column.hidden = !column.querySelector("a:not([hidden])");
    });

    const pdfCount = renderPdfResults(query);
    const pageCount = links.filter((link) => !link.hidden).length;
    if (empty) empty.hidden = !query || pageCount + pdfCount > 0;
  });
})();

/* رزومه و سوابق صفحه اصلی: ظاهر شدن + شمارنده (فقط یک‌بار) */
(() => {
  const box = document.querySelector(".rs-box");
  if (
    !box ||
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const fa = (n) => n.toLocaleString("fa-IR");
  const nums = [...box.querySelectorAll("[data-rs-count]")];

  // حالت اولیه: مخفی و عددها روی صفر
  box.classList.add("rs-hide");
  nums.forEach((el) => {
    el.textContent = fa(0) + (el.dataset.rsSuffix || "");
  });

  const run = (el, delay) => {
    const end = +el.dataset.rsCount;
    const suffix = el.dataset.rsSuffix || "";
    const dur = 1500;
    setTimeout(() => {
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = fa(v) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
  };

  new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        box.classList.remove("rs-hide");
        nums.forEach((el, i) => run(el, 400 + i * 150));
      });
    },
    { threshold: 0.3 },
  ).observe(box);
})();

/*---------------------------------دکمه برای اسکرول به سمت فوتر-----------------------

/* دکمه شناور: رفتن به فوتر (آدرس و تماس) */
(() => {
  const footer = document.querySelector("footer.ft");
  if (!footer) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ft-jump";
  btn.setAttribute("aria-label", "رفتن به پایین صفحه: آدرس و راه‌های تماس");
  btn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>' +
    '<circle cx="12" cy="10" r="3"/></svg>' +
    "<span>آدرس و تماس</span>";
  document.body.appendChild(btn);

  btn.addEventListener("click", () => {
    footer.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "end",
    });
  });

  // وقتی فوتر دیده می‌شود، دکمه مخفی شود
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([e]) => btn.classList.toggle("is-hidden", e.isIntersecting),
      { threshold: 0.15 },
    ).observe(footer);
  }
})();
