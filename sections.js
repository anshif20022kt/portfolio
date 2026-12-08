/* Education, skills, experience, certifications, icons and the contact form. EDIT the lists below to change content. */
const EDUCATION = [
  {
    icon: "cap", tag: "2024 to 2026", title: "MSc Data Analytics and Computational Science",
    org: "Digital University Kerala",
    note: "Machine learning, data analytics and computational methods. CGPA 7.89 / 10."
  },
  {
    icon: "atom", tag: "2020 to 2023", title: "BSc Physics Instrumentation",
    org: "Mahatma Gandhi University",
    note: "Python, microprocessors, instrumentation and data analysis."
  },
  {
    icon: "megaphone", tag: "NSDC-certified", title: "Certificate in Digital Marketing & Graphic Design",
    org: "DDU-GKY, Ministry of Rural Development, Govt. of India",
    note: "Digital marketing, social media management, SEO fundamentals and graphic design. Selected for placement as Social Media Executive at Intimate Multi Plast Pvt. Ltd."
  }
];

const SKILL_CARDS = [
  { icon: "code", title: "Programming", items: ["Python", "SQL", "C"] },
  { icon: "cpu", title: "Machine Learning", items: ["Scikit-Learn", "TensorFlow", "Keras", "PyTorch", "Random Forest", "MobileNetV2"] },
  { icon: "layers", title: "Deep Learning and NLP", items: ["Deep Learning", "NLP", "Sentiment Analysis", "Graph Neural Networks", "EvolveGCN"] },
  { icon: "network", title: "Graph Analytics", items: ["NetworkX", "Graph Theory", "Social Network Analysis", "Centrality Measures", "SIR Simulation"] },
  { icon: "sparkles", title: "AI and LLMs", items: ["Prompt Engineering", "AI Evaluation", "Human-in-the-loop AI", "Claude", "ChatGPT", "Gemini"] },
  { icon: "database", title: "Data Analysis", items: ["Pandas", "NumPy", "Statistical Analysis", "Feature Engineering", "EDA"] },
  { icon: "chart", title: "Data Visualization", items: ["Power BI", "Plotly", "Matplotlib", "Seaborn", "Streamlit"] },
  { icon: "terminal", title: "Web and APIs", items: ["FastAPI", "React", "Vite", "Tailwind CSS", "SQLAlchemy"] },
  { icon: "branch", title: "Databases and Tools", items: ["MySQL", "PostgreSQL", "Git", "GitHub", "VS Code", "Jupyter Notebook"] }
];

const EXPERIENCE = [
  {
    icon: "briefcase", tag: "Nov 2025 to Nov 2026, 12-month internship", title: "Data Analyst and AI/ML Intern", org: "Brancy Software Solution, Kerala (brancysolution.in)",
    bullets: [
      "Worked on data analysis and data processing with Python.",
      "Built and developed machine learning and AI-based solutions.",
      "Interpreted data and created visualizations to share findings.",
      "Contributed to technical project development and the implementation of AI/ML solutions."
    ]
  },
  {
    icon: "briefcase", tag: "Jan 2024 to Oct 2024, 10-month role", title: "Social Media Executive", org: "Green Worms, Kerala (greenworms.org)",
    bullets: [
      "Managed and updated the company's social media channels.",
      "Created and scheduled content and posts.",
      "Tracked engagement and reported on page performance."
    ]
  }
];

const CERTS = [
  { icon: "award", title: "Google Data Analytics Professional Certificate", note: "Google. The full analytics process from data cleaning to reporting." },
  { icon: "sparkles", title: "AI Fluency: Framework and Foundations", note: "Anthropic. Human-AI collaboration, responsible AI and AI evaluation." },
  { icon: "cpu", title: "Claude 101", note: "Anthropic. Claude fundamentals, prompt engineering and AI workflows." },
  { icon: "layers", title: "Machine Learning and Deep Learning Specialization", note: "Core ML theory, model architectures and applied training." },
  { icon: "database", title: "Advanced SQL for Data Analysis", note: "Joins, window functions and query optimization." },
  { icon: "branch", title: "Introduction to Git and GitHub", note: "Version control and GitHub workflow." }
];

