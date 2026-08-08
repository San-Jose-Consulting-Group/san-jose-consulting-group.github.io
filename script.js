const clubEmail = "sjconsultinggroup@sjsu.edu";

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  siteNav?.classList.toggle("is-open");
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navToggle?.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

const form = document.querySelector("[data-apply-form]");
const note = document.querySelector("[data-form-note]");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Client project application: ${data.get("organization")}`;
  const body = [
    "San Jose Consulting Group client application",
    "",
    `Organization: ${data.get("organization")}`,
    `Contact name: ${data.get("name")}`,
    `Contact email: ${data.get("email")}`,
    `Project type: ${data.get("projectType")}`,
    `Timeline: ${data.get("timeline") || "Not specified"}`,
    `Website/LinkedIn: ${data.get("website") || "Not provided"}`,
    "",
    "Project challenge:",
    data.get("challenge"),
  ].join("\n");

  const mailto = `mailto:${clubEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;

  if (note) {
    note.textContent = `Opening an email draft to ${clubEmail}.`;
  }
});
