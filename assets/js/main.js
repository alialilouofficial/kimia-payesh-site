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
        { t: "هوا", h: "trusted/air.html" },
        { t: "فلزات سنگین", h: "trusted/heavy-metals.html" },
        { t: "زباله عفونی", h: "trusted/infectious-waste.html" },
        { t: "آب و فاضلاب", h: "trusted/water-wastewater.html" },
      ],
    },
    { t: "کنترل آب", h: "water-control.html" },
    { t: "رزومه و سوابق", h: "company-records.html" },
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
  s2.src = base + "assets/video/Hassan-compressed.mp4";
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

// جستجوی سریع دستورالعمل‌ها
(() => {
  const input = document.getElementById("kpDocsSearch");
  if (!input) return;
  const links = [...document.querySelectorAll(".kp-doc-list a")];
  const cols = [...document.querySelectorAll(".kp-doc-col")];
  const empty = document.querySelector(".kp-docs-empty");
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/[\u200c\s]+/g, " ")
      .trim();
  input.addEventListener("input", () => {
    const q = norm(input.value);
    links.forEach((a) => {
      a.hidden =
        q &&
        !norm(
          a.textContent +
            " " +
            a.closest(".kp-doc-col").querySelector("h3").textContent,
        ).includes(q);
    });
    cols.forEach((c) => {
      c.hidden = !c.querySelector("a:not([hidden])");
    });
    empty.hidden = cols.some((c) => !c.hidden);
  });
})();
