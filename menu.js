/* Mobile menu: opens and closes the navigation panel. */
(function () {
  var header = document.querySelector(".nav"), btn = document.querySelector(".menu-toggle");
  if (!header || !btn) return;
  function setOpen(open) {
    header.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  btn.addEventListener("click", function () { setOpen(!header.classList.contains("open")); });
  header.querySelectorAll("nav a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", function (e) { if (!header.contains(e.target)) setOpen(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 920) setOpen(false); });
})();
