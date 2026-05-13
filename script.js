// ===== Lumina Dental — interactions =====

// Sticky navbar shadow on scroll
const navbar = document.getElementById("navbar");
const onScroll = () => {
  if (window.scrollY > 12) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open")),
  );

// Scroll reveal using IntersectionObserver
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Contact form (placeholder — wire up to n8n webhook later)
const form = document.getElementById('appointmentForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const res = await fetch(
      'https://1524-747.n8nbysnbd.top/webhook-test/7bb7b605-9e54-4d9f-9d1c-faa4042bdd3e',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }
    );

    if (res.ok) {
      statusEl.textContent = 'Appointment booked successfully!';
      statusEl.style.color = 'green';
      form.reset();
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    statusEl.textContent = 'Something went wrong. Please try again.';
    statusEl.style.color = 'red';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Book Appointment';
  }
});
// script.js

const cards = document.querySelectorAll(".pricing-card");

cards.forEach((card) => {

  card.addEventListener("mouseenter", () => {
    card.style.transition = "0.35s ease";
  });

});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
