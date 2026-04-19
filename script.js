
// ================= DATA FOR TABS =================

const data = {
  company: {
    title: "Our Company",
    text: "BizMind AI is a powerful SaaS platform designed to help businesses make intelligent decisions using artificial intelligence.",
    stats: ["10K+", "95%", "24/7"],
    aiTitle: "Why Businesses Trust Us",
    aiText: "We help companies automate workflows, reduce costs, and improve decision-making using AI-powered analytics."
  },

  mission: {
    title: "Our Mission",
    text: "To empower every business with AI-driven automation that improves productivity and reduces manual effort.",
    stats: ["5K+", "98%", "24/7"],
    aiTitle: "What We Aim For",
    aiText: "We aim to simplify business intelligence so even small companies can use enterprise-level AI tools."
  },

  vision: {
    title: "Our Vision",
    text: "To build a future where every business operates intelligently using AI automation systems.",
    stats: ["50K+", "99%", "Always"],
    aiTitle: "Future of BizMind AI",
    aiText: "We envision a world where AI becomes the core engine behind every successful business decision."
  }
};

// ================= ELEMENTS =================

const tabs = document.querySelectorAll(".tab-btn");

const tabTitle = document.getElementById("tabTitle");
const tabText = document.getElementById("tabText");

const stat1 = document.getElementById("stat1");
const stat2 = document.getElementById("stat2");
const stat3 = document.getElementById("stat3");

const aiTitle = document.getElementById("aiTitle");
const aiText = document.getElementById("aiText");

// ================= TAB SWITCH =================

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const type = tab.dataset.type;
    const content = data[type];

    // update main content
    tabTitle.innerText = content.title;
    tabText.innerText = content.text;

    // update AI side panel
    aiTitle.innerText = content.aiTitle;
    aiText.innerText = content.aiText;

    // update stats
    stat1.innerText = content.stats[0];
    stat2.innerText = content.stats[1];
    stat3.innerText = content.stats[2];

  });
});
// ================= AI SERVICE DATA =================

const services = {
  sales: {
    title: "AI Sales Prediction Engine",
    text: "Python ML models analyze your sales history and predict future revenue trends with high accuracy.",
    kpi1: "+32%",
    kpi2: "94%",
    kpi3: "Real-time"
  },

  customer: {
    title: "Customer Intelligence System",
    text: "AI segments your customers, detects churn risk, and identifies high-value buyers automatically.",
    kpi1: "+18%",
    kpi2: "91%",
    kpi3: "Live"
  },

  inventory: {
    title: "Inventory Optimization AI",
    text: "Predicts stock demand and prevents overstock or shortages using smart forecasting models.",
    kpi1: "+25%",
    kpi2: "96%",
    kpi3: "Auto"
  },

  automation: {
    title: "Business Automation Engine",
    text: "Automates repetitive business tasks and improves productivity using AI workflow systems.",
    kpi1: "+40%",
    kpi2: "89%",
    kpi3: "24/7"
  },

  analytics: {
    title: "Smart Analytics Dashboard",
    text: "Real-time dashboards powered by AI to help executives make faster and better decisions.",
    kpi1: "+28%",
    kpi2: "93%",
    kpi3: "Live"
  },

  assistant: {
    title: "AI Business Assistant",
    text: "Ask anything about your business and get instant AI-powered insights and recommendations.",
    kpi1: "Instant",
    kpi2: "98%",
    kpi3: "AI Chat"
  }
};

// ================= ELEMENTS =================

const cards = document.querySelectorAll(".service-card");

const title = document.getElementById("aiTitle");
const text = document.getElementById("aiText");

const kpi1 = document.getElementById("kpi1");
const kpi2 = document.getElementById("kpi2");
const kpi3 = document.getElementById("kpi3");

// ================= CLICK ENGINE =================

cards.forEach(card => {

  card.addEventListener("click", () => {

    // remove active
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    const data = services[card.dataset.service];

    // update AI panel
    title.innerText = data.title;
    text.innerText = data.text;

    // update KPIs
    kpi1.innerText = data.kpi1;
    kpi2.innerText = data.kpi2;
    kpi3.innerText = data.kpi3;

  });

});