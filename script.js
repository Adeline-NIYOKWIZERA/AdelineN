const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

const signupCard = document.querySelector(".signup-card");
signupCard.querySelector(".signup-close").addEventListener("click", () => {
  signupCard.classList.add("is-dismissed");
});

document.querySelector("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get("email").toString().trim();
  const subject = encodeURIComponent("Please keep me updated");
  const body = encodeURIComponent(`Please add ${email} to your update list.`);
  document.querySelector("#signup-status").textContent = "Your email app will open so you can send this request.";
  window.location.href = `mailto:adelineniyokwizera20@gmail.com?subject=${subject}&body=${body}`;
});

const contactToggle = document.querySelector("#contact-toggle");
const contactForm = document.querySelector("#contact-form");
const contactToggleLabel = contactToggle.querySelector(".contact-toggle-label");
const contactToggleIcon = contactToggle.querySelector(".contact-toggle-icon");

contactToggle.addEventListener("click", () => {
  const isExpanded = contactToggle.getAttribute("aria-expanded") === "true";
  contactToggle.setAttribute("aria-expanded", String(!isExpanded));
  contactForm.hidden = isExpanded;
  contactToggleLabel.textContent = isExpanded ? "Reach out to me" : "Close message form";
  contactToggleIcon.textContent = isExpanded ? "↗" : "×";

  if (!isExpanded) {
    document.querySelector("#contact-name").focus();
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = formData.get("name").toString().trim();
  const email = formData.get("email").toString().trim();
  const subject = formData.get("subject").toString().trim();
  const message = formData.get("message").toString().trim();
  const emailSubject = encodeURIComponent(`Portfolio message: ${subject}`);
  const emailBody = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);

  document.querySelector("#contact-status").textContent =
    "Your email app should open with the message ready. Review it and press Send; if it doesn’t open, email adelineniyokwizera20@gmail.com.";
  window.location.href = `mailto:adelineniyokwizera20@gmail.com?subject=${emailSubject}&body=${emailBody}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
