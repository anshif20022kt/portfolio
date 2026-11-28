/* Scroll reveals and number count-up. Skipped when the visitor prefers reduced motion. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add("in");
      io.unobserve(el);
      setTimeout(function () { el.classList.remove("reveal", "in"); el.style.transitionDelay = ""; }, 1100);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".sec-head, .about-body, .project, .card, .contact-copy").forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 3) * 80 + "ms";
    io.observe(el);
  });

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
})();
