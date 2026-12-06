/* Scroll reveals, heading accent lines, active nav tracking, card 3D tilt/glow, click ripples, and number count-up. */
(function () {
  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduce = reduceQuery.matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Form label focus highlight (works with keyboard & pointer regardless of reduced motion) */
  document.addEventListener("focusin", function (e) {
    var field = e.target;
    if (!field || !field.id) return;
    var label = document.querySelector('.contact-card label[for="' + field.id + '"]');
    if (label) label.classList.add("is-focused");
  });
  document.addEventListener("focusout", function (e) {
    var field = e.target;
    if (!field || !field.id) return;
    var label = document.querySelector('.contact-card label[for="' + field.id + '"]');
    if (label) label.classList.remove("is-focused");
  });

  /* Active nav link tracking on scroll */
  var navLinks = document.querySelectorAll(".nav nav a:not(.nav-cta)");
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    var setActiveNav = function (id) {
      navLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
    };
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (sec) { navIo.observe(sec); });
  }

  if (reduce || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".sec-head").forEach(function (h) { h.classList.add("head-in"); });
    return;
  }

  document.documentElement.classList.add("js");

  /* Scroll reveal with 60ms stagger + section heading accent draw-in */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add("in");
      if (el.classList.contains("sec-head")) el.classList.add("head-in");
      io.unobserve(el);
      setTimeout(function () {
        el.classList.remove("reveal", "in");
        el.style.transitionDelay = "";
      }, 1050);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".sec-head, .about-body, .stats > div, .project, .card, .contact-copy, .contact-card").forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 5) * 60 + "ms";
    io.observe(el);
  });

  /* Stats count-up */
  document.querySelectorAll(".stats strong").forEach(function (el) {
    var m = el.textContent.match(/^([\d.]+)(.*)$/);
    if (!m) return;
    var end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, suffix = m[2];
    var io2 = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io2.disconnect();
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / 1400), ease = 1 - Math.pow(1 - p, 3);
        el.textContent = (end * ease).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.6 });
    io2.observe(el);
  });

  /* Click ripple on primary buttons & nav CTA */
  document.addEventListener("click", function (e) {
    if (reduceQuery.matches) return;
    var btn = e.target && e.target.closest ? e.target.closest(".btn.primary, .nav .nav-cta") : null;
    if (!btn || btn.disabled) return;
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 1.4;
    var ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    var x = (e.clientX ? e.clientX - rect.left : rect.width / 2) - size / 2;
    var y = (e.clientY ? e.clientY - rect.top : rect.height / 2) - size / 2;
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    btn.appendChild(ripple);
    ripple.addEventListener("animationend", function () { ripple.remove(); });
  });

  /* 3D tilt (max 4deg) + cursor-following radial glow on cards */
  if (finePointer) {
    document.querySelectorAll(".project, .card, .contact-card, a.contact-info-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        if (reduceQuery.matches || card.classList.contains("reveal")) return;
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rx = (0.5 - py) * 7; /* clamped well within +/-4deg */
        var ry = (px - 0.5) * 7;
        rx = Math.max(-4, Math.min(4, rx));
        ry = Math.max(-4, Math.min(4, ry));
        card.style.setProperty("--glow-x", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--glow-y", (py * 100).toFixed(1) + "%");
        card.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-3px)";
      }, { passive: true });

      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }
})();
