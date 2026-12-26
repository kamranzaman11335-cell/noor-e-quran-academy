/* =========================================================
   Qari Muhammad Yousuf — Online Quran Classes
   ========================================================= */

/* The teacher's WhatsApp number: country code + number, digits only.
   Change it here once; every WhatsApp link on the page uses this value. */
var TEACHER = {
  name: "Qari Muhammad Yousuf",
  whatsapp: "923182838849"
};

var MESSAGES = {
  en: "Assalam-o-Alaikum, I want to book a free 3-day trial Quran class.",
  ur: "السلام علیکم، میں قرآن کی 3 دن کی مفت ٹرائل کلاس بک کرنا چاہتا ہوں۔"
};

(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var STORAGE_KEY = "qyw-lang";
  var currentLang = "en";

  root.classList.add("js");

  /* ---------- Language ---------- */
  function waLink(lang) {
    var msg = MESSAGES[lang] || MESSAGES.en;
    return "https://wa.me/" + TEACHER.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  function savedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "ur" ? "ur" : "en";
    } catch (e) {
      return "en";
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "ur" ? "ur" : "en";
    var isUr = currentLang === "ur";

    body.classList.toggle("lang-ur", isUr);
    root.setAttribute("lang", isUr ? "ur" : "en");

    var nodes = document.querySelectorAll("[data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.textContent = isUr ? el.getAttribute("data-ur") : el.getAttribute("data-en");
    }

    var links = document.querySelectorAll("a[data-wa]");
    var href = waLink(currentLang);
    for (var j = 0; j < links.length; j++) {
      links[j].setAttribute("href", href);
      links[j].setAttribute("target", "_blank");
      links[j].setAttribute("rel", "noopener");
    }

    var label = document.getElementById("langLabel");
    if (label) label.textContent = isUr ? "English" : "اردو";

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        isUr ? "Switch language to English" : "Switch language to Urdu"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) { /* private mode: ignore */ }
  }

  var langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(currentLang === "ur" ? "en" : "ur");
    });
  }

  /* ---------- Mobile menu ---------- */
  var header = document.getElementById("siteHeader");
  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("primaryNav");

  function closeMenu() {
    if (!header) return;
    header.classList.remove("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
  }
  document.addEventListener("click", function (e) {
    if (header && header.classList.contains("nav-open") && !header.contains(e.target)) {
      closeMenu();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Header shadow on scroll ---------- */
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    for (var r = 0; r < reveals.length; r++) {
      var siblings = reveals[r].parentElement
        ? Array.prototype.filter.call(reveals[r].parentElement.children, function (c) {
            return c.classList.contains("reveal");
          })
        : [];
      var idx = siblings.indexOf(reveals[r]);
      if (idx > 0) reveals[r].style.transitionDelay = Math.min(idx, 5) * 90 + "ms";
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    for (var k = 0; k < reveals.length; k++) observer.observe(reveals[k]);
  } else {
    for (var m = 0; m < reveals.length; m++) reveals[m].classList.add("visible");
  }

  /* ---------- Init ---------- */
  applyLanguage(savedLang());
})();
