/* High-performance ambient canvas: offscreen-cached gradient blobs, spatial-grid particles, 40fps cap, and weak-device auto-degrade. */
(function () {
  var canvas = document.getElementById("bg-fx");
  if (!canvas) return;
  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  var coarseQuery = window.matchMedia("(pointer: coarse)");

  var isTouch = coarseQuery.matches || !fineQuery.matches;
  var weakCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
  var weakMem = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4;
  var lowMode = isTouch || weakCpu || weakMem;

  window.__LOW_PERF = lowMode;
  if (lowMode) document.documentElement.classList.add("low-perf");

  var PALETTE = [
    [237, 241, 250],
    [111, 140, 255],
    [79, 209, 197]
  ];

  var BLOB_DEFS = [
    { col: [95, 125, 255], alpha: 0.09, ax: 0.22, ay: 0.25, rx: 0.20, ry: 0.15, sx: 0.00014, sy: 0.00011, p: 0.2, size: 0.46 },
    { col: [79, 209, 197], alpha: 0.075, ax: 0.76, ay: 0.42, rx: 0.18, ry: 0.18, sx: 0.00011, sy: 0.00015, p: 2.1, size: 0.42 },
    { col: [255, 107, 44], alpha: 0.06, ax: 0.52, ay: 0.78, rx: 0.22, ry: 0.14, sx: 0.00013, sy: 0.00009, p: 4.3, size: 0.40 }
  ];

  /* Pre-render each radial gradient blob once onto its own small offscreen canvas */
  var blobSprites = BLOB_DEFS.map(function (b) {
    var sz = 256;
    var half = sz / 2;
    var off = document.createElement("canvas");
    off.width = sz;
    off.height = sz;
    var octx = off.getContext("2d");
    var g = octx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + "," + b.alpha + ")");
    g.addColorStop(0.55, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + "," + (b.alpha * 0.35).toFixed(3) + ")");
    g.addColorStop(1, "rgba(" + b.col[0] + "," + b.col[1] + "," + b.col[2] + ",0)");
    octx.fillStyle = g;
    octx.fillRect(0, 0, sz, sz);
    return off;
  });

  var width = 0;
  var height = 0;
  var particles = [];
  var pyList = [];
  var rafId = null;
  var scrollY = window.scrollY || 0;
  var inView = true;
  var mouse = { x: -9999, y: -9999, active: false };
  var star = null;
  var nextStarAt = performance.now() + 4500;

  /* 40fps draw cap (~25ms per drawn frame) */
  var FRAME_INTERVAL = 1000 / 40;
  var lastDraw = 0;

  /* 2-second startup FPS monitor */
  var probeDone = lowMode || reduceQuery.matches;
  var probeStart = 0;
  var probeFrames = 0;

  /* Reusable spatial grid buckets */
  var CELL_SIZE = 140;
  var gridCols = 1;
  var gridRows = 1;
  var gridBuckets = [];

  /* Reusable edge lists for 3 opacity buckets */
  var bucket0 = [];
  var bucket1 = [];
  var bucket2 = [];
  var mouseEdges = [];

  function targetCount(w) {
    if (lowMode) return 20;
    return w < 768 ? 26 : 55;
  }

  function makeParticle(w, h) {
    var col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: 1.0 + Math.random() * 1.4,
      depth: 0.35 + Math.random() * 0.65,
      colStr: "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (0.25 + Math.random() * 0.33).toFixed(2) + ")",
      phase: Math.random() * Math.PI * 2,
      freq: 0.0011 + Math.random() * 0.0014,
      wobble: 0.16 + Math.random() * 0.24
    };
  }

  function ensureGrid() {
    gridCols = Math.max(1, Math.ceil(width / CELL_SIZE));
    gridRows = Math.max(1, Math.ceil(height / CELL_SIZE));
    var total = gridCols * gridRows;
    while (gridBuckets.length < total) gridBuckets.push([]);
    if (gridBuckets.length > total) gridBuckets.length = total;
  }

  function resize() {
    var prevW = width || window.innerWidth;
    var prevH = height || window.innerHeight;
    width = window.innerWidth;
    height = window.innerHeight;

    /* DPR capped at 1 */
    canvas.width = width;
    canvas.height = height;
    ensureGrid();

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
    pyList.length = particles.length;
  }

  function enterLowMode() {
    if (lowMode) return;
    lowMode = true;
    window.__LOW_PERF = true;
    document.documentElement.classList.add("low-perf");
    star = null;
    if (particles.length > 20) {
      particles.length = 20;
      pyList.length = 20;
    }
    window.dispatchEvent(new CustomEvent("perf:low"));
  }

  function spawnStar(now) {
    var fromLeft = Math.random() > 0.35;
    var startX = fromLeft ? Math.random() * width * 0.55 : width * (0.45 + Math.random() * 0.55);
    var startY = Math.random() * height * 0.38;
    var angle = fromLeft ? (0.32 + Math.random() * 0.32) : (Math.PI - 0.32 - Math.random() * 0.32);
    var speed = 15 + Math.random() * 6;
    star = {
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 45,
      born: now,
      life: 480 + Math.random() * 160
    };
    nextStarAt = now + 6000 + Math.random() * 3000;
  }

  function drawBlobs(now) {
    if (lowMode) return;
    var base = Math.max(width, height);
    var t = reduceQuery.matches ? 0 : now;
    var scrollOffset = (scrollY * 0.03) % (height * 0.25);
    for (var i = 0; i < BLOB_DEFS.length; i++) {
      var b = BLOB_DEFS[i];
      var cx = (b.ax + Math.sin(t * b.sx + b.p) * b.rx) * width;
      var cy = (b.ay + Math.cos(t * b.sy + b.p) * b.ry) * height - scrollOffset;
      var r = base * b.size;
      ctx.drawImage(blobSprites[i], cx - r, cy - r, r * 2, r * 2);
    }
  }

  function drawStar(now) {
    if (!star || lowMode) return;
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

    ctx.strokeStyle = "rgba(215, 232, 255, " + alpha.toFixed(3) + ")";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(star.x, star.y);
    ctx.stroke();

    star.x += star.vx;
    star.y += star.vy;
  }

  function strokeBucket(arr, strokeStyle) {
    if (!arr.length) return;
    ctx.strokeStyle = strokeStyle;
    ctx.beginPath();
    for (var i = 0; i < arr.length; i += 4) {
      ctx.moveTo(arr[i], arr[i + 1]);
      ctx.lineTo(arr[i + 2], arr[i + 3]);
    }
    ctx.stroke();
  }

  function drawFrame(now) {
    ctx.clearRect(0, 0, width, height);
    drawBlobs(now);

    var n = particles.length;
    var maxDist = CELL_SIZE;
    var maxDistSq = maxDist * maxDist;

    for (var c = 0; c < gridBuckets.length; c++) gridBuckets[c].length = 0;

    for (var i = 0; i < n; i++) {
      var p = particles[i];
      var py = (p.y - scrollY * 0.12 * p.depth) % height;
      if (py < 0) py += height;
      pyList[i] = py;

      var gx = Math.min(gridCols - 1, Math.max(0, Math.floor(p.x / CELL_SIZE)));
      var gy = Math.min(gridRows - 1, Math.max(0, Math.floor(py / CELL_SIZE)));
      gridBuckets[gy * gridCols + gx].push(i);
    }

    bucket0.length = 0;
    bucket1.length = 0;
    bucket2.length = 0;
    mouseEdges.length = 0;

    for (var a = 0; a < n; a++) {
      var pa = particles[a];
      var ya = pyList[a];
      var cgx = Math.min(gridCols - 1, Math.max(0, Math.floor(pa.x / CELL_SIZE)));
      var cgy = Math.min(gridRows - 1, Math.max(0, Math.floor(ya / CELL_SIZE)));

      for (var oy = -1; oy <= 1; oy++) {
        var ny = cgy + oy;
        if (ny < 0 || ny >= gridRows) continue;
        for (var ox = -1; ox <= 1; ox++) {
          var nx = cgx + ox;
          if (nx < 0 || nx >= gridCols) continue;
          var cell = gridBuckets[ny * gridCols + nx];
          for (var m = 0; m < cell.length; m++) {
            var b = cell[m];
            if (b <= a) continue;
            var pb = particles[b];
            var dx = pa.x - pb.x;
            var dy = ya - pyList[b];
            var d2 = dx * dx + dy * dy;
            if (d2 < maxDistSq) {
              var ratio = 1 - d2 / maxDistSq;
              if (ratio > 0.66) bucket2.push(pa.x, ya, pb.x, pyList[b]);
              else if (ratio > 0.33) bucket1.push(pa.x, ya, pb.x, pyList[b]);
              else bucket0.push(pa.x, ya, pb.x, pyList[b]);
            }
          }
        }
      }

      if (mouse.active && !lowMode) {
        var mdx = mouse.x - pa.x;
        var mdy = mouse.y - ya;
        var md2 = mdx * mdx + mdy * mdy;
        if (md2 < maxDistSq) mouseEdges.push(pa.x, ya, mouse.x, mouse.y);
      }
    }

    ctx.lineWidth = 0.8;
    strokeBucket(bucket0, "rgba(138, 165, 245, 0.07)");
    strokeBucket(bucket1, "rgba(138, 165, 245, 0.14)");
    strokeBucket(bucket2, "rgba(138, 165, 245, 0.22)");
    strokeBucket(mouseEdges, "rgba(79, 209, 197, 0.24)");

    for (var k = 0; k < n; k++) {
      var pt = particles[k];
      ctx.fillStyle = pt.colStr;
      ctx.beginPath();
      ctx.arc(pt.x, pyList[k], pt.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceQuery.matches) drawStar(now);
  }

  function step(now) {
    if (document.hidden || !inView || reduceQuery.matches) {
      rafId = null;
      return;
    }

    if (!probeDone && document.readyState === "complete") {
      if (!probeStart) {
        probeStart = now;
        probeFrames = 0;
      } else {
        probeFrames++;
        var elapsed = now - probeStart;
        if (elapsed >= 2000) {
          probeDone = true;
          var avgFps = (probeFrames * 1000) / elapsed;
          if (avgFps < 45) enterLowMode();
        }
      }
    }

    if (now - lastDraw >= FRAME_INTERVAL) {
      lastDraw = now;

      if (!lowMode && !star && now >= nextStarAt) spawnStar(now);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var wobbleX = Math.sin(now * p.freq + p.phase) * p.wobble;
        var wobbleY = Math.cos(now * p.freq * 0.85 + p.phase) * (p.wobble * 0.65);

        p.x += p.vx + wobbleX;
        p.y += p.vy + wobbleY;

        if (mouse.active && !lowMode) {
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
    }

    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    if (rafId !== null || document.hidden || !inView || reduceQuery.matches) return;
    rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if (!lowMode) {
    window.addEventListener("pointermove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    document.addEventListener("mouseleave", function () { mouse.active = false; });
    window.addEventListener("blur", function () { mouse.active = false; });
  }

  window.addEventListener("scroll", function () {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  window.addEventListener("resize", function () {
    resize();
    drawFrame(performance.now());
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      probeStart = 0;
      probeFrames = 0;
      nextStarAt = performance.now() + 4500;
      start();
    }
  });

  if ("IntersectionObserver" in window) {
    var canvasIo = new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) start();
      else stop();
    });
    canvasIo.observe(canvas);
  }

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
