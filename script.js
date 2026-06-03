const LEADS_KEY = "connect_test_leads";

function readLeads() {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLead(lead) {
  const leads = readLeads();
  leads.push(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}

function setFeedback(text, type) {
  const feedbackEl = document.querySelector("#form-feedback");
  if (!feedbackEl) return;
  feedbackEl.textContent = text;
  feedbackEl.className = `form-feedback ${type}`;
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const name = (data.get("name") || "").toString().trim();
  const email = (data.get("email") || "").toString().trim();
  const company = (data.get("company") || "").toString().trim();
  const interest = (data.get("interest") || "").toString().trim();

  if (!name || !email || !company || !interest) {
    setFeedback("Please fill in all fields and choose one option.", "error");
    return;
  }

  const lead = {
    name,
    email,
    company,
    interest,
    createdAt: new Date().toISOString(),
  };

  saveLead(lead);
  form.reset();

  setFeedback("Thanks! Your interest has been recorded for our pilot.", "success");

  // Demo logging so results are visible during tests without backend wiring.
  console.log("[Connect lead captured]", lead);
}

function init() {
  const yearEl = document.querySelector("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.querySelector("#waitlist-form");
  if (form) form.addEventListener("submit", handleSubmit);
}

document.addEventListener("DOMContentLoaded", init);
