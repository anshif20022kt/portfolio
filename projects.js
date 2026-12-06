/* EDIT THIS FILE to change your projects. Order here = order on the site. */
const PROJECTS = [
  {
    id: "mobilityos",
    flagship: true,
    type: "Enterprise full-stack platform with AI",
    title: "MOBILITYOS UAE",
    description:
      "A multi-company, multi-branch platform for UAE mobility groups covering fleet, rentals, CRM, finance, HR, document OCR and n8n automation. It includes 6 AI agents, 3 ML models, an Arabic/English interface and role-based security checked with 227 audit probes.",
    metrics: [],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "LangGraph", "scikit-learn", "Docker"],
    note: "Hosted on free tiers, so the first load can take up to a minute.",
    links: [
      { label: "Live demo", url: "https://mobilityos-uae.anshif.workers.dev" },
      { label: "Source code", url: "https://github.com/anshif20022kt/mobilityos-uae" }
    ]
  },
  {
    id: "gulfpharmaos",
    flagship: true,
    type: "Full-stack app with machine learning",
    title: "GulfPharmaOS",
    description:
      "A pharma logistics dashboard that predicts shipment delays. A FastAPI backend serves the ML delay model, and the React dashboard shows predictions, prediction history, batch CSV uploads and analytics comparisons.",
    metrics: [],
    stack: ["FastAPI", "SQLAlchemy", "React", "Vite", "Tailwind CSS", "ML delay model"],
    note: "Hosted on a free tier, so the first load can take about 30 seconds.",
    links: [
      { label: "Live demo", url: "https://gulfpharmaos.onrender.com" },
      { label: "Source code", url: "https://github.com/anshif20022kt/gulfpharmaos" }
    ]
  },
  {
    id: "nexusai",
    flagship: true,
    type: "Analytics dashboard",
    title: "NexusAI UAE",
    description:
      "An analytics dashboard that turns Odoo business data into interactive Streamlit views.",
    metrics: [],
    stack: ["Odoo", "Streamlit", "Python"],
    links: [
      { label: "Live demo", url: "https://nexusai-uae.streamlit.app" },
      { label: "Source code", url: "https://github.com/anshif20022kt/NexusAI" }
    ]
  },
  {
    id: "saasp",
    type: "AI and graph analytics",
    title: "SAASP Influence Analyzer",
    description:
      "An AI-assisted analytics framework that combines graph algorithms and machine learning to find influential nodes in complex networks and support decisions.",
    metrics: [{ value: "91.5%", label: "accuracy" }, { value: "0.877", label: "ROC-AUC" }],
    stack: ["Python", "NetworkX", "Streamlit", "Scikit-Learn", "Plotly"],
    links: [
      { label: "Live demo", url: "https://influential-node-detection-in-complex.onrender.com" },
      { label: "Source code", url: "https://github.com/anshif20022kt/Influential-Node-Detection-in-Complex-Networks" }
    ]
  },
  {
    id: "ecg",
    type: "Deep learning",
    title: "ECG-Based Human Activity Classification",
    description:
      "Machine learning and deep learning pipelines that classify activity from ECG signals, with automated preprocessing, feature engineering and evaluation.",
    metrics: [{ value: "5", label: "activities classified" }, { value: "2", label: "model approaches" }],
    stack: ["TensorFlow", "Keras", "MobileNetV2", "Random Forest", "NeuroKit2"],
    links: [
      { label: "Live demo", url: "https://ecg-human-activity-classification-gtj9h7vde7cfwwc7xxj2dt.streamlit.app" },
      { label: "Source code", url: "https://github.com/anshif20022kt/ECG-Human-Activity-Classification" }
    ]
  },
  {
    id: "sentiment",
    type: "Graph learning and NLP",
    title: "Sentiment-Aware Competitive Graph Diffusion",
    description:
      "A diffusion framework for negative information control that combines trust computation, network analysis and temporal graph learning. Team project, one of four contributors.",
    metrics: [{ value: "70-75%", label: "paper-reported accuracy" }],
    stack: ["Python", "NetworkX", "TextBlob", "EvolveGCN"],
    links: [{ label: "Source code", url: "https://github.com/anshif20022kt/sentiment-aware-graph-diffusion" }]
  },
  {
    id: "noise",
    type: "Time series",
    title: "Noise Reduction in Chaotic Time Series",
    description:
      "Gradient descent for nonlinear signal denoising that keeps the attractor geometry intact. Team project, one of six contributors.",
    metrics: [{ value: "24x", label: "dynamic error reduction" }, { value: "2.77x", label: "true error reduction" }],
    stack: ["Python", "NumPy", "Gradient Descent"],
    links: [{ label: "Source code", url: "https://github.com/anshif20022kt/Noise-Reduction-" }]
  }
];
