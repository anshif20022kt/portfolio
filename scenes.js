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
  function chip(cx, y, label, color, k, ty) {
    var T = "12s", clean = label.replace(/&#\d+;|&amp;/g, "x");
    var cw = Math.round(clean.length * 5.05 + 26), x0 = Math.max(6, Math.min(394 - cw, cx - cw / 2)), kk = 'keyTimes="' + k + '"';
    var lineY = ty > y ? y + 16 : y;
    return '<g opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, kk) +
      '<animateTransform attributeName="transform" type="translate" values="0 6;0 6;0 0;0 0;0 -4;0 -4" dur="' + T + '" repeatCount="indefinite" ' + kk + "/>" +
      '<line x1="' + cx + '" y1="' + lineY + '" x2="' + cx + '" y2="' + ty + '" stroke="' + color + '" stroke-opacity=".42" stroke-dasharray="2 3"/>' +
      '<rect x="' + x0.toFixed(1) + '" y="' + y + '" width="' + cw + '" height="16" rx="8" fill="#0b1a30" stroke="' + color + '" stroke-opacity=".9"/>' +
      '<circle cx="' + (x0 + 9).toFixed(1) + '" cy="' + (y + 8) + '" r="2.8" fill="' + color + '"/>' +
      text((x0 + 16).toFixed(1), y + 11.2, label, "#e8f0ff", 8.8) + "</g>";
  }

  /* GulfPharmaOS: cold-chain night warehouse. Lab-coat worker scans a cold box, CSV flies into FastAPI rack, ML node & risk gauge flag a delay on the dashboard, coordinator taps reroute to green lane. */
  function gulf() {
    var r = rnd(3), s = bg("gpBg", "#070f24", "#121f42"), i, T = "12s";
    /* Warehouse backdrop & clerestory night windows */
    s += '<rect x="0" y="34" width="400" height="142" fill="#0a1430"/>';
    for (i = 0; i < 4; i++) {
      s += '<rect x="' + (22 + i * 96) + '" y="42" width="68" height="22" rx="3" fill="#050b1c" stroke="#223462"/>';
    }
    for (i = 0; i < 12; i++) {
      s += '<circle cx="' + (28 + (i % 3) * 20 + Math.floor(i / 3) * 96) + '" cy="' + (48 + (r() * 10)).toFixed(1) + '" r="0.9" fill="#d8e4ff" opacity=".6"/>';
    }
    s += '<rect x="0" y="176" width="400" height="44" fill="#0d1836"/><line x1="0" y1="176" x2="400" y2="176" stroke="#2a3d6b"/>';
    /* Cold-chain storage shelf & cold box */
    s += '<rect x="18" y="88" width="56" height="88" rx="4" fill="#0e1c3f" stroke="#263b6e"/>';
    s += '<line x1="18" y1="118" x2="74" y2="118" stroke="#263b6e"/><line x1="18" y1="148" x2="74" y2="148" stroke="#263b6e"/>';
    s += text(46, 100, "COLD ZONE", "#4fd1c5", 6.8, "middle");
    s += '<rect x="26" y="124" width="18" height="18" rx="2" fill="#183264" stroke="#4fd1c5" stroke-opacity=".5"/>';
    s += '<rect x="48" y="124" width="18" height="18" rx="2" fill="#183264" stroke="#4fd1c5" stroke-opacity=".5"/>';
    /* Scanned cold box on pallet */
    s += '<rect x="24" y="170" width="44" height="6" rx="1" fill="#243a6b"/>';
    s += '<rect x="30" y="150" width="26" height="20" rx="3" fill="#163566" stroke="#4fd1c5"/>';
    s += '<path d="M43 155v10M38 160h10" stroke="#4fd1c5" stroke-width="1.6"/>';
    /* Worker in white lab coat with scanner */
    s += '<ellipse cx="88" cy="177" rx="10" ry="2.2" fill="#000" opacity=".35"/>';
    s += '<rect x="81" y="140" width="14" height="26" rx="4" fill="#eef3ff"/>';
    s += '<rect x="83" y="165" width="4" height="11" fill="#1c2c52"/><rect x="89" y="165" width="4" height="11" fill="#1c2c52"/>';
    s += '<circle cx="88" cy="132" r="5.5" fill="#d9a77c"/><path d="M82.5 131 Q88 124 93.5 131 Z" fill="#1c2336"/>';
    s += '<line x1="81" y1="147" x2="70" y2="152" stroke="#eef3ff" stroke-width="3" stroke-linecap="round"/>';
    s += '<rect x="65" y="150" width="6" height="4" rx="1" fill="#4fd1c5"/>';
    /* Scanner laser beam */
    s += '<polygon points="65,152 54,154 54,166" fill="#4fd1c5" opacity="0">' + anim("opacity", "0;.65;0;.65;0;0", T, 'keyTimes="0;.06;.11;.16;.22;1"') + "</polygon>";
    /* FastAPI Server Rack */
    s += '<rect x="150" y="88" width="44" height="88" rx="4" fill="#0c1836" stroke="#2d4478"/>';
    s += text(172, 100, "FastAPI", "#4fd1c5", 8, "middle");
    for (i = 0; i < 4; i++) {
      s += '<rect x="156" y="' + (108 + i * 16) + '" width="32" height="10" rx="2" fill="#152652"/>';
      s += '<circle cx="162" cy="' + (113 + i * 16) + '" r="1.6" fill="#4fd1c5">' + anim("opacity", ".3;1;.3", "1.4s", 'begin="-' + (i * 0.3).toFixed(1) + 's"') + "</circle>";
    }
    /* CSV sheet flying from worker to FastAPI rack */
    s += '<g opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, 'keyTimes="0;.10;.13;.24;.28;1"') +
      '<rect x="-9" y="-11" width="18" height="22" rx="2" fill="#e8f0ff" stroke="#4fd1c5" stroke-width="1.2"/>' +
      '<line x1="-5" y1="-5" x2="5" y2="-5" stroke="#1c3566" stroke-width="1.4"/>' +
      '<line x1="-5" y1="0" x2="5" y2="0" stroke="#1c3566" stroke-width="1.4"/>' +
      '<line x1="-5" y1="5" x2="3" y2="5" stroke="#ff6b2c" stroke-width="1.4"/>' +
      '<animateMotion dur="' + T + '" repeatCount="indefinite" path="M92 142 Q122 104 156 122" keyPoints="0;0;1;1" keyTimes="0;.12;.26;1" calcMode="linear"/></g>';
    /* ML Node + Risk Gauge */
    s += '<line x1="194" y1="118" x2="220" y2="110" stroke="#4fd1c5" stroke-opacity=".5" stroke-dasharray="3 3"/>';
    s += '<circle cx="234" cy="108" r="14" fill="#11224a" stroke="#6f8cff" stroke-width="1.5"/>';
    s += '<circle cx="234" cy="108" r="14" fill="none" stroke="#ff6b2c" stroke-width="1.5" opacity="0">' +
      anim("r", "14;24;14", "1.6s") + anim("opacity", "0;0;.85;0;0", T, 'keyTimes="0;.26;.32;.46;1"') + "</circle>";
    s += text(234, 111, "ML", "#e8f0ff", 8.5, "middle");
    /* Semicircular risk gauge (green to amber) */
    s += '<path d="M216 154 A18 18 0 0 1 234 136" fill="none" stroke="#4fd1c5" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M234 136 A18 18 0 0 1 252 154" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linecap="round"/>';
    s += '<g transform="translate(234 154)"><line x1="0" y1="0" x2="-11" y2="-7" stroke="#fff" stroke-width="2" stroke-linecap="round">' +
      '<animateTransform attributeName="transform" type="rotate" values="0;0;108;108;0" keyTimes="0;.28;.44;.82;1" dur="' + T + '" repeatCount="indefinite"/></line>' +
      '<circle cx="0" cy="0" r="2.5" fill="#fff"/></g>';
    s += text(234, 166, "RISK", "#8ea6d6", 6.5, "middle");
    /* React Dashboard Screen */
    s += '<rect x="268" y="72" width="114" height="66" rx="6" fill="#0b1733" stroke="#2d4478"/>';
    s += '<rect x="274" y="78" width="102" height="10" rx="2" fill="#142652"/>' + text(280, 86, "SHIPMENTS", "#9fb0cf", 6.5);
    s += '<rect x="276" y="94" width="98" height="14" rx="3" fill="#13244a"/>';
    s += '<rect x="276" y="114" width="98" height="14" rx="3" fill="#13244a"/>';
    s += '<circle cx="284" cy="101" r="3" fill="#4fd1c5"/>' + text(292, 103.5, "Batch #A", "#d8e4ff", 7);
    s += '<circle cx="284" cy="121" r="3.5" fill="#4fd1c5">' +
      anim("fill", "#4fd1c5;#4fd1c5;#ff5d5d;#ff5d5d;#4fd1c5;#4fd1c5", T, 'keyTimes="0;.46;.50;.78;.82;1"') + "</circle>";
    s += text(292, 123.5, "Batch #B", "#fff", 7);
    s += '<rect x="342" y="117" width="26" height="8" rx="4" fill="#203b73">' +
      anim("fill", "#203b73;#203b73;#ff5d5d;#ff5d5d;#4fd1c5;#203b73", T, 'keyTimes="0;.46;.50;.78;.82;1"') + "</rect>";
    /* Coordinator at desk tapping Reroute */
    s += '<rect x="322" y="142" width="16" height="20" rx="4" fill="#1e3c6b"/>';
    s += '<circle cx="330" cy="135" r="5" fill="#c99467"/><path d="M325 134 Q330 128 335 134 Z" fill="#191924"/>';
    s += '<rect x="284" y="156" width="82" height="20" rx="3" fill="#15244a" stroke="#2d4478"/>';
    s += '<rect x="294" y="151" width="38" height="10" rx="4" fill="#1b3469" stroke="#4fd1c5">' +
      anim("fill", "#1b3469;#1b3469;#ff6b2c;#4fd1c5;#1b3469", T, 'keyTimes="0;.68;.72;.78;1"') + "</rect>";
    s += text(313, 158.5, "REROUTE", "#fff", 6.2, "middle");
    /* Bottom reroute lanes (amber -> green lane) */
    s += '<rect x="210" y="186" width="170" height="8" rx="4" fill="#3a2818" stroke="#ff9f43" stroke-opacity=".5"/>';
    s += '<rect x="210" y="200" width="170" height="8" rx="4" fill="#103638" stroke="#4fd1c5" stroke-opacity=".7"/>';
    s += text(198, 193, "DELAYED", "#ff9f43", 6.5, "end") + text(198, 207, "GREEN LANE", "#4fd1c5", 6.5, "end");
    s += '<g><rect x="242" y="184" width="14" height="11" rx="2" fill="#ff6b2c" stroke="#fff" stroke-width=".6">' +
      anim("fill", "#ff6b2c;#ff6b2c;#4fd1c5;#4fd1c5", T, 'keyTimes="0;.75;.83;1"') + '</rect>' +
      '<animateTransform attributeName="transform" type="translate" values="0 0;0 0;84 14;84 14;0 0" keyTimes="0;.72;.84;.95;1" dur="' + T + '" repeatCount="indefinite"/></g>';
    /* 5 story chips */
    s += chip(114, 16, "Batch CSV uploaded", "#4fd1c5", "0;.10;.14;.26;.30;1", 92);
    s += chip(230, 16, "ML delay model running", "#ffb86b", "0;.26;.30;.42;.46;1", 90);
    s += chip(218, 48, "Delay risk flagged", "#ff6b2c", "0;.44;.48;.60;.64;1", 132);
    s += chip(328, 16, "Dashboard updated", "#9fb8ff", "0;.56;.60;.72;.76;1", 70);
    s += chip(106, 194, "Shipment rerouted", "#4fd1c5", "0;.74;.78;.92;.96;1", 198);
    return svg(s);
  }

  /* NexusAI UAE: Business owner in kandura and ghutra watches Odoo data flow through Python into a live Streamlit wall dashboard as an analyst applies a branch filter. */
  function nexus() {
    var s = bg("nxBg", "#081024", "#152142"), i, T = "12s", pipe = "M66 112 C 88 112, 102 88, 150 88";
    s += '<rect x="0" y="176" width="400" height="44" fill="#0d1836"/><line x1="0" y1="176" x2="400" y2="176" stroke="#2a3d6b"/>';
    /* Odoo database cylinder on left */
    s += '<ellipse cx="42" cy="98" rx="20" ry="6.5" fill="#2a4a8f"/><rect x="22" y="98" width="40" height="40" fill="#1a346e"/>' +
      '<ellipse cx="42" cy="138" rx="20" ry="6.5" fill="#1a346e"/><ellipse cx="42" cy="98" rx="20" ry="6.5" fill="#4670d4"/>' +
      '<ellipse cx="42" cy="112" rx="20" ry="6.5" fill="none" stroke="#4670d4"/><ellipse cx="42" cy="125" rx="20" ry="6.5" fill="none" stroke="#4670d4"/>';
    s += text(42, 158, "Odoo DB", "#d8e4ff", 8.5, "middle");
    /* Python pipe & flowing packets */
    s += '<path d="' + pipe + '" fill="none" stroke="#4fd1c5" stroke-width="5" stroke-opacity=".22"/>';
    s += '<path d="' + pipe + '" fill="none" stroke="#4fd1c5" stroke-opacity=".8" stroke-dasharray="4 5">' + anim("stroke-dashoffset", "0;-18", "0.9s") + "</path>";
    s += '<rect x="70" y="76" width="42" height="16" rx="8" fill="#12244d" stroke="#ffb86b"/>' + text(91, 87, "Python", "#ffb86b", 7.5, "middle");
    for (i = 0; i < 4; i++) {
      s += '<circle r="3" fill="#ff6b2c"><animateMotion dur="2.4s" begin="' + (i * 0.6) + 's" repeatCount="indefinite" path="' + pipe + '"/>' +
        anim("opacity", "0;1;1;0", "2.4s", 'keyTimes="0;.1;.85;1" begin="' + (i * 0.6) + 's"') + "</circle>";
    }
    /* Big wall Streamlit dashboard */
    s += '<rect x="152" y="38" width="192" height="114" rx="10" fill="#0c1733" stroke="#2d4478"/>';
    s += '<circle cx="165" cy="50" r="2.2" fill="#ff5d5d"/><circle cx="173" cy="50" r="2.2" fill="#ffbd2e"/><circle cx="181" cy="50" r="2.2" fill="#27c93f"/>';
    s += text(192, 53, "Streamlit", "#9fb0cf", 8.5);
    /* Filter badge on dashboard */
    s += '<rect x="284" y="44" width="52" height="12" rx="6" fill="#152854" stroke="#4fd1c5" stroke-opacity=".5">' +
      anim("stroke", "#4fd1c5;#4fd1c5;#ff6b2c;#4fd1c5", T, 'keyTimes="0;.66;.74;.92;1"') + "</rect>" + text(310, 52.5, "Branch: UAE", "#d8e4ff", 6.5, "middle");
    /* KPI strip */
    [162, 220, 278].forEach(function (kx, idx) {
      s += '<rect x="' + kx + '" y="62" width="52" height="22" rx="4" fill="#13244a"/>';
      s += '<rect x="' + (kx + 6) + '" y="67" width="22" height="3" rx="1.5" fill="#7c94c4"/>';
      s += '<rect x="' + (kx + 6) + '" y="74" width="14" height="6" rx="2" fill="' + (idx === 1 ? "#ff6b2c" : "#4fd1c5") + '">' +
        anim("width", "12;36;28;38;12", T, 'keyTimes="0;.38;.65;.82;1"') + "</rect>";
    });
    /* Growing bars */
    [22, 36, 28, 44, 34].forEach(function (bh, k) {
      s += '<g transform="translate(' + (168 + k * 18) + ' 142)"><rect x="0" y="-' + bh + '" width="11" height="' + bh + '" rx="2.5" fill="' + (k === 3 ? "#ff6b2c" : "#6f8cff") + '">' +
        '<animateTransform attributeName="transform" type="scale" values="1 .18;1 1;1 .7;1 1;1 .18" keyTimes="0;.42;.68;.84;1" dur="' + T + '" begin="-' + (k * 0.12).toFixed(2) + 's" repeatCount="indefinite"/></rect></g>';
    });
    /* Filling donut chart */
    s += '<circle cx="304" cy="118" r="19" fill="none" stroke="#182b57" stroke-width="7"/>';
    s += '<circle cx="304" cy="118" r="19" fill="none" stroke="#4fd1c5" stroke-width="7" stroke-dasharray="120" stroke-dashoffset="120" transform="rotate(-90 304 118)">' +
      anim("stroke-dashoffset", "120;120;28;42;18;120", T, 'keyTimes="0;.28;.52;.70;.86;1"') + "</circle>";
    s += '<circle cx="304" cy="118" r="19" fill="none" stroke="#ff6b2c" stroke-width="7" stroke-dasharray="28 100" transform="rotate(190 304 118)" opacity="0">' +
      anim("opacity", "0;0;1;1;0", T, 'keyTimes="0;.44;.54;.90;1"') + "</circle>";
    /* Business owner in kandura & ghutra standing before dashboard and nodding */
    s += '<g transform="translate(128 0)"><ellipse cx="0" cy="177" rx="11" ry="2.3" fill="#000" opacity=".35"/>';
    s += '<path d="M-9 138 Q0 134 9 138 L12 175 L-12 175 Z" fill="#f3f6ff" stroke="#cfd8f0" stroke-width=".6"/>';
    s += '<g><animateTransform attributeName="transform" type="rotate" values="0 0 134;0 0 134;6 0 134;0 0 134;6 0 134;0 0 134" keyTimes="0;.74;.79;.84;.89;.94" dur="' + T + '" repeatCount="indefinite"/>' +
      '<path d="M-8.5 131 Q-9.5 117 0 117 Q9.5 117 8.5 131 L9 139 Q0 136 -9 139 Z" fill="#f7f9ff" stroke="#cfd8f0" stroke-width=".6"/>' +
      '<circle cx="0" cy="129" r="4.8" fill="#d9a77c"/><ellipse cx="0" cy="119.5" rx="7.8" ry="2" fill="none" stroke="#15151a" stroke-width="1.4"/></g></g>';
    /* Analyst at laptop on right applying filter */
    s += '<rect x="348" y="156" width="40" height="20" rx="3" fill="#15244a" stroke="#2d4478"/>';
    s += '<circle cx="372" cy="134" r="5" fill="#c99467"/><path d="M367 133 Q372 127 377 133 Z" fill="#181c2e"/>';
    s += '<rect x="364" y="140" width="16" height="16" rx="4" fill="#234278"/>';
    s += '<path d="M350 155 L358 155 L362 146 L354 146 Z" fill="#4fd1c5" fill-opacity=".8"/>';
    s += '<line x1="354" y1="146" x2="334" y2="56" stroke="#ff6b2c" stroke-dasharray="3 3" opacity="0">' +
      anim("opacity", "0;0;.85;0;0", T, 'keyTimes="0;.64;.70;.78;1"') + "</line>";
    /* 4 story chips */
    s += chip(70, 16, "Odoo records synced", "#4fd1c5", "0;.08;.12;.26;.30;1", 92);
    s += chip(138, 16, "Python cleans and aggregates", "#ffb86b", "0;.26;.30;.44;.48;1", 84);
    s += chip(258, 16, "Streamlit KPIs live", "#9fb8ff", "0;.46;.50;.64;.68;1", 40);
    s += chip(314, 188, "Branch filter applied", "#4fd1c5", "0;.68;.72;.90;.94;1", 154);
    return svg(s);
  }

  /* SAASP Influence Analyzer: Social network graph with a phone-holding hub person. Ripples spread, top node grows, analyst with magnifier highlights the top influencer and a ranking list appears. */
  function saasp() {
    var s = bg("saBg", "#070e22", "#132044"), i, T = "12s";
    var nodes = [
      [138, 114, 7, 1], [86, 76, 5, 0], [66, 126, 4.5, 0], [104, 160, 5.5, 0],
      [186, 76, 8.5, 2], [198, 134, 6, 0], [156, 166, 5, 0], [234, 102, 5.5, 0],
      [52, 92, 4, 0], [122, 62, 4.5, 0]
    ];
    var edges = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 9], [1, 8], [1, 9], [2, 8], [2, 3], [3, 6], [4, 7], [4, 9], [5, 6], [5, 7]];
    s += '<rect x="0" y="178" width="400" height="42" fill="#0c1733"/><line x1="0" y1="178" x2="400" y2="178" stroke="#26385f"/>';
    /* Edges appearing as network builds */
    edges.forEach(function (e, idx) {
      var a = nodes[e[0]], b = nodes[e[1]];
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#6f8cff" stroke-opacity=".35" stroke-width="1.3" opacity="0">' +
        anim("opacity", "0;.2;.9;.9;0", T, 'keyTimes="0;.06;.18;.94;1" begin="' + (idx * 0.03).toFixed(2) + 's"') + "</line>";
    });
    /* Ripples from hub person */
    [0, 0.7].forEach(function (d) {
      s += '<circle cx="138" cy="114" r="8" fill="none" stroke="#4fd1c5" stroke-width="1.4" opacity="0">' +
        anim("r", "10;96;96", T, 'keyTimes="0;.28;.52;1"') +
        anim("opacity", "0;0;.75;0;0", T, 'keyTimes="0;.26;.32;.54;1" begin="' + d + 's"') + "</circle>";
    });
    /* Graph nodes (non-hub) */
    nodes.forEach(function (n, idx) {
      if (idx === 0) return;
      if (n[3] === 2) {
        /* Top influencer node grows and glows orange */
        s += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="8" fill="#6f8cff">' +
          anim("r", "7;7;13;13;7", T, 'keyTimes="0;.30;.46;.90;1"') +
          anim("fill", "#6f8cff;#6f8cff;#ff6b2c;#ff6b2c;#6f8cff", T, 'keyTimes="0;.30;.46;.90;1"') + "</circle>";
        s += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="16" fill="none" stroke="#ff6b2c" stroke-width="1.4" opacity="0">' +
          anim("opacity", "0;0;.9;.9;0", T, 'keyTimes="0;.48;.54;.90;1"') + "</circle>";
      } else {
        s += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="' + n[2] + '" fill="#4fd1c5" fill-opacity=".85">' +
          anim("fill", "#4fd1c5;#6f8cff;#4fd1c5", "4s", 'begin="-' + (idx * 0.4).toFixed(1) + 's"') + "</circle>";
      }
    });
    /* Hub person holding a glowing phone */
    s += '<circle cx="138" cy="114" r="15" fill="#0d1b3d" stroke="#4fd1c5" stroke-width="1.4"/>';
    s += '<circle cx="138" cy="108" r="4.2" fill="#d9a77c"/>';
    s += '<path d="M131 124 Q131 114 138 114 Q145 114 145 124 Z" fill="#6f8cff"/>';
    s += '<rect x="142" y="113" width="4.5" height="7" rx="1" fill="#4fd1c5"/>';
    /* Analyst with magnifier inspecting top influencer */
    s += '<g><animateTransform attributeName="transform" type="translate" values="30 0;30 0;0 0;0 0;30 0" keyTimes="0;.42;.56;.90;1" dur="' + T + '" repeatCount="indefinite"/>';
    s += '<ellipse cx="222" cy="177" rx="9" ry="2" fill="#000" opacity=".35"/>';
    s += '<rect x="216" y="142" width="12" height="24" rx="4" fill="#1e3c6b"/>';
    s += '<rect x="217" y="165" width="4" height="11" fill="#16284d"/><rect x="223" y="165" width="4" height="11" fill="#16284d"/>';
    s += '<circle cx="222" cy="134" r="5" fill="#c99467"/>';
    s += '<line x1="216" y1="146" x2="202" y2="108" stroke="#9fb0cf" stroke-width="2" stroke-linecap="round"/>';
    s += '<circle cx="198" cy="96" r="11" fill="#4fd1c5" fill-opacity=".12" stroke="#4fd1c5" stroke-width="2"/></g>';
    /* Ranking list card on right */
    s += '<rect x="268" y="54" width="116" height="112" rx="8" fill="#0c1733" stroke="#2d4478"/>';
    s += text(280, 72, "TOP INFLUENCERS", "#9fb0cf", 7.5);
    [["#1  Node A", "#ff6b2c", 76, 0.56], ["#2  Node B", "#4fd1c5", 58, 0.62], ["#3  Node C", "#6f8cff", 44, 0.68]].forEach(function (row, k) {
      var ry = 84 + k * 26;
      s += '<rect x="280" y="' + (ry + 12) + '" width="88" height="5" rx="2.5" fill="#182b57"/>';
      s += '<g opacity="0.28">' + anim("opacity", "0.28;0.28;1;1;0.28", T, 'keyTimes="0;' + row[3].toFixed(2) + ';' + (row[3] + 0.06).toFixed(2) + ';.92;1"') +
        text(280, ry + 8, row[0], "#e8f0ff", 8) +
        '<rect x="280" y="' + (ry + 12) + '" width="' + row[2] + '" height="5" rx="2.5" fill="' + row[1] + '"/></g>';
    });
    /* 4 story chips */
    s += chip(86, 16, "Network graph built", "#9fb8ff", "0;.08;.12;.26;.30;1", 62);
    s += chip(192, 16, "Influence scores computed", "#4fd1c5", "0;.28;.32;.48;.52;1", 64);
    s += chip(126, 192, "Top influencer found", "#ff6b2c", "0;.48;.52;.68;.72;1", 112);
    s += chip(324, 192, "Ranking list updated", "#4fd1c5", "0;.70;.74;.90;.94;1", 166);
    return svg(s);
  }

  /* ECG-Based Human Activity Classification: Three figures (sitting, walking, running) wearing chest sensors; scrolling ECG changes frequency per pose and classifier lights one label at a time. */
  function ecg() {
    var s = bg("ecBg", "#06101e", "#0c1d36"), i, T = "12s";
    var beatSlow = " h14 q4,-10 8,0 h10 l2,6 l4,-34 l4,44 l3,-16 h16";
    var beatMed = " h8 q3,-10 6,0 h6 l2,7 l4,-42 l4,54 l2,-19 h10";
    var beatFast = " h4 q2,-10 4,0 h3 l2,8 l3,-48 l3,60 l2,-20 h6";
    function trace(beat, reps) {
      var d = "M0 44";
      for (var k = 0; k < reps; k++) d += beat;
      return d;
    }
    s += '<defs><clipPath id="ecClip"><rect x="18" y="16" width="236" height="54" rx="6"/></clipPath></defs>';
    /* ECG monitor screen */
    s += '<rect x="18" y="16" width="236" height="54" rx="6" fill="#040d1a" stroke="#243b66"/>';
    for (i = 1; i < 12; i++) s += '<line x1="' + (18 + i * 20) + '" y1="16" x2="' + (18 + i * 20) + '" y2="70" stroke="#fff" stroke-opacity=".05"/>';
    for (i = 1; i < 3; i++) s += '<line x1="18" y1="' + (16 + i * 18) + '" x2="254" y2="' + (16 + i * 18) + '" stroke="#fff" stroke-opacity=".05"/>';
    s += '<g clip-path="url(#ecClip)">';
    /* Slow trace (Sitting) */
    s += '<g opacity="1">' + anim("opacity", "1;1;0;0;1", T, 'keyTimes="0;.30;.34;.95;1"') +
      '<path d="' + trace(beatSlow, 8) + '" fill="none" stroke="#4fd1c5" stroke-width="2" stroke-linejoin="round">' +
      '<animateTransform attributeName="transform" type="translate" from="0 0" to="-140 0" dur="3s" repeatCount="indefinite"/></path></g>';
    /* Medium trace (Walking) */
    s += '<g opacity="0">' + anim("opacity", "0;0;1;1;0;0", T, 'keyTimes="0;.30;.34;.64;.68;1"') +
      '<path d="' + trace(beatMed, 11) + '" fill="none" stroke="#ffb86b" stroke-width="2" stroke-linejoin="round">' +
      '<animateTransform attributeName="transform" type="translate" from="0 0" to="-160 0" dur="2.2s" repeatCount="indefinite"/></path></g>';
    /* Fast trace (Running) */
    s += '<g opacity="0">' + anim("opacity", "0;0;1;1;0", T, 'keyTimes="0;.64;.68;.95;1"') +
      '<path d="' + trace(beatFast, 16) + '" fill="none" stroke="#ff6b2c" stroke-width="2.2" stroke-linejoin="round">' +
      '<animateTransform attributeName="transform" type="translate" from="0 0" to="-180 0" dur="1.5s" repeatCount="indefinite"/></path></g>';
    s += '</g>';
    /* Floor under 3 human poses */
    s += '<rect x="0" y="168" width="400" height="52" fill="#081426"/><line x1="0" y1="168" x2="400" y2="168" stroke="#243b66"/>';
    /* Figure 1: Sitting (x=54) */
    s += '<g opacity="0.45">' + anim("opacity", "1;1;.35;.35;1", T, 'keyTimes="0;.30;.35;.94;1"') +
      '<rect x="38" y="148" width="22" height="4" rx="1" fill="#2a4375"/><line x1="42" y1="152" x2="42" y2="168" stroke="#2a4375" stroke-width="2.5"/><line x1="56" y1="152" x2="56" y2="168" stroke="#2a4375" stroke-width="2.5"/>' +
      '<circle cx="50" cy="118" r="5" fill="#d9a77c"/><path d="M46 125 L48 147 L62 147 L64 166" fill="none" stroke="#4fd1c5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="51" cy="133" r="2.6" fill="#ff6b2c"/>' + text(52, 180, "Sitting", "#9fb0cf", 8, "middle") + "</g>";
    /* Figure 2: Walking (x=134) */
    s += '<g opacity="0.35">' + anim("opacity", ".35;.35;1;1;.35", T, 'keyTimes="0;.30;.35;.64;.69"') +
      '<circle cx="134" cy="112" r="5" fill="#c99467"/><line x1="134" y1="118" x2="134" y2="142" stroke="#ffb86b" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="134" y1="142" x2="126" y2="166" stroke="#ffb86b" stroke-width="3.6" stroke-linecap="round"/><line x1="134" y1="142" x2="143" y2="166" stroke="#ffb86b" stroke-width="3.6" stroke-linecap="round"/>' +
      '<line x1="134" y1="124" x2="126" y2="136" stroke="#ffb86b" stroke-width="2.6" stroke-linecap="round"/><line x1="134" y1="124" x2="142" y2="135" stroke="#ffb86b" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="134" cy="127" r="2.6" fill="#4fd1c5"/>' + text(134, 180, "Walking", "#9fb0cf", 8, "middle") + "</g>";
    /* Figure 3: Running (x=214) */
    s += '<g opacity="0.35">' + anim("opacity", ".35;.35;1;1;.35", T, 'keyTimes="0;.64;.69;.95;1"') +
      '<circle cx="218" cy="112" r="5" fill="#d9a77c"/><line x1="216" y1="118" x2="208" y2="140" stroke="#ff6b2c" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M208 140 L196 154 L189 164" fill="none" stroke="#ff6b2c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M208 140 L220 150 L216 166" fill="none" stroke="#ff6b2c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="214" y1="123" x2="225" y2="131" stroke="#ff6b2c" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="213" cy="127" r="2.6" fill="#4fd1c5"/>' + text(210, 180, "Running", "#9fb0cf", 8, "middle") + "</g>";
    /* Classifier Panel on right */
    s += '<rect x="268" y="42" width="116" height="122" rx="8" fill="#0b1730" stroke="#2a4375"/>';
    s += text(326, 60, "CLASSIFIER", "#9fb0cf", 8, "middle");
    [
      ["Sitting", "#4fd1c5", "0;.28;.34;.95;1", ["#13264d", "#183e54", "#13264d", "#13264d", "#183e54"]],
      ["Walking", "#ffb86b", "0;.30;.35;.64;.69", ["#13264d", "#13264d", "#3d2f18", "#3d2f18", "#13264d"]],
      ["Running", "#ff6b2c", "0;.64;.69;.95;1", ["#13264d", "#13264d", "#45211a", "#45211a", "#13264d"]]
    ].forEach(function (cls, idx) {
      var cy = 72 + idx * 28;
      s += '<rect x="280" y="' + cy + '" width="92" height="20" rx="5" fill="#13264d" stroke="' + cls[1] + '" stroke-opacity=".5">' +
        anim("fill", cls[3].join(";"), T, 'keyTimes="' + cls[2] + '"') + "</rect>";
      s += '<circle cx="292" cy="' + (cy + 10) + '" r="3.2" fill="' + cls[1] + '"/>' + text(302, cy + 13, cls[0], "#e8f0ff", 9);
    });
    /* 4 story chips */
    s += chip(82, 82, "ECG signal captured", "#4fd1c5", "0;.06;.10;.24;.28;1", 66);
    s += chip(184, 82, "Features extracted", "#9fb8ff", "0;.26;.30;.44;.48;1", 66);
    s += chip(200, 194, "Activity: Walking", "#ffb86b", "0;.46;.50;.64;.68;1", 174);
    s += chip(324, 194, "Activity: Running", "#ff6b2c", "0;.68;.72;.92;.96;1", 164);
    return svg(s);
  }

  /* Sentiment-Aware Competitive Graph Diffusion: Two campaigns (blue vs orange) spread from seed people across people icons with smile/frown sentiment; positive adopts faster and wins the bottom share bar. */
  function sentiment() {
    var s = bg("sdBg", "#070b1c", "#111a38"), T = "12s";
    /* People nodes: [x, y, sentiment: 1=smile(blue wins), -1=frown(orange), adoptTime(0..1), owner] */
    var people = [
      [54, 102, -1, 0.02, "orange"], [104, 72, 1, 0.24, "blue"], [106, 134, -1, 0.26, "orange"],
      [158, 98, 1, 0.34, "blue"], [162, 146, -1, 0.44, "orange"], [206, 68, 1, 0.30, "blue"],
      [212, 124, 1, 0.38, "blue"], [258, 84, 1, 0.26, "blue"], [260, 142, 1, 0.40, "blue"],
      [304, 114, 1, 0.18, "blue"], [348, 98, 1, 0.02, "blue"]
    ];
    var links = [[0, 1], [0, 2], [1, 3], [1, 5], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6], [5, 7], [6, 7], [6, 8], [7, 9], [8, 9], [9, 10], [7, 10]];
    links.forEach(function (e) {
      var a = people[e[0]], b = people[e[1]];
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#9fb0cf" stroke-opacity=".22" stroke-width="1.2"/>';
    });
    /* Seed ripples */
    [[54, 102, "#ff6b2c"], [348, 98, "#4f8cff"]].forEach(function (src) {
      s += '<circle cx="' + src[0] + '" cy="' + src[1] + '" r="10" fill="none" stroke="' + src[2] + '" stroke-width="1.5" opacity="0">' +
        anim("r", "10;150;150", T, 'keyTimes="0;.55;1"') +
        anim("opacity", "0;.8;0;0", T, 'keyTimes="0;.12;.55;1"') + "</circle>";
    });
    /* People icons with smile / frown indicators */
    people.forEach(function (p) {
      var col = p[4] === "blue" ? "#4f8cff" : "#ff6b2c";
      var kt = "0;" + Math.max(0.01, p[3] - 0.03).toFixed(2) + ";" + p[3].toFixed(2) + ";.92;1";
      s += '<g transform="translate(' + p[0] + ' ' + p[1] + ')">';
      s += '<path d="M-8 14 Q-8 6 0 6 Q8 6 8 14 Z" fill="#3a4a6e">' +
        anim("fill", "#3a4a6e;#3a4a6e;" + col + ";" + col + ";#3a4a6e", T, 'keyTimes="' + kt + '"') + "</path>";
      s += '<circle cx="0" cy="0" r="6.5" fill="#46577d">' +
        anim("fill", "#46577d;#46577d;" + col + ";" + col + ";#46577d", T, 'keyTimes="' + kt + '"') + "</circle>";
      s += '<circle cx="-2.2" cy="-1.2" r="0.9" fill="#070b1c"/><circle cx="2.2" cy="-1.2" r="0.9" fill="#070b1c"/>';
      if (p[2] > 0) {
        s += '<path d="M-2.6 1.5 Q0 4.2 2.6 1.5" fill="none" stroke="#070b1c" stroke-width="1.1" stroke-linecap="round"/>';
      } else {
        s += '<path d="M-2.5 3.2 Q0 1.2 2.5 3.2" fill="none" stroke="#070b1c" stroke-width="1.1" stroke-linecap="round"/>';
      }
      s += "</g>";
    });
    /* Tug-of-war share bar at bottom */
    s += '<rect x="34" y="176" width="332" height="12" rx="6" fill="#4f8cff"/>';
    s += '<rect x="34" y="176" width="166" height="12" rx="6" fill="#ff6b2c">' +
      anim("width", "166;166;112;92;92;166", T, 'keyTimes="0;.20;.46;.74;.92;1"') + "</rect>";
    s += text(34, 171, "ORANGE CAMPAIGN", "#ff9b6e", 7) + text(366, 171, "BLUE CAMPAIGN", "#8ab4ff", 7, "end");
    /* 4 story chips */
    s += chip(102, 16, "Two campaigns launched", "#ffb86b", "0;.06;.10;.24;.28;1", 86);
    s += chip(288, 16, "Sentiment scored", "#6f8cff", "0;.26;.30;.44;.48;1", 82);
    s += chip(200, 16, "Diffusion spreads", "#4fd1c5", "0;.46;.50;.68;.72;1", 68);
    s += chip(292, 194, "Winner by reach", "#4f8cff", "0;.72;.76;.92;.96;1", 182);
    return svg(s);
  }

  /* Noise Reduction in Chaotic Time Series: Scientist at a bench watches a noisy Lorenz-style signal enter a filter box and emerge as a clean glowing butterfly attractor via a before/after wipe. */
  function noise() {
    var r = rnd(11), s = bg("nrBg", "#060b18", "#0f1933"), i, T = "12s";
    var noisyPts = [], cleanLoop = [];
    for (i = 0; i <= 34; i++) {
      var x = 70 + i * 2.3;
      var y = 104 + 18 * Math.sin(i * 0.5) + (r() - 0.5) * 18;
      noisyPts.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    /* Lorenz butterfly-style figure-8 attractor path centered at (308, 108) */
    var bfly = "M308 112 C286 74, 254 88, 276 122 C292 146, 304 128, 308 112 C312 96, 326 68, 348 92 C366 112, 336 148, 308 112 Z";
    var bflyInner = "M308 112 C292 84, 266 94, 282 118 C294 136, 304 122, 308 112 C312 102, 324 78, 340 96 C352 110, 330 138, 308 112 Z";
    for (i = 0; i <= 28; i++) {
      var a = (i / 28) * Math.PI * 2;
      var lx = 308 + 38 * Math.sin(a) + (r() - 0.5) * 14;
      var ly = 108 + 24 * Math.sin(2 * a) + (r() - 0.5) * 14;
      cleanLoop.push(lx.toFixed(1) + "," + ly.toFixed(1));
    }
    s += '<defs>' +
      '<clipPath id="nrCleanClip"><rect x="244" y="54" width="0" height="106">' + anim("width", "0;0;130;130;0", T, 'keyTimes="0;.46;.74;.94;1"') + "</rect></clipPath>" +
      '<clipPath id="nrNoisyClip"><rect x="244" y="54" width="130" height="106">' + anim("x", "244;244;374;374;244", T, 'keyTimes="0;.46;.74;.94;1"') + "</rect></clipPath></defs>";
    /* Lab bench */
    s += '<rect x="0" y="164" width="400" height="56" fill="#0b152d"/><line x1="0" y1="164" x2="400" y2="164" stroke="#283d6b"/>';
    /* Scientist at bench */
    s += '<rect x="24" y="128" width="16" height="36" rx="4" fill="#e8eefc"/>';
    s += '<circle cx="32" cy="119" r="5.5" fill="#d9a77c"/><path d="M26.5 118 Q32 111 37.5 118 Z" fill="#1b2236"/>';
    s += '<line x1="38" y1="138" x2="54" y2="146" stroke="#e8eefc" stroke-width="3" stroke-linecap="round"/>';
    /* Oscilloscope on bench */
    s += '<rect x="58" y="72" width="98" height="72" rx="7" fill="#0b1730" stroke="#2c4478"/>';
    s += '<rect x="64" y="78" width="86" height="52" rx="4" fill="#050b18"/>';
    s += '<polyline fill="none" stroke="#ff6b2c" stroke-width="1.6" points="' + noisyPts.join(" ") + '">' +
      anim("opacity", ".75;1;.75", "0.9s") + "</polyline>";
    s += text(107, 140, "OSCILLOSCOPE", "#8ea6d6", 6.5, "middle");
    /* Filter box */
    s += '<line x1="156" y1="106" x2="178" y2="106" stroke="#ff6b2c" stroke-dasharray="3 3"/>';
    s += '<rect x="178" y="84" width="46" height="44" rx="8" fill="#132550" stroke="#6f8cff" stroke-width="1.5"/>';
    s += text(201, 104, "FILTER", "#e8f0ff", 8, "middle") + text(201, 116, "GD", "#4fd1c5", 7.5, "middle");
    s += '<rect x="178" y="84" width="46" height="44" rx="8" fill="none" stroke="#4fd1c5" stroke-width="1.5" opacity="0">' +
      anim("opacity", "0;0;.9;.9;0", T, 'keyTimes="0;.28;.36;.52;1"') + "</rect>";
    s += '<line x1="224" y1="106" x2="244" y2="106" stroke="#4fd1c5" stroke-dasharray="3 3"/>';
    /* Output frame with before/after wipe to clean butterfly attractor */
    s += '<rect x="244" y="54" width="130" height="106" rx="8" fill="#071024" stroke="#2c4478"/>';
    s += '<g clip-path="url(#nrNoisyClip)"><polyline fill="none" stroke="#ff6b2c" stroke-opacity=".8" stroke-width="1.4" points="' + cleanLoop.join(" ") + '"/></g>';
    s += '<g clip-path="url(#nrCleanClip)">' +
      '<path d="' + bfly + '" fill="none" stroke="#4fd1c5" stroke-opacity=".28" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="' + bfly + '" fill="none" stroke="#4fd1c5" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="' + bflyInner + '" fill="none" stroke="#9bf6eb" stroke-width="1.3" stroke-opacity=".8"/></g>';
    s += '<line x1="244" y1="54" x2="244" y2="160" stroke="#fff" stroke-opacity=".75" stroke-width="1.4">' +
      '<animateTransform attributeName="transform" type="translate" values="0 0;0 0;130 0;130 0;0 0" keyTimes="0;.46;.74;.94;1" dur="' + T + '" repeatCount="indefinite"/></line>';
    /* 4 story chips */
    s += chip(102, 20, "Noisy chaotic signal", "#ff6b2c", "0;.06;.10;.26;.30;1", 72);
    s += chip(201, 20, "Filter applied", "#6f8cff", "0;.28;.32;.48;.52;1", 84);
    s += chip(308, 20, "Dynamics recovered", "#4fd1c5", "0;.50;.54;.70;.74;1", 54);
    s += chip(292, 184, "Attractor geometry intact", "#4fd1c5", "0;.72;.76;.92;.96;1", 158);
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
