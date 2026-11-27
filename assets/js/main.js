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

    // اگر toggle وجود داره، فقط روی اون کلیک رو مدیریت کن
    if (toggle) {
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        item.classList.toggle("active");

        // بستن سایر منوها (هم‌سطح)
        var siblings = Array.from(item.parentElement.children).filter(
          function (el) {
            return el !== item && el.classList.contains("nav-item");
          },
        );
        siblings.forEach(function (sibling) {
          sibling.classList.remove("active");
        });
      });
    } else {
      // اگر toggle نباشه (دسکتاپ)، رفتار قبلی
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

  // بستن منو با کلیک خارج از آن
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item")) {
      navItems.forEach(function (item) {
        item.classList.remove("active");
      });
    }
  });
})();

// اسلایدر هیرو
(function () {
  var slides = document.querySelectorAll(".hero-slider .slide");
  if (slides.length < 2) return;
  var cur = 0,
    timer;

  function go(n, dir) {
    var old = slides[cur];
    cur = (n + slides.length) % slides.length;
    var next = slides[cur];
    if (old === next) return;

    // اسلاید جدید از یک سمت شروع می‌شود
    next.style.transition = "none";
    next.style.transform = "translateX(" + (dir > 0 ? "-60px" : "60px") + ")";
    void next.offsetWidth; // اعمال فوری
    next.style.transition = "";
    next.style.transform = "";

    // اسلاید قبلی به سمت دیگر می‌رود
    old.classList.remove("active");
    old.style.transform = "translateX(" + (dir > 0 ? "60px" : "-60px") + ")";
    next.classList.add("active");
    setTimeout(function () {
      old.style.transform = "";
    }, 650);
  }

  function auto() {
    clearInterval(timer);
    timer = setInterval(function () {
      go(cur + 1, 1);
    }, 6000);
  }

  document.querySelector(".sl-next").addEventListener("click", function () {
    go(cur + 1, 1);
    auto();
  });
  document.querySelector(".sl-prev").addEventListener("click", function () {
    go(cur - 1, -1);
    auto();
  });
  auto();
})();
