// ====== Settings: change your email here ======
const MY_EMAIL = "your.email@example.com";

const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");

// Navbar background on scroll
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("show");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
links.forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("show");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Highlight the nav link of the section on screen
const sections = document.querySelectorAll("main section[id]");
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Reveal sections (and animate skill bars) when scrolled into view
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        reveal.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".section").forEach((s) => reveal.observe(s));

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  status.hidden = false;
  form.reset();
  setTimeout(() => (status.hidden = true), 5000);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
