/* ============================================================
   EDIT THIS SECTION to change your content. No other code needs to change.
   ============================================================ */
const SKILLS = [
  ["Programming", "Python, SQL, C"],
  ["Machine learning", "Scikit-Learn, TensorFlow, Keras, PyTorch, deep learning, NLP, graph neural networks"],
  ["AI and LLMs", "Prompt engineering, AI evaluation, human-in-the-loop AI, AI-assisted workflows (Claude, ChatGPT, Gemini)"],
  ["Graph analytics", "NetworkX, social network analysis, PageRank, centrality measures, SIR simulation"],
  ["Data analysis", "Pandas, NumPy, statistical analysis, feature engineering"],
  ["Visualization", "Power BI, Plotly, Matplotlib, Seaborn, Streamlit"],
  ["Web and APIs", "FastAPI, React, Vite, Tailwind CSS"],
  ["Databases", "MySQL, PostgreSQL, SQLAlchemy"],
  ["Developer tools", "Git, GitHub, VS Code, Jupyter Notebook"],
  ["Languages", "English, Hindi, Malayalam, Tamil"]
];

const JOURNEY = [
  {
    date: "Nov 2025 to Nov 2026",
    title: "Data Analyst and AI/ML Intern",
    org: "Brancy Software Solution, Kerala. 12-month internship",
    bullets: [
      "Worked on data analysis and data processing with Python.",
      "Built and developed machine learning and AI-based solutions.",
      "Interpreted data and created visualizations to share findings.",
      "Contributed to technical project development and the implementation of AI/ML solutions."
    ]
  },
  {
    date: "Jan 2024 to Oct 2024",
    title: "Social Media Executive",
    org: "Green Worms, Kerala. 10-month role",
    bullets: [
      "Managed and updated the company's social media channels.",
      "Created and scheduled content and posts.",
      "Tracked engagement and reported on page performance."
    ]
  },
  {
    date: "2024 to 2026",
    title: "MSc Data Analytics and Computational Science",
    org: "Digital University Kerala. CGPA 7.89 / 10",
    text: "Coursework across data analytics, machine learning, computational methods, AI and data-driven decision making."
  },
  {
    date: "2020 to 2023",
    title: "BSc Physics Instrumentation",
    org: "Mahatma Gandhi University",
    text: "Relevant coursework: Python programming, data analysis, instrumentation systems and microprocessors."
  }
];

const CREDENTIALS = [
  ["AI Fluency: Framework and Foundations", "Anthropic. Human-AI collaboration, responsible AI and AI evaluation."],
  ["Claude 101", "Anthropic. Claude fundamentals, prompt engineering and AI workflows."],
  ["Google Data Analytics Professional Certificate", "Google. The full analytics process from data cleaning to reporting."],
  ["Machine Learning and Deep Learning Specialization", "Core ML theory, model architectures and applied training."],
  ["Advanced SQL for Data Analysis", "Joins, window functions and query optimization."],
  ["Introduction to Git and GitHub", "Version control and GitHub workflow."]
];

/* ============================================================
   Rendering code. You normally do not need to edit below here.
   ============================================================ */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  PROJECTS.forEach((p) => {
    const card = el("article", "project" + (p.flagship ? " flagship" : ""));
    if (window.VISUALS && VISUALS[p.id]) {
      const v = el("div", "project-visual");
      v.innerHTML = VISUALS[p.id];
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const sv = v.querySelector("svg");
        if (sv && sv.pauseAnimations) sv.pauseAnimations();
      }
      card.appendChild(v);
    }
    card.appendChild(el("p", "project-type", p.type));
    card.appendChild(el("h3", "", p.title));
    card.appendChild(el("p", "", p.description));
    if (p.metrics && p.metrics.length) {
      const m = el("div", "project-metrics");
      p.metrics.forEach((x) => {
        const d = el("div");
        d.appendChild(el("strong", "", x.value));
        d.appendChild(document.createTextNode(x.label));
        m.appendChild(d);
      });
      card.appendChild(m);
    }
    const stack = el("ul", "stack");
    p.stack.forEach((s) => stack.appendChild(el("li", "", s)));
    card.appendChild(stack);
    if (p.note) card.appendChild(el("p", "project-note", p.note));
    if (p.links && p.links.length) {
      const links = el("div", "project-links");
      p.links.forEach((l) => {
        const a = el("a", "", l.label);
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        links.appendChild(a);
      });
      card.appendChild(links);
    }
    grid.appendChild(card);
  });
}

