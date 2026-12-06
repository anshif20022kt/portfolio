/* Lively near-black ambient canvas: drifting gradient blobs, wobbly particles, cursor attraction, shooting stars, and scroll parallax. */
(function () {
  var canvas = document.getElementById("bg-fx");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var PALETTE = [
    [237, 241, 250], /* soft white */
    [111, 140, 255], /* indigo */
    [79, 209, 197]   /* teal */
  ];

  var BLOBS = [
    { col: [95, 125, 255], alpha: 0.09, ax: 0.22, ay: 0.25, rx: 0.24, ry: 0.18, sx: 0.00014, sy: 0.00011, p: 0.2, size: 0.48 },
    { col: [79, 209, 197], alpha: 0.075, ax: 0.76, ay: 0.42, rx: 0.22, ry: 0.22, sx: 0.00011, sy: 0.00015, p: 2.1, size: 0.44 },
    { col: [255, 107, 44], alpha: 0.06, ax: 0.52, ay: 0.78, rx: 0.26, ry: 0.16, sx: 0.00013, sy: 0.00009, p: 4.3, size: 0.42 }
  ];

  var width = 0;
  var height = 0;
  var dpr = 1;
  var particles = [];
  var rafId = null;
  var scrollY = window.scrollY || 0;
  var mouse = { x: -9999, y: -9999, active: false };
  var star = null;
  var nextStarAt = performance.now() + 3500;

  function targetCount(w) {
    return w < 768 ? 50 : 110;
  }

  function makeParticle(w, h) {
    var col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: 1.0 + Math.random() * 1.5,
      depth: 0.35 + Math.random() * 0.65,
      col: col,
      alpha: 0.24 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      freq: 0.0011 + Math.random() * 0.0014,
      wobble: 0.16 + Math.random() * 0.26
    };
  }

  function resize() {
    var prevW = width || window.innerWidth;
    var prevH = height || window.innerHeight;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var needed = targetCount(width);
    if (!particles.length) {
      for (var i = 0; i < needed; i++) particles.push(makeParticle(width, height));
    } else {
      var sx = width / prevW;
      var sy = height / prevH;
      for (var j = 0; j < particles.length; j++) {
        particles[j].x *= sx;
        particles[j].y *= sy;
      }
      while (particles.length < needed) particles.push(makeParticle(width, height));
      if (particles.length > needed) particles.length = needed;
    }
  }

  function spawnStar(now) {
    var fromLeft = Math.random() > 0.35;
    var startX = fromLeft ? Math.random() * width * 0.55 : width * (0.45 + Math.random() * 0.55);
    var startY = Math.random() * height * 0.38;
    var angle = fromLeft ? (0.32 + Math.random() * 0.32) : (Math.PI - 0.32 - Math.random() * 0.32);
    var speed = 13 + Math.random() * 6;
    star = {
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 45,
      born: now,
      life: 520 + Math.random() * 180
    };
    nextStarAt = now + 6000 + Math.random() * 3000;
  }

  function drawBlobs(now) {
    var base = Math.max(width, height);
    var t = reduceQuery.matches ? 0 : now;
    for (var i = 0; i < BLOBS.length; i++) {
      var b = BLOBS[i];
      var cx = (b.ax + Math.sin(t * b.sx + b.p) * b.rx) * width;
      var cy = (b.ay + Math.cos(t * b.sy + b.p) * b.ry) * height - ((scrollY * 0.03) % (height * 0.25));
      var r = base * b.size;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + "," + b.alpha + ")");
      g.addColorStop(0.55, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + "," + (b.alpha * 0.35).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawStar(now) {
    if (!star) return;
    var age = now - star.born;
    if (age >= star.life) {
      star = null;
      return;
    }
    var progress = age / star.life;
    var alpha = Math.sin(progress * Math.PI) * 0.85;
    var mag = Math.hypot(star.vx, star.vy) || 1;
    var tx = star.x - (star.vx / mag) * star.len;
    var ty = star.y - (star.vy / mag) * star.len;
    var grad = ctx.createLinearGradient(tx, ty, star.x, star.y);
    grad.addColorStop(0, "rgba(79, 209, 197, 0)");
    grad.addColorStop(0.65, "rgba(147, 169, 255, " + (alpha * 0.45).toFixed(3) + ")");
    grad.addColorStop(1, "rgba(255, 255, 255, " + alpha.toFixed(3) + ")");

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(star.x, star.y);
    ctx.stroke();

    star.x += star.vx;
    star.y += star.vy;
  }

  function drawFrame(now) {
    ctx.clearRect(0, 0, width, height);
    drawBlobs(now);

    var n = particles.length;
    var maxDist = 140;
    var maxDistSq = maxDist * maxDist;
    var pyList = new Array(n);

    for (var i = 0; i < n; i++) {
      var p = particles[i];
      var py = (p.y - scrollY * 0.12 * p.depth) % height;
      if (py < 0) py += height;
      pyList[i] = py;
    }

    ctx.lineWidth = 0.8;
    for (var a = 0; a < n; a++) {
      var pa = particles[a];
      var ya = pyList[a];
      for (var b = a + 1; b < n; b++) {
        var pb = particles[b];
        var dx = pa.x - pb.x;
        var dy = ya - pyList[b];
        var d2 = dx * dx + dy * dy;
        if (d2 < maxDistSq) {
          var strength = 1 - Math.sqrt(d2) / maxDist;
          var lineAlpha = strength * 0.22;
          ctx.strokeStyle = "rgba(138, 165, 245, " + lineAlpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(pa.x, ya);
          ctx.lineTo(pb.x, pyList[b]);
          ctx.stroke();
        }
      }

      if (mouse.active) {
        var mdx = mouse.x - pa.x;
        var mdy = mouse.y - ya;
        var md2 = mdx * mdx + mdy * mdy;
        if (md2 < maxDistSq) {
          var mStrength = 1 - Math.sqrt(md2) / maxDist;
          ctx.strokeStyle = "rgba(79, 209, 197, " + (mStrength * 0.36).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(pa.x, ya);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    for (var k = 0; k < n; k++) {
      var pt = particles[k];
      var c = pt.col;
      ctx.fillStyle = "rgba(" + c[0] + ", " + c[1] + ", " + c[2] + ", " + pt.alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(pt.x, pyList[k], pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceQuery.matches) drawStar(now);
  }

  function step(now) {
    if (document.hidden || reduceQuery.matches) {
      rafId = null;
      return;
    }

    if (!star && now >= nextStarAt) spawnStar(now);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var wobbleX = Math.sin(now * p.freq + p.phase) * p.wobble;
      var wobbleY = Math.cos(now * p.freq * 0.85 + p.phase) * (p.wobble * 0.65);

      p.x += p.vx + wobbleX;
      p.y += p.vy + wobbleY;

      if (mouse.active) {
        var py = (p.y - scrollY * 0.12 * p.depth) % height;
        if (py < 0) py += height;
        var dx = mouse.x - p.x;
        var dy = mouse.y - py;
        var dist = Math.hypot(dx, dy);
        if (dist > 4 && dist < 140) {
          var pull = (1 - dist / 140) * 0.018;
          p.x += dx * pull;
          p.y += dy * pull;
        }
      }

      if (p.x < 0) p.x += width;
      else if (p.x > width) p.x -= width;
      if (p.y < 0) p.y += height;
      else if (p.y > height) p.y -= height;
    }

    drawFrame(now);
    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    if (rafId !== null || document.hidden || reduceQuery.matches) return;
    rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    mouse.active = false;
  });

  window.addEventListener("blur", function () {
    mouse.active = false;
  });

  window.addEventListener("scroll", function () {
    scrollY = window.scrollY || 0;
    if (reduceQuery.matches) drawFrame(0);
  }, { passive: true });

  window.addEventListener("resize", function () {
    resize();
    drawFrame(performance.now());
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else {
      nextStarAt = performance.now() + 4500;
      start();
    }
  });

  if (typeof reduceQuery.addEventListener === "function") {
    reduceQuery.addEventListener("change", function () {
      if (reduceQuery.matches) {
        stop();
        star = null;
        drawFrame(0);
      } else {
        nextStarAt = performance.now() + 4000;
        start();
      }
    });
  }

  resize();
  drawFrame(performance.now());
  start();
})();
