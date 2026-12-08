/* Pause off-screen project SVG SMIL animations to keep scrolling smooth. */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var svgs = document.querySelectorAll(".project-visual svg");
  if (!svgs.length) return;

  if (reduce) {
    svgs.forEach(function (svg) {
      if (svg.pauseAnimations) svg.pauseAnimations();
    });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var svg = entry.target;
      if (entry.isIntersecting) {
        if (svg.unpauseAnimations) svg.unpauseAnimations();
      } else {
        if (svg.pauseAnimations) svg.pauseAnimations();
      }
    });
  }, { rootMargin: "100px" });

  svgs.forEach(function (svg) {
    if (svg.pauseAnimations) svg.pauseAnimations();
    io.observe(svg);
  });
})();
