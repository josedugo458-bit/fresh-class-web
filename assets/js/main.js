/* =========================================================
   Fre$h Class — interacciones del sitio
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.FRESH_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function waLink(message) {
    var text = encodeURIComponent(message || "Hola Fre$h Class");
    return "https://wa.me/" + (CFG.whatsapp || "") + "?text=" + text;
  }

  /* ---------- Enlaces de redes y correo ---------- */
  document.querySelectorAll(".js-ig").forEach(function (a) {
    a.href = "https://www.instagram.com/" + CFG.instagram + "/";
    a.textContent = "@" + CFG.instagram;
  });
  document.querySelectorAll(".js-tt").forEach(function (a) {
    a.href = "https://www.tiktok.com/@" + CFG.tiktok;
    a.textContent = "@" + CFG.tiktok;
  });
  document.querySelectorAll(".js-mail").forEach(function (a) {
    a.href = "mailto:" + CFG.email;
    a.textContent = CFG.email;
  });

  /* ---------- Botones de WhatsApp ---------- */
  document.querySelectorAll(".js-wa").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var msg = a.getAttribute("data-msg") || "";
      var card = a.closest(".product-card");
      if (card) {
        var active = card.querySelector(".swatch.is-active");
        if (active) msg += " (color: " + active.getAttribute("aria-label") + ")";
      }
      e.preventDefault();
      window.open(waLink(msg + "."), "_blank", "noopener");
    });
  });

  /* ---------- "Agenda una visita" preselecciona Club ---------- */
  document.querySelectorAll(".js-club").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = document.getElementById("f-type");
      if (sel) sel.value = "Club o academia";
    });
  });

  /* ---------- Header sólido al hacer scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Selector de color de empaque ---------- */
  document.querySelectorAll(".product-card[data-product]").forEach(function (card) {
    var product = card.getAttribute("data-product");
    var img = card.querySelector(".product-media img");
    var names = { navy: "azul petróleo", magenta: "magenta", aqua: "aqua", lime: "verde lima" };
    var label = product === "overgrip" ? "Overgrip Absorbent" : "Dampener Pro Feel";
    card.querySelectorAll(".swatch").forEach(function (sw) {
      sw.addEventListener("click", function () {
        card.querySelectorAll(".swatch").forEach(function (s) {
          s.classList.remove("is-active");
          s.setAttribute("aria-checked", "false");
        });
        sw.classList.add("is-active");
        sw.setAttribute("aria-checked", "true");
        var color = sw.getAttribute("data-color");
        var src = "assets/img/pack-" + product + "-" + color + ".jpg";
        img.classList.add("is-fading");
        setTimeout(function () {
          img.src = src;
          img.alt = "Empaque " + label + " Fre$h Class, edición " + names[color];
          img.classList.remove("is-fading");
        }, reduceMotion ? 0 : 180);
      });
    });
  });

  /* ---------- Formulario → WhatsApp ---------- */
  var form = document.getElementById("contact-form");
  var err = document.getElementById("form-error");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var type = form.type.value;
    var message = form.message.value.trim();
    if (!name || !message) {
      err.hidden = false;
      (name ? form.message : form.name).focus();
      return;
    }
    err.hidden = true;
    var text = "Hola Fre$h Class, soy " + name + " (" + type + ").\n\n" + message;
    window.open(waLink(text), "_blank", "noopener");
    form.reset();
  });

  /* ---------- Videos: pausar si el usuario prefiere menos movimiento ---------- */
  document.querySelectorAll("video").forEach(function (v) {
    if (reduceMotion) { v.removeAttribute("autoplay"); v.pause(); }
  });

  /* ---------- Aparición al hacer scroll ---------- */
  var revealTargets = document.querySelectorAll(
    ".section-head, .product-card, .values li, .club-card, .faq details, .contact-form, .brand-text"
  );
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealTargets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Año del footer ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
