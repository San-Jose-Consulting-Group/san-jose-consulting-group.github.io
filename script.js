const clubEmail = "sjsuconsulting@gmail.com";

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function setNavOpen(open) {
  navToggle?.setAttribute("aria-expanded", String(open));
  navToggle?.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  siteNav?.classList.toggle("is-open", open);
}

navToggle?.addEventListener("click", () => {
  setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setNavOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav?.classList.contains("is-open")) {
    setNavOpen(false);
    navToggle?.focus();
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

  // Not every visitor has a mail client wired up to mailto: links, so always
  // leave the address on screen rather than assuming the draft opened.
  if (note) {
    note.textContent = `Opening an email draft to ${clubEmail}. If nothing happens, email us directly at ${clubEmail}.`;
  }
});
