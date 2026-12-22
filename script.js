// 1. Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Dark / Light Mode Toggle (saves preference)
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 3. Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 4. Typing Effect for Documentation & GS Officer roles
const phrases = [
  "GS & SOP Compliance",
  "Financial Documentation",
  "University Admissions",
  "CoE & Visa File Audits"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedText = document.getElementById("typedText");

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typedText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// 5. Scroll Reveal Animation
const reveals = document.querySelectorAll(".reveal");

function checkReveal() {
  const triggerBottom = window.innerHeight * 0.88;
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", checkReveal);
checkReveal();

// 6. Contact Form Submission Feedback
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
  contactForm.reset();
});
