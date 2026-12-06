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

  /* MOBILITYOS UAE: rental and service hub. An Emirati customer walks into the showroom, CRM opens his profile, the AI agent verifies his documents, the key is handed over, the n8n workflow runs, ERP issues the invoice and the car is released. */
  function mobility() {
    var s = bg("mbBg", "#0a1124", "#1a2347"), i, T = "12s";
    function f(n) { return n.toFixed(1); }
    function chip(cx, y, label, color, k, ty) {
      var cw = Math.round(label.replace(/&#\d+;/g, "x").length * 4.9 + 28), x0 = cx - cw / 2, kk = 'keyTimes="' + k + '"';
      return '<g opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, kk) +
        '<animateTransform attributeName="transform" type="translate" values="0 6;0 6;0 0;0 0;0 -5;0 -5" dur="' + T + '" repeatCount="indefinite" ' + kk + "/>" +
        '<line x1="' + cx + '" y1="' + (y + 16) + '" x2="' + cx + '" y2="' + ty + '" stroke="' + color + '" stroke-opacity=".4" stroke-dasharray="2 3"/>' +
        '<rect x="' + f(x0) + '" y="' + y + '" width="' + cw + '" height="16" rx="8" fill="#0b1a30" stroke="' + color + '" stroke-opacity=".9"/>' +
        '<circle cx="' + f(x0 + 10) + '" cy="' + (y + 8) + '" r="3" fill="' + color + '"/>' +
        text(f(x0 + 18), y + 11.5, label, "#e8f0ff", 9) + "</g>";
    }
    /* showroom wall, spotlight, floor */
    s += '<rect x="0" y="40" width="400" height="136" fill="#0c1530"/>';
    s += '<polygon points="165,40 235,40 275,176 125,176" fill="#ffd479" opacity=".07"/>';
    s += '<rect x="0" y="176" width="400" height="44" fill="#111c3b"/><line x1="0" y1="176" x2="400" y2="176" stroke="#2a3d6b"/>';
    for (i = 1; i < 4; i++) s += '<line x1="0" y1="' + (176 + i * 11) + '" x2="400" y2="' + (176 + i * 11) + '" stroke="#fff" stroke-opacity=".05"/>';
    /* n8n workflow bar */
    s += '<rect x="14" y="6" width="372" height="28" rx="14" fill="#0b1a30" stroke="#2a3d6b"/>' + text(30, 23, "n8n", "#ff6b2c", 9);
    var nodes = [["Webhook", 66], ["OCR", 146], ["Approval", 226], ["Odoo ERP", 306]];
    for (i = 0; i < 4; i++) {
      s += '<rect x="' + nodes[i][1] + '" y="11" width="62" height="18" rx="9" fill="#14274d" stroke="#4fd1c5" stroke-opacity=".7"/>' +
        text(nodes[i][1] + 31, 23, nodes[i][0], "#e8f0ff", 8, "middle");
      if (i < 3) s += '<line x1="' + (nodes[i][1] + 62) + '" y1="20" x2="' + nodes[i + 1][1] + '" y2="20" stroke="#4fd1c5" stroke-opacity=".5"/>';
    }
    s += '<circle r="2.6" fill="#ff6b2c"><animateMotion dur="4s" repeatCount="indefinite" path="M60 20 L372 20"/>' + anim("opacity", "0;1;1;0", "4s") + "</circle>";
    /* sign and key rack */
    s += '<rect x="140" y="48" width="120" height="16" rx="4" fill="#14274d" stroke="#ff6b2c" stroke-opacity=".7"/>' + text(200, 59.5, "RENT &#183; SERVICE &#183; FLEET", "#ffb48a", 7.5, "middle");
    s += '<rect x="20" y="62" width="76" height="50" rx="6" fill="#101c3d" stroke="#2a3d6b"/>' + text(58, 74, "KEYS", "#6f84ad", 7, "middle");
    for (i = 0; i < 5; i++) {
      s += "<g" + (i === 4 ? ' opacity="1"' : "") + ">" + (i === 4 ? anim("opacity", "1;1;0;0;1;1", T, 'keyTimes="0;.46;.5;.92;.96;1"') : "") +
        '<circle cx="' + (32 + i * 15) + '" cy="86" r="3.2" fill="none" stroke="#ffd479" stroke-width="1.3"/><line x1="' + (32 + i * 15) + '" y1="89" x2="' + (32 + i * 15) + '" y2="102" stroke="#ffd479" stroke-width="1.3"/></g>';
    }
    /* staff member and monitor behind the desk */
    s += '<rect x="193" y="122" width="18" height="18" rx="5" fill="#1c3a5e"/><line x1="202" y1="123" x2="202" y2="138" stroke="#4fd1c5" stroke-width="1.5"/>';
    s += '<circle cx="202" cy="115" r="6.5" fill="#c99467"/><path d="M195.5 114 Q196 107 202 107 Q208 107 208.5 114 Q205 111 202 111 Q199 111 195.5 114Z" fill="#1a1020"/>';
    s += '<path d="M196 116 Q194 121 198 122" fill="none" stroke="#4fd1c5" stroke-width="1.2"/>';
    s += '<rect x="126" y="112" width="40" height="26" rx="3" fill="#0b1a30" stroke="#4fd1c5"/>';
    for (i = 0; i < 3; i++) s += '<rect x="132" y="' + (118 + i * 6) + '" width="14" height="3" rx="1.5" fill="#4fd1c5" fill-opacity=".6">' + anim("width", "10;26;14;10", "3s", 'begin="-' + (i * 0.7).toFixed(1) + 's"') + "</rect>";
    s += '<path d="M152 130 L156 134 L162 124" fill="none" stroke="#4fd1c5" stroke-width="2" opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, 'keyTimes="0;.44;.46;.9;.93;1"') + "</path>";
    /* rental desk */
    s += '<rect x="118" y="138" width="116" height="38" rx="4" fill="#16254d" stroke="#2a3d6b"/><rect x="118" y="138" width="116" height="5" rx="2" fill="#24407a"/>';
    s += text(176, 164, "RENTAL DESK", "#6f84ad", 8, "middle");
    /* AI agent robot */
    s += '<ellipse cx="258" cy="200" rx="13" ry="2.6" fill="#000" opacity=".3"/>';
    s += '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" repeatCount="indefinite"/>' +
      '<circle cx="258" cy="122" r="22" fill="none" stroke="#4fd1c5" stroke-width="1.2" opacity="0">' + anim("opacity", "0;0;.8;.8;0;0", T, 'keyTimes="0;.27;.30;.40;.44;1"') + anim("r", "18;26;18", "1.4s") + "</circle>" +
      '<line x1="249" y1="134" x2="243" y2="141" stroke="#4fd1c5" stroke-width="1.4"/><line x1="267" y1="134" x2="273" y2="139" stroke="#4fd1c5" stroke-width="1.4"/>' +
      '<rect x="249" y="130" width="18" height="14" rx="4" fill="#1a2b57" stroke="#4fd1c5"/>' + text(258, 140.5, "AI", "#4fd1c5", 7, "middle") +
      '<rect x="247" y="108" width="22" height="16" rx="5" fill="#14274d" stroke="#4fd1c5"/>' +
      '<circle cx="254" cy="116" r="2" fill="#4fd1c5">' + anim("r", "2;2;.4;2;2", "4s", 'keyTimes="0;.45;.5;.55;1"') + "</circle>" +
      '<circle cx="262" cy="116" r="2" fill="#4fd1c5">' + anim("r", "2;2;.4;2;2", "4s", 'keyTimes="0;.45;.5;.55;1"') + "</circle>" +
      '<line x1="258" y1="108" x2="258" y2="101" stroke="#4fd1c5"/><circle cx="258" cy="99" r="2.4" fill="#ff6b2c">' + anim("opacity", ".4;1;.4", "1.2s") + "</circle></g>";
    /* parked SUV in its bay, front facing the showroom */
    s += '<line x1="292" y1="182" x2="284" y2="218" stroke="#fff" stroke-opacity=".22"/><line x1="384" y1="182" x2="392" y2="218" stroke="#fff" stroke-opacity=".22"/>';
    s += '<g transform="translate(370 8) scale(-1 1)"><ellipse cx="35" cy="198" rx="38" ry="3" fill="#000" opacity=".35"/>';
    s += '<polygon points="70,176 112,166 112,190 70,181" fill="#ffe9b0" opacity="0">' + anim("opacity", "0;0;.5;0;.5;0;0", T, 'keyTimes="0;.76;.79;.82;.85;.88;1"') + "</polygon>";
    s += '<path d="M0 188 L0 178 Q0 174 5 173 L16 172 L22 162 Q24 160 28 160 L52 160 Q56 160 58 163 L64 172 L68 174 Q70 175 70 179 L70 188 Z" fill="#ff6b2c"/>';
    s += '<path d="M22 171 L26.5 163 L41 163 L41 171 Z" fill="#0b1a30" opacity=".9"/><path d="M44 163 L52 163 Q54.5 163 56 165.5 L60.5 171 L44 171 Z" fill="#0b1a30" opacity=".9"/>';
    s += '<line x1="42.5" y1="163" x2="42.5" y2="187" stroke="#c4501b"/><line x1="26" y1="158.5" x2="54" y2="158.5" stroke="#9fb0cf" stroke-width="1.2"/>';
    s += '<circle cx="14" cy="189" r="8" fill="#0a1020"/><circle cx="56" cy="189" r="8" fill="#0a1020"/><circle cx="14" cy="189" r="4" fill="none" stroke="#9fb0cf"/><circle cx="56" cy="189" r="4" fill="none" stroke="#9fb0cf"/>';
    s += '<rect x="67.5" y="175" width="3" height="3.5" rx="1" fill="#ffe9b0">' + anim("opacity", ".5;.5;1;.5;1;.5;.5", T, 'keyTimes="0;.76;.79;.82;.85;.88;1"') + '</rect><rect x="0" y="175" width="2.5" height="4" rx="1" fill="#ff3b3b"/></g>';
    /* Emirati customer in kandura and ghutra */
    s += '<g transform="translate(112 0)"><g opacity="1">' + anim("opacity", "1;1;0;0", T, 'keyTimes="0;.90;.93;1"') +
      '<animateTransform attributeName="transform" type="translate" values="-150 0;0 0;0 0;178 0;178 0;-150 0" keyTimes="0;.14;.58;.76;.93;1" dur="' + T + '" repeatCount="indefinite"/>' +
      '<ellipse cx="0" cy="205" rx="11" ry="2.4" fill="#000" opacity=".3"/>' +
      '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.2;0 0" dur="1s" repeatCount="indefinite"/>' +
      '<path d="M-8 168 Q0 164 8 168 L11 203 L-11 203 Z" fill="#f3f6ff" stroke="#cfd8f0" stroke-width=".6"/>' +
      '<ellipse cx="-4" cy="204.5" rx="3.2" ry="1.6" fill="#222"/><ellipse cx="4" cy="204.5" rx="3.2" ry="1.6" fill="#222"/>' +
      '<path d="M-8.5 160 Q-9.5 147 0 147 Q9.5 147 8.5 160 L9 168 Q0 165 -9 168 Z" fill="#f7f9ff" stroke="#cfd8f0" stroke-width=".6"/>' +
      '<circle cx="0" cy="159" r="4.8" fill="#d9a77c"/><ellipse cx="0" cy="149.5" rx="8" ry="2" fill="none" stroke="#15151a" stroke-width="1.4"/></g></g></g>';
    /* key travelling from desk to customer */
    s += '<g opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, 'keyTimes="0;.44;.46;.54;.56;1"') +
      '<circle r="3.4" fill="none" stroke="#ffd479" stroke-width="1.6"/><line x1="3.4" y1="0" x2="10" y2="0" stroke="#ffd479" stroke-width="1.6"/><line x1="8" y1="0" x2="8" y2="3" stroke="#ffd479" stroke-width="1.4"/>' +
      '<animateMotion dur="' + T + '" repeatCount="indefinite" path="M196 128 Q150 140 118 168" keyPoints="0;0;1;1" keyTimes="0;.46;.54;1" calcMode="linear"/></g>';
    /* footer labels */
    s += text(14, 216, "UAE RENTAL &amp; SERVICE HUB", "#6f84ad", 8) + text(386, 216, "CRM &#183; ERP &#183; AI &#183; n8n", "#6f84ad", 8, "end");
    /* story chips */
    s += chip(110, 88, "CRM &#183; Customer 360 opened", "#4fd1c5", "0;.15;.19;.31;.35;1", 146);
    s += chip(292, 76, "AI agent &#183; ID &amp; licence verified", "#ffb86b", "0;.27;.31;.40;.44;1", 97);
    s += chip(176, 88, "Rental contract signed", "#4fd1c5", "0;.42;.46;.54;.58;1", 110);
    s += chip(288, 76, "ERP &#183; Invoice AED 1,396.5 + 5% VAT", "#9fb8ff", "0;.58;.62;.72;.76;1", 97);
    s += chip(310, 146, "Car released &#183; tracking on", "#4fd1c5", "0;.78;.82;.92;.95;1", 170);
    return svg(s);
  }

  window.VISUALS = { mobilityos: mobility(), gulfpharmaos: gulf(), nexusai: nexus(), saasp: saasp(), sentiment: sentiment(), ecg: ecg(), noise: noise() };
})();
