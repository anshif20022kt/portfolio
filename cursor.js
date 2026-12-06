/* Custom cursor (teal dot + lerped indigo/teal ring) and magnetic buttons for fine pointer devices. */
(function () {
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches) return;

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  var dot = document.createElement("div");
  dot.className = "cur-dot";
  dot.setAttribute("aria-hidden", "true");

  var ring = document.createElement("div");
  ring.className = "cur-ring";
  ring.setAttribute("aria-hidden", "true");

  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.documentElement.classList.add("has-custom-cursor");

  var mx = -100;
  var my = -100;
  var rx = -100;
  var ry = -100;
  var visible = false;
  var rafId = null;

  var INTERACTIVE_SEL = "a, button, .btn, .project, .card, .contact-info-card, .contact-card, .nav nav a, input, textarea";
  var TEXT_INPUT_SEL = "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea";
  var MAGNETIC_SEL = ".btn, .nav .nav-cta, .social-icon-btn, .menu-toggle";
  var activeMag = null;

  function setVisible(show) {
    visible = show;
    dot.classList.toggle("is-visible", show);
    ring.classList.toggle("is-visible", show);
  }

  function clearMagnetic() {
    if (activeMag) {
      activeMag.style.translate = "0px 0px";
      activeMag = null;
    }
  }

  function updateHoverState(target) {
    if (!target || typeof target.closest !== "function") {
      ring.classList.remove("is-hover", "is-text");
      dot.classList.remove("is-hover", "is-text");
      clearMagnetic();
      return;
    }

    var textEl = target.closest(TEXT_INPUT_SEL);
    if (textEl) {
      ring.classList.add("is-text");
      ring.classList.remove("is-hover");
      dot.classList.add("is-text");
      dot.classList.remove("is-hover");
      clearMagnetic();
      return;
    }

    ring.classList.remove("is-text");
    dot.classList.remove("is-text");

    var hoverEl = target.closest(INTERACTIVE_SEL);
    ring.classList.toggle("is-hover", !!hoverEl);
    dot.classList.toggle("is-hover", !!hoverEl);

    var magEl = reduceQuery.matches ? null : target.closest(MAGNETIC_SEL);
    if (activeMag && activeMag !== magEl) clearMagnetic();
    activeMag = magEl;
  }

  function tick() {
    if (!visible) {
      rafId = null;
      return;
    }
    var ease = reduceQuery.matches ? 1 : 0.15;
    rx += (mx - rx) * ease;
    ry += (my - ry) * ease;
    ring.style.transform = "translate3d(" + rx.toFixed(2) + "px, " + ry.toFixed(2) + "px, 0)";
    if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rx = mx;
      ry = my;
      ring.style.transform = "translate3d(" + rx.toFixed(2) + "px, " + ry.toFixed(2) + "px, 0)";
      rafId = null;
    }
  }

  function ensureLoop() {
    if (rafId === null && visible) rafId = window.requestAnimationFrame(tick);
  }

  window.addEventListener("mousemove", function (e) {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      rx = mx;
      ry = my;
      setVisible(true);
    }
    dot.style.transform = "translate3d(" + mx + "px, " + my + "px, 0)";
    updateHoverState(e.target);

    if (activeMag && !reduceQuery.matches) {
      var rect = activeMag.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var pullX = Math.max(-8, Math.min(8, (mx - cx) * 0.28));
      var pullY = Math.max(-8, Math.min(8, (my - cy) * 0.28));
      activeMag.style.translate = pullX.toFixed(2) + "px " + pullY.toFixed(2) + "px";
    }

    ensureLoop();
  }, { passive: true });

  window.addEventListener("mousedown", function () {
    ring.classList.add("is-down");
  });

  window.addEventListener("mouseup", function () {
    ring.classList.remove("is-down");
  });

  document.addEventListener("mouseleave", function () {
    setVisible(false);
    clearMagnetic();
  });

  window.addEventListener("blur", function () {
    setVisible(false);
    ring.classList.remove("is-down");
    clearMagnetic();
  });

  if (typeof reduceQuery.addEventListener === "function") {
    reduceQuery.addEventListener("change", function () {
      if (reduceQuery.matches) clearMagnetic();
    });
  }
})();
