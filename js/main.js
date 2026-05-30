// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar: add .scrolled class on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll-in animations via IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .review-card, .about-stat-card, .contact-form, .about-text').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Contact form: handle Formspree submission
const form = document.getElementById('contactForm');
form.addEventListener('submit', async (e) => {
  const action = form.getAttribute('action');
  if (action.includes('YOUR_FORM_ID')) {
    e.preventDefault();
    alert('To receive form submissions, sign up at formspree.io and replace YOUR_FORM_ID in the form action.');
    return;
  }
  // If real form ID is set, let Formspree handle it normally (no preventDefault)
});
