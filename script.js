/* =========================================================
   Камышанова Елизавета Сергеевна — интерактив
   ========================================================= */

(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var nav = document.getElementById("nav");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var bookingDialog = document.getElementById("bookingDialog");

  /* ---------- Онлайн-запись (YCLIENTS) ----------
     Вставьте сюда персональную ссылку врача из YCLIENTS, например:
     var ONLINE_BOOKING_URL = "https://n123456.yclients.ru/";
     Пока строка пустая, кнопки ведут на резервные адреса из index.html. */

  var ONLINE_BOOKING_URL = "";

  if (ONLINE_BOOKING_URL) {
    document.querySelectorAll("[data-online-booking]").forEach(function (link) {
      link.setAttribute("href", ONLINE_BOOKING_URL);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    });
  }

  /* ---------- Sticky header ---------- */

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */

  function closeMenu() {
    if (!header || !navToggle) return;
    header.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Открыть меню");
    if (!bookingDialog || !bookingDialog.open) {
      document.body.classList.remove("no-scroll");
    }
  }

  if (navToggle && header && nav) {
    navToggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("menu-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
      document.body.classList.toggle("no-scroll", isOpen);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("menu-open") && !header.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var groups = new Map();

  revealItems.forEach(function (item) {
    var parent = item.parentElement;
    var index = groups.get(parent) || 0;
    item.style.transitionDelay = Math.min(index, 5) * 70 + "ms";
    groups.set(parent, index + 1);
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- Booking dialog ---------- */

  if (bookingDialog) {
    document.querySelectorAll("[data-open-booking]").forEach(function (button) {
      button.addEventListener("click", function () {
        closeMenu();

        if (typeof bookingDialog.showModal === "function") {
          bookingDialog.showModal();
        } else {
          bookingDialog.setAttribute("open", "");
        }

        document.body.classList.add("no-scroll");
      });
    });

    bookingDialog.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
    });

    bookingDialog.addEventListener("click", function (event) {
      if (event.target === bookingDialog) {
        bookingDialog.close();
      }
    });

    bookingDialog.querySelectorAll('a[target="_blank"]').forEach(function (link) {
      link.addEventListener("click", function () {
        bookingDialog.close();
      });
    });
  }

  /* ---------- Active nav link ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var sectionLinks = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  function updateActiveLink() {
    if (!sectionLinks.length) return;

    var marker = window.scrollY + window.innerHeight * 0.32;
    var current = null;

    sectionLinks.forEach(function (item) {
      if (item.section.offsetTop <= marker) current = item;
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
      current = sectionLinks[sectionLinks.length - 1];
    }

    sectionLinks.forEach(function (item) {
      item.link.classList.toggle("is-active", item === current);
    });
  }

  if (sectionLinks.length) {
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
  }

  /* ---------- Точный переход по якорю после загрузки ---------- */

  function scrollToHash() {
    if (!window.location.hash || window.location.hash.length < 2) return;

    var id = decodeURIComponent(window.location.hash.slice(1));
    var target = document.getElementById(id);
    if (!target) return;

    requestAnimationFrame(function () {
      target.scrollIntoView();
    });
  }

  window.addEventListener("load", scrollToHash);

  /* ---------- Current year ---------- */

  var yearNode = document.querySelector("[data-year]");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
})();
