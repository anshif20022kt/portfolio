/* Custom cursor (teal dot + lerped ring) and magnetic pull on the 3 main .btn buttons for fine pointers. */
(function () {
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches || window.__LOW_PERF) return;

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
  var disabled = false;
  var rafId = null;

  var INTERACTIVE_SEL = "a, button, .btn, .project, .card, .contact-info-card, .contact-card, .nav nav a, input, textarea";
  var TEXT_INPUT_SEL = "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea";
  var MAGNETIC_SEL = ".btn";
  var activeMag = null;
  var activeMagRect = null;

  function setVisible(show) {
    visible = show;
    dot.classList.toggle("is-visible", show);
    ring.classList.toggle("is-visible", show);
  }

  function clearMagnetic() {
    if (activeMag) {
      activeMag.style.transform = "";
      activeMag = null;
      activeMagRect = null;
    }
  }

  function teardown() {
    if (disabled) return;
    disabled = true;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    clearMagnetic();
    document.documentElement.classList.remove("has-custom-cursor");
    dot.remove();
    ring.remove();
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
    if (activeMag !== magEl) {
      clearMagnetic();
      activeMag = magEl;
      activeMagRect = magEl ? magEl.getBoundingClientRect() : null;
    }
  }

  function tick() {
    if (!visible || disabled) {
      rafId = null;
      return;
    }
    var ease = reduceQuery.matches ? 1 : 0.15;
    rx += (mx - rx) * ease;
    ry += (my - ry) * ease;

    if (Math.abs(mx - rx) <= 0.15 && Math.abs(my - ry) <= 0.15) {
      rx = mx;
      ry = my;
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px, " + ry.toFixed(1) + "px, 0)";
      rafId = null;
      return;
    }

    ring.style.transform = "translate3d(" + rx.toFixed(1) + "px, " + ry.toFixed(1) + "px, 0)";
    rafId = window.requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (rafId === null && visible && !disabled) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener("pointermove", function (e) {
    if (disabled) return;
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      rx = mx;
      ry = my;
      setVisible(true);
    }
    dot.style.transform = "translate3d(" + mx + "px, " + my + "px, 0)";
    updateHoverState(e.target);

    if (activeMag && activeMagRect && !reduceQuery.matches) {
      var cx = activeMagRect.left + activeMagRect.width / 2;
      var cy = activeMagRect.top + activeMagRect.height / 2;
      var pullX = Math.max(-8, Math.min(8, (mx - cx) * 0.28));
      var pullY = Math.max(-8, Math.min(8, (my - cy) * 0.28));
      activeMag.style.transform = "translate3d(" + pullX.toFixed(2) + "px, " + pullY.toFixed(2) + "px, 0)";
    }

    ensureLoop();
  }, { passive: true });

  window.addEventListener("mousedown", function () {
    if (!disabled) ring.classList.add("is-down");
  }, { passive: true });

  window.addEventListener("mouseup", function () {
    if (!disabled) ring.classList.remove("is-down");
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    if (disabled) return;
    setVisible(false);
    clearMagnetic();
  });

  window.addEventListener("blur", function () {
    if (disabled) return;
    setVisible(false);
    ring.classList.remove("is-down");
    clearMagnetic();
  });

  window.addEventListener("perf:low", teardown);

  if (typeof reduceQuery.addEventListener === "function") {
    reduceQuery.addEventListener("change", function () {
      if (reduceQuery.matches) clearMagnetic();
    });
  }
})();
