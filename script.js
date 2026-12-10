/* ==========================================================
   Сұлтан Айтмұқашев — портфолио
   1. Телефондағы мәзір
   2. Айналдырғанда навигация фоны
   3. Белсенді бөлімді навигацияда белгілеу
   4. Элементтердің баяу пайда болуы
   5. Футердегі жыл
   ========================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var header = document.getElementById("header");
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));

  /* ---------- 1. Телефондағы мәзір ---------- */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Мәзірді жабу" : "Мәзірді ашу");
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });

  // Сілтеме басылғанда мәзір жабылады
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { setMenu(false); }
  });

  /* ---------- 2. Айналдырғанда навигация фоны ---------- */
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Белсенді бөлімді белгілеу ---------- */
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { setActive(entry.target.id); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- 4. Элементтердің баяу пайда болуы ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }

        // Қатар тұрған элементтер бірінен соң бірі шығады
        var siblings = Array.prototype.slice.call(entry.target.parentElement.children)
          .filter(function (el) { return el.classList.contains("reveal"); });
        var index = siblings.indexOf(entry.target);
        entry.target.style.setProperty("--delay", Math.min(index, 5) * 90 + "ms");

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- 5. Футердегі жыл ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
