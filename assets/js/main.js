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
    s1.src = "/assets/video/Hassan-compressed.webm";
    s1.type = "video/webm";
    video.appendChild(s1);
  }
  var s2 = document.createElement("source");
  s2.src = "/assets/video/Hassan-compressed.mp4";
  s2.type = "video/mp4";
  video.appendChild(s2);

  wrap.appendChild(video);
  document.body.prepend(wrap);

  var p = video.play();
  if (p && p.catch) p.catch(function () {});
})();