/* ---- Icons (24x24 line icons) ---- */
const ICONS = {
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  network: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><circle cx="12" cy="13" r="2.2"/><path d="M12 7.2v3.6M10.4 14.4L6.6 17.4M13.6 14.4l3.8 3"/>',
  sparkles: '<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 10l3 2-3 2M12 15h6"/>',
  branch: '<circle cx="6" cy="5" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 7.4v9.2M18 11.4c0 4-6 3-12 5.2"/>',
  cap: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M2 13h20"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
  megaphone: '<path d="M3 11v2a1 1 0 001 1h2l7 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M16 9a4 4 0 010 6M19 7a7 7 0 010 10"/>',
  atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'
};

function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function icon(name) {
  var s = el("span", "ico");
  s.dataset.ico = name;
  return s;
}

function renderEducation() {
  var box = document.getElementById("edu-list");
  EDUCATION.forEach(function (e) {
    var c = el("article", "card edu-card"), body = el("div");
    c.appendChild(icon(e.icon));
    body.appendChild(el("p", "tag", e.tag));
    body.appendChild(el("h3", "", e.title));
    body.appendChild(el("p", "org", e.org));
    body.appendChild(el("p", "note", e.note));
    c.appendChild(body);
    box.appendChild(c);
  });
}

function renderSkillCards() {
  var grid = document.getElementById("skill-grid");
  SKILL_CARDS.forEach(function (s) {
    var c = el("article", "card"), head = el("div", "card-head"), ul = el("ul", "chips");
    head.appendChild(icon(s.icon));
    head.appendChild(el("h3", "", s.title));
    s.items.forEach(function (i) { ul.appendChild(el("li", "", i)); });
    c.appendChild(head);
    c.appendChild(ul);
    grid.appendChild(c);
  });
}

function renderExperience() {
  var box = document.getElementById("exp-list");
  EXPERIENCE.forEach(function (e) {
    var c = el("article", "card edu-card"), body = el("div"), ul = el("ul", "bullets");
    c.appendChild(icon(e.icon));
    body.appendChild(el("p", "tag", e.tag));
    body.appendChild(el("h3", "", e.title));
    body.appendChild(el("p", "org", e.org));
    e.bullets.forEach(function (b) { ul.appendChild(el("li", "", b)); });
    body.appendChild(ul);
    c.appendChild(body);
    box.appendChild(c);
  });
}

function renderCerts() {
  var grid = document.getElementById("cert-grid");
  CERTS.forEach(function (x) {
    var c = el("article", "card"), head = el("div", "card-head");
    head.appendChild(icon(x.icon));
    head.appendChild(el("h3", "", x.title));
    c.appendChild(head);
    c.appendChild(el("p", "note", x.note));
    grid.appendChild(c);
  });
}

function hydrateIcons() {
  document.querySelectorAll(".ico[data-ico]").forEach(function (n, i) {
    var svg = ICONS[n.dataset.ico];
    if (svg) n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + svg + "</svg>";
    n.style.setProperty("--d", (i % 7) * 0.5 + "s");
  });
}

function setupContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var btn = form.querySelector("button[type=submit]");
  var defaultBtnHtml = btn.innerHTML;
  var recipient = form.dataset.to || "muhammedanshifayyob@gmail.com";

  function say(text, cls) {
    status.textContent = text;
    status.className = "form-status " + (cls || "");
  }

  function setError() {
    status.className = "form-status err";
    status.textContent = "Could not send message right now. Please email me directly at ";
    var link = document.createElement("a");
    link.href = "mailto:" + recipient;
    link.textContent = recipient;
    link.style.color = "inherit";
    link.style.textDecoration = "underline";
    status.appendChild(link);
    status.appendChild(document.createTextNode("."));
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements._honey && form.elements._honey.value) return;
    if (!form.reportValidity()) return;

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    if (!name || !email || !message) {
      say("Please fill out your name, email, and message.", "err");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending...";
    say("Sending...", "");

    fetch("https://formsubmit.co/ajax/" + recipient, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _subject: "New portfolio message from " + name,
        _template: "table",
        _captcha: "false",
        _honey: ""
      })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (j) {
        if (j && (j.success === false || j.success === "false")) {
          throw new Error(j.message || "failed");
        }
        form.reset();
        say("Message sent. I'll get back to you soon.", "ok");
      })
      .catch(function () {
        setError();
      })
      .then(function () {
        btn.disabled = false;
        btn.innerHTML = defaultBtnHtml;
      });
  });
}

renderEducation();
renderSkillCards();
renderExperience();
renderCerts();
hydrateIcons();
setupContactForm();
