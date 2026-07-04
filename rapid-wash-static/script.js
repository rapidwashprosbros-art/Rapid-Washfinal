/* ============================================================
   Rapid Wash — script.js
   Plain vanilla JS. No build step required.
   ============================================================ */

/* ----------------------------------------------------------
   1. Sticky header shadow on scroll
   ---------------------------------------------------------- */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

/* ----------------------------------------------------------
   2. Mobile menu toggle — closes on nav-link click
   ---------------------------------------------------------- */
const menuBtn    = document.getElementById('menu-btn');
const menuClose  = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openMenu() {
  mobileMenu.classList.remove('menu-hidden');
  mobileMenu.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded', 'true');
}
function closeMenu() {
  mobileMenu.classList.remove('menu-open');
  mobileMenu.classList.add('menu-hidden');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('menu-open');
  isOpen ? closeMenu() : openMenu();
});
if (menuClose) menuClose.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

/* ----------------------------------------------------------
   3. Scroll-triggered entrance animations (replaces Framer Motion)
   ---------------------------------------------------------- */
const animEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
animEls.forEach(el => observer.observe(el));

/* ----------------------------------------------------------
   4. Quote form — plain JS with success state
   ---------------------------------------------------------- */
const quoteForm    = document.getElementById('quote-form');
const formWrapper  = document.getElementById('form-wrapper');
const successState = document.getElementById('form-success');
const sendAnother  = document.getElementById('send-another');

if (quoteForm) {
  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll('.field-error').forEach(el => el.textContent = '');

    const data = Object.fromEntries(new FormData(quoteForm));
    const errors = validateForm(data);

    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, msg]) => {
        const errEl = document.getElementById(`${field}-error`);
        if (errEl) errEl.textContent = msg;
      });
      return;
    }

    const submitBtn = quoteForm.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    // -------------------------------------------------------
    // TO CONNECT A REAL BACKEND:
    //
    // Option A — Formspree (free tier: 50 submissions/month):
    //   1. Create a form at https://formspree.io
    //   2. Replace the fetch URL below with your Formspree endpoint:
    //      e.g. 'https://formspree.io/f/YOUR_FORM_ID'
    //   3. Remove the "await fakeDelay()" line.
    //
    // Option B — EmailJS (free tier: 200 emails/month):
    //   1. Sign up at https://www.emailjs.com
    //   2. Add their SDK script tag to index.html
    //   3. Replace the fetch block below with:
    //      emailjs.send('SERVICE_ID', 'TEMPLATE_ID', data)
    //
    // Option C — Replit API backend (already built):
    //   Use the existing artifacts/api-server POST /api/leads endpoint.
    //   Uncomment and update the fetch below.
    // -------------------------------------------------------

    try {
      // Simulated submit — replace with your real endpoint:
      await fakeDelay(800);

      // Real Formspree example (uncomment + add your ID):
      // const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      //   method: 'POST',
      //   headers: { 'Accept': 'application/json' },
      //   body: new FormData(quoteForm),
      // });
      // if (!res.ok) throw new Error('Submission failed');

      formWrapper.style.display = 'none';
      successState.style.display = 'block';
      quoteForm.reset();
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Get My Free Quote';
      alert('Something went wrong. Please call us at (629) 301-1813.');
    }
  });
}

if (sendAnother) {
  sendAnother.addEventListener('click', () => {
    successState.style.display = 'none';
    formWrapper.style.display = 'block';
    const submitBtn = quoteForm.querySelector('[type="submit"]');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Get My Free Quote';
  });
}

/* ----------------------------------------------------------
   5. Helpers
   ---------------------------------------------------------- */
function fakeDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function validateForm(data) {
  const errors = {};
  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Name is required';
  }
  const phoneDigits = (data.phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Valid phone number is required';
  }
  if (data.email && data.email.trim() !== '') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = 'Valid email address is required';
    }
  }
  if (!data.serviceNeeded) {
    errors.serviceNeeded = 'Please select a service';
  }
  return errors;
}

/* ----------------------------------------------------------
   6. Footer — current year
   ---------------------------------------------------------- */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