function renderSkills() {
  const list = document.getElementById("skill-list");
  SKILLS.forEach(([name, items]) => {
    const row = el("div", "skill-row");
    row.appendChild(el("dt", "", name));
    row.appendChild(el("dd", "", items));
    list.appendChild(row);
  });
}

function renderJourney() {
  const ol = document.getElementById("timeline");
  JOURNEY.forEach((j) => {
    const li = el("li");
    li.appendChild(el("p", "tl-date", j.date));
    li.appendChild(el("h3", "", j.title));
    li.appendChild(el("p", "tl-org", j.org));
    if (j.text) li.appendChild(el("p", "", j.text));
    if (j.bullets) {
      const ul = el("ul");
      j.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      li.appendChild(ul);
    }
    ol.appendChild(li);
  });
}

function renderCredentials() {
  const ul = document.getElementById("cred-list");
  CREDENTIALS.forEach(([title, text]) => {
    const li = el("li");
    li.appendChild(el("strong", "", title));
    li.appendChild(el("span", "", text));
    ul.appendChild(li);
  });
}

/* Hero network graph: node size = number of connections */
function startGraph() {
  const canvas = document.getElementById("graph");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, nodes = [], edges = [];
  const mouse = { x: -999, y: -999 };

  function seeded(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  function build() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rnd = seeded(42);
    const count = w < 500 ? 34 : 46;
    nodes = Array.from({ length: count }, () => ({
      x: 30 + rnd() * (w - 60), y: 30 + rnd() * (h - 60),
      vx: (rnd() - 0.5) * 0.25, vy: (rnd() - 0.5) * 0.25, deg: 0
    }));
    edges = [];
    const maxLen = Math.min(w, h) * 0.3;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < maxLen) {
          edges.push([i, j]); nodes[i].deg++; nodes[j].deg++;
        }
      }
    }
    const top = [...nodes].sort((a, b) => b.deg - a.deg).slice(0, 4);
    nodes.forEach((n) => { n.hub = top.includes(n); });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    let near = -1, best = 90;
    nodes.forEach((n, i) => {
      const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (d < best) { best = d; near = i; }
    });
    edges.forEach(([a, b]) => {
      const active = a === near || b === near;
      ctx.strokeStyle = active ? "rgba(255,107,44,0.95)" : "rgba(159,176,207,0.28)";
      ctx.lineWidth = active ? 1.8 : 1;
      ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
    });
    nodes.forEach((n, i) => {
      const linked = near >= 0 && (i === near || edges.some(([a, b]) => (a === near && b === i) || (b === near && a === i)));
      ctx.fillStyle = n.hub || linked ? "#ff6b2c" : "#6f8cff";
      ctx.beginPath(); ctx.arc(n.x, n.y, 3 + n.deg * 0.9, 0, Math.PI * 2); ctx.fill();
    });
  }

  function tick() {
    nodes.forEach((n) => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 20 || n.x > w - 20) n.vx *= -1;
      if (n.y < 20 || n.y > h - 20) n.vy *= -1;
    });
    draw();
    requestAnimationFrame(tick);
  }

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (reduce) draw();
  });
  canvas.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; if (reduce) draw(); });
  window.addEventListener("resize", () => { build(); if (reduce) draw(); });

  build();
  if (reduce) draw(); else tick();
}

renderProjects();
startGraph();
document.getElementById("year").textContent = new Date().getFullYear();
