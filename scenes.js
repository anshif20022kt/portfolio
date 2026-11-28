/* Animated scenes for each project card. Key = project id in projects.js */
(function () {
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function svg(inner) {
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' + inner + "</svg>";
  }
  function bg(id, top, bottom) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + top +
      '"/><stop offset="1" stop-color="' + bottom + '"/></linearGradient></defs><rect width="400" height="220" fill="url(#' + id + ')"/>';
  }
  function text(x, y, t, fill, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" fill="' + (fill || "#9fb0cf") + '" font-size="' + (size || 11) +
      '" font-family="IBM Plex Sans, Arial, sans-serif"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + t + "</text>";
  }
  function anim(attr, values, dur, extra) {
    return '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + '" repeatCount="indefinite"' + (extra ? " " + extra : "") + "/>";
  }

  /* GulfPharmaOS: night logistics. A truck drives the route under a skyline while a plane crosses and the delay model updates. */
  function gulf() {
    var r = rnd(3), s = bg("gpBg", "#050a1c", "#14274d"), i, x, w, h;
    var routeD = "M-10 186 C 90 156, 150 200, 215 176 S 340 156, 410 182";
    for (i = 0; i < 26; i++) {
      s += '<circle cx="' + (r() * 400).toFixed(0) + '" cy="' + (r() * 95).toFixed(0) + '" r="' + (0.7 + r() * 0.9).toFixed(1) + '" fill="#fff">' +
        anim("opacity", ".2;1;.2", (2 + r() * 3).toFixed(1) + "s", 'begin="-' + (r() * 3).toFixed(1) + 's"') + "</circle>";
    }
    s += '<circle cx="336" cy="42" r="30" fill="#9fb8ff" opacity=".12"/><circle cx="336" cy="42" r="14" fill="#e8f0ff" opacity=".9"/>';
    s += '<path d="M-20 70 C 110 20, 290 20, 420 76" fill="none" stroke="#9fb8ff" stroke-opacity=".25" stroke-dasharray="3 6"/>';
    x = 0;
    while (x < 400) {
      w = 14 + r() * 20; h = 28 + r() * 50;
      s += '<rect x="' + x.toFixed(0) + '" y="' + (172 - h).toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + (h + 10).toFixed(0) + '" fill="#0a1530"/>';
      for (i = 0; i < 3; i++) {
        if (r() < 0.6) {
          s += '<rect x="' + (x + 3 + r() * (w - 8)).toFixed(0) + '" y="' + (172 - h + 6 + r() * (h - 14)).toFixed(0) + '" width="2" height="3" fill="#ffd98a">' +
            anim("opacity", ".15;.9;.15", (2 + r() * 4).toFixed(1) + "s", 'begin="-' + (r() * 4).toFixed(1) + 's"') + "</rect>";
        }
      }
      x += w + 2;
    }
    s += '<polygon points="196,172 205,58 214,172" fill="#0c1a3b"/><circle cx="205" cy="58" r="2.2" fill="#ff5d5d">' + anim("opacity", "1;.1;1", "1.6s") + "</circle>";
    s += '<rect x="0" y="172" width="400" height="48" fill="#070d1f"/>';
    s += '<path d="' + routeD + '" fill="none" stroke="#1c2b52" stroke-width="18"/>';
    s += '<path d="' + routeD + '" fill="none" stroke="#7fe3d8" stroke-opacity=".8" stroke-width="2" stroke-dasharray="10 9">' + anim("stroke-dashoffset", "0;-38", "1.2s") + "</path>";
    [[40, 160, "#4fd1c5"], [362, 160, "#ffffff"]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + p[2] + '"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="none" stroke="' + p[2] + '">' + anim("r", "5;24", "2.2s") + anim("opacity", ".8;0", "2.2s") + "</circle>";
    });
    s += '<g><path d="M9 0 L-7 -5 L-3 0 L-7 5Z" fill="#fff"/><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="M-20 70 C 110 20, 290 20, 420 76"/></g>';
    s += '<g><polygon points="14,-3 70,-16 70,10 14,3" fill="#ffe9a8" opacity=".18"/><rect x="-16" y="-9" width="20" height="13" rx="2" fill="#ff6b2c"/>' +
      '<path d="M-6 -6v6M-9 -3h6" stroke="#fff" stroke-width="1.6"/><path d="M4 -5h8l4 5v4H4z" fill="#ffd2bd"/>' +
      '<circle cx="-9" cy="6" r="3.2" fill="#fff"/><circle cx="10" cy="6" r="3.2" fill="#fff"/>' +
      '<animateMotion dur="8s" repeatCount="indefinite" rotate="auto" path="' + routeD + '"/></g>';
    s += '<g>' + anim("opacity", "1;1;0;0;1", "8s", 'keyTimes="0;.4;.5;.9;1"') +
      '<rect x="16" y="14" width="176" height="28" rx="14" fill="#0b1b3a" stroke="#4fd1c5" stroke-opacity=".6"/><circle cx="34" cy="28" r="5" fill="#4fd1c5"/>' +
      text(46, 32, "Delay model: on time", "#fff", 12) + "</g>";
    s += '<g>' + anim("opacity", "0;0;1;1;0", "8s", 'keyTimes="0;.4;.5;.9;1"') +
      '<rect x="16" y="14" width="212" height="28" rx="14" fill="#0b1b3a" stroke="#ff6b2c"/><circle cx="34" cy="28" r="5" fill="#ff6b2c"/>' +
      text(46, 32, "Delay model: delay predicted", "#fff", 12) + "</g>";
    return svg(s);
  }

  /* NexusAI UAE: Odoo data packets flow into a live Streamlit dashboard. */
  function nexus() {
    var s = bg("nxBg", "#050a1c", "#101c3a"), i, path = "M84 106 C 120 106, 130 92, 166 92";
    s += '<ellipse cx="56" cy="84" rx="26" ry="9" fill="#2a4a8f"/><rect x="30" y="84" width="52" height="44" fill="#1d3a7a"/><ellipse cx="56" cy="128" rx="26" ry="9" fill="#1d3a7a"/>' +
      '<ellipse cx="56" cy="84" rx="26" ry="9" fill="#3f66c4"/><ellipse cx="56" cy="102" rx="26" ry="9" fill="none" stroke="#3f66c4"/><ellipse cx="56" cy="116" rx="26" ry="9" fill="none" stroke="#3f66c4"/>';
    s += text(56, 156, "Odoo", "#fff", 13, "middle") + text(56, 171, "business data", "#9fb0cf", 10, "middle");
    s += '<path d="' + path + '" fill="none" stroke="#4fd1c5" stroke-opacity=".6" stroke-dasharray="4 5">' + anim("stroke-dashoffset", "0;-18", "0.8s") + "</path>";
    for (i = 0; i < 4; i++) {
      s += '<circle r="3.5" fill="#ff6b2c"><animateMotion dur="2.4s" begin="' + (i * 0.6) + 's" repeatCount="indefinite" path="' + path + '"/>' +
        anim("opacity", "0;1;1;0", "2.4s", 'keyTimes="0;.1;.85;1" begin="' + (i * 0.6) + 's"') + "</circle>";
    }
    s += '<rect x="170" y="22" width="214" height="176" rx="12" fill="#0d1730" stroke="#26385f"/>';
    s += '<circle cx="184" cy="36" r="2.5" fill="#ff5d5d"/><circle cx="194" cy="36" r="2.5" fill="#ffbd2e"/><circle cx="204" cy="36" r="2.5" fill="#27c93f"/>' + text(216, 40, "Streamlit dashboard", "#9fb0cf", 10);
    [182, 248, 314].forEach(function (x, k) {
      s += '<rect x="' + x + '" y="50" width="60" height="32" rx="7" fill="#14224a"/><rect x="' + (x + 8) + '" y="57" width="26" height="4" rx="2" fill="#8ea6d6"/>' +
        '<rect x="' + (x + 8) + '" y="66" width="30" height="9" rx="3" fill="#fff">' + anim("width", "30;42;30", (2.4 + k * 0.5) + "s") + "</rect>";
    });
    [40, 64, 50, 80, 58].forEach(function (hh, k) {
      s += '<g transform="translate(' + (190 + k * 22) + ' 186)"><rect x="0" y="-' + hh + '" width="14" height="' + hh + '" rx="3" fill="' + (k === 3 ? "#ff6b2c" : "#6f8cff") + '">' +
        '<animateTransform attributeName="transform" type="scale" values="1 .25;1 1;1 .25" dur="3.6s" begin="-' + (k * 0.6) + 's" repeatCount="indefinite"/></rect></g>';
    });
    s += '<path d="M304 176 L322 150 L340 160 L358 124 L374 112" pathLength="100" fill="none" stroke="#4fd1c5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100">' +
      anim("stroke-dashoffset", "100;0;0", "3.6s", 'keyTimes="0;.6;1"') + "</path>";
    [[304, 176], [322, 150], [340, 160], [358, 124], [374, 112]].forEach(function (p, k) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#0d1730" stroke="#4fd1c5" stroke-width="2">' + anim("opacity", "0;0;1;1", "3.6s", 'keyTimes="0;' + (0.1 + k * 0.12).toFixed(2) + ";" + (0.14 + k * 0.12).toFixed(2) + ';1"') + "</circle>";
    });
    return svg(s);
  }

  /* SAASP: the interactive influence network (drawn by script.js) */
  function saasp() {
    return '<canvas id="graph" aria-label="Interactive influence network. Larger nodes have more connections." role="img"></canvas>';
  }

  /* ECG: a scrolling monitor trace feeds a classifier that picks one of 5 activity classes. */
  function ecg() {
    var s = bg("ecBg", "#03101a", "#07192a"), i, beat = " h8 q4,-12 8,0 h8 l3,8 l5,-62 l5,78 l3,-24 h12 q8,-20 16,0 h12", d = "M0 84", dd;
    for (i = 1; i < 20; i++) s += '<line x1="' + i * 20 + '" y1="0" x2="' + i * 20 + '" y2="150" stroke="#fff" stroke-opacity=".06"/>';
    for (i = 1; i < 8; i++) s += '<line x1="0" y1="' + i * 20 + '" x2="400" y2="' + i * 20 + '" stroke="#fff" stroke-opacity=".06"/>';
    for (i = 0; i < 10; i++) d += beat;
    s += '<g><path d="' + d + '" fill="none" stroke="#4fd1c5" stroke-opacity=".22" stroke-width="8" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#4fd1c5" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur="4s" repeatCount="indefinite"/></g>';
    s += '<rect x="16" y="14" width="112" height="26" rx="13" fill="#04101c" stroke="#4fd1c5" stroke-opacity=".5"/><circle cx="32" cy="27" r="4.5" fill="#ff6b2c">' + anim("opacity", "1;.2;1", "1s") + "</circle>" + text(43, 31, "ECG signal", "#fff", 12);
    s += '<g transform="translate(372 26)"><path d="M0 -3 C -6 -10, -14 -2, 0 9 C 14 -2, 6 -10, 0 -3Z" fill="#ff5d5d">' +
      '<animateTransform attributeName="transform" type="scale" values="1;1.3;1" dur="0.8s" repeatCount="indefinite"/></path></g>';
    s += '<rect x="0" y="152" width="400" height="68" fill="#050d18"/>' + text(16, 190, "5 activity", "#fff", 12) + text(16, 205, "classes", "#9fb0cf", 11);
    for (i = 0; i < 5; i++) {
      var c = i * 0.2 + 0.1, kt = "0;" + Math.max(0, c - 0.1).toFixed(2) + ";" + c.toFixed(2) + ";" + (c + 0.1).toFixed(2) + ";1";
      s += '<g transform="translate(' + (150 + i * 46) + ' 208)"><rect x="0" y="-44" width="22" height="44" rx="4" fill="#3a4a6d">' +
        anim("fill", "#3a4a6d;#3a4a6d;#4fd1c5;#3a4a6d;#3a4a6d", "10s", 'keyTimes="' + kt + '"') +
        '<animateTransform attributeName="transform" type="scale" values="1 .3;1 .3;1 1;1 .3;1 .3" keyTimes="' + kt + '" dur="10s" repeatCount="indefinite"/></rect></g>';
    }
    return svg(s);
  }

  /* Sentiment diffusion: a negative and a positive source compete; nodes switch to whichever wave reaches them first. */
  function sentiment() {
    var r = rnd(5), pts = [], s = bg("sdBg", "#060a18", "#0e1730"), i, j, a, b, speed = 60, cycle = 8;
    var red = [66, 104], teal = [334, 104];
    for (i = 0; i < 26; i++) pts.push([24 + r() * 352, 22 + r() * 160]);
    for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) {
      if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 78)
        s += '<line x1="' + pts[i][0].toFixed(1) + '" y1="' + pts[i][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#9fb0cf" stroke-opacity=".2"/>';
    }
    [[red, "#ff5d5d"], [teal, "#4fd1c5"]].forEach(function (src) {
      [0, 0.9].forEach(function (delay) {
        s += '<circle cx="' + src[0][0] + '" cy="' + src[0][1] + '" r="0" fill="none" stroke="' + src[1] + '" stroke-width="1.5">' +
          anim("r", "0;300;300", cycle + "s", 'keyTimes="0;.625;1" begin="' + delay + 's"') +
          anim("stroke-opacity", ".7;0;0", cycle + "s", 'keyTimes="0;.625;1" begin="' + delay + 's"') + "</circle>";
      });
    });
    pts.forEach(function (p) {
      a = Math.hypot(p[0] - red[0], p[1] - red[1]); b = Math.hypot(p[0] - teal[0], p[1] - teal[1]);
      var col = a < b ? "#ff5d5d" : "#4fd1c5", t = Math.min(0.9, Math.min(a, b) / speed / cycle);
      s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6" fill="#5a6785">' +
        anim("fill", "#5a6785;" + col + ";#5a6785", cycle + "s", 'calcMode="discrete" keyTimes="0;' + t.toFixed(3) + ';.93"') + "</circle>";
    });
    s += '<circle cx="66" cy="104" r="11" fill="#ff5d5d"/><circle cx="334" cy="104" r="11" fill="#4fd1c5"/>';
    s += '<circle cx="24" cy="204" r="5" fill="#ff5d5d"/>' + text(34, 208, "negative source", "#9fb0cf", 11);
    s += '<circle cx="190" cy="204" r="5" fill="#4fd1c5"/>' + text(200, 208, "positive source", "#9fb0cf", 11);
    return svg(s);
  }

  /* Noise reduction: a sweep turns the noisy signal into the recovered curve. */
  function noise() {
    var r = rnd(11), clean = [], n1 = [], n2 = [], n3 = [], x, y, i, s = bg("nrBg", "#050912", "#0c1428");
    for (x = 0; x <= 400; x += 4) {
      y = 110 + 38 * Math.sin(x / 26) + 16 * Math.sin(x / 9.5);
      clean.push(x + "," + y.toFixed(1));
      n1.push(x + "," + (y + (r() - 0.5) * 40).toFixed(1));
      n2.push(x + "," + (y + (r() - 0.5) * 40).toFixed(1));
      n3.push(x + "," + (y + (r() - 0.5) * 40).toFixed(1));
    }
    for (i = 1; i < 8; i++) s += '<line x1="0" y1="' + i * 27 + '" x2="400" y2="' + i * 27 + '" stroke="#fff" stroke-opacity=".05"/>';
    var kt = 'keyTimes="0;.6;.9;1"';
    s += '<defs><clipPath id="nrL"><rect x="0" y="0" width="0" height="220">' + anim("width", "0;400;400;0", "6s", kt) + "</rect></clipPath>" +
      '<clipPath id="nrR"><rect x="0" y="0" width="400" height="220">' + anim("x", "0;400;400;0", "6s", kt) + "</rect></clipPath></defs>";
    s += '<g clip-path="url(#nrR)"><polyline fill="none" stroke="#ff6b2c" stroke-opacity=".8" stroke-width="1.6" points="' + n1.join(" ") + '">' +
      anim("points", n1.join(" ") + ";" + n2.join(" ") + ";" + n3.join(" ") + ";" + n1.join(" "), "1.2s") + "</polyline></g>";
    s += '<g clip-path="url(#nrL)"><polyline fill="none" stroke="#4fd1c5" stroke-opacity=".25" stroke-width="9" stroke-linejoin="round" points="' + clean.join(" ") + '"/>' +
      '<polyline fill="none" stroke="#4fd1c5" stroke-width="3" stroke-linejoin="round" points="' + clean.join(" ") + '"/></g>';
    s += '<line x1="0" y1="0" x2="0" y2="220" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"><animateTransform attributeName="transform" type="translate" values="0 0;400 0;400 0;0 0" ' + kt + ' dur="6s" repeatCount="indefinite"/></line>';
    s += '<rect x="16" y="14" width="10" height="10" rx="2" fill="#4fd1c5"/>' + text(32, 23, "recovered", "#9fb0cf", 11);
    s += '<rect x="96" y="14" width="10" height="10" rx="2" fill="#ff6b2c"/>' + text(112, 23, "noisy", "#9fb0cf", 11);
    return svg(s);
  }

  window.VISUALS = { gulfpharmaos: gulf(), nexusai: nexus(), saasp: saasp(), sentiment: sentiment(), ecg: ecg(), noise: noise() };
})();
