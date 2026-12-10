/* =========================================================
   script.js - interactivity for the portfolio
   1. Mobile hamburger menu
   2. Footer year
   3. Contact form validation + sending (opens the visitor's email app)
   ========================================================= */

/* ---------- 1. Mobile menu ---------- */
const toggleButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggleButton && navLinks) {
  toggleButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

/* ---------- 2. Footer year ---------- */
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ---------- 3. Contact form ---------- */
const form = document.getElementById('contact-form');

if (form) {
  const status = document.getElementById('form-status');
  const fields = ['name', 'email', 'subject', 'message'];

  const messages = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    subject: 'Please enter a subject.',
    message: 'Please write a message (at least 10 characters).'
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const value = input.value.trim();
    let valid = value !== '';

    if (id === 'email') {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (id === 'message') {
      valid = value.length >= 10;
    }

    input.parentElement.classList.toggle('invalid', !valid);
    document.getElementById(id + '-error').textContent = valid ? '' : messages[id];
    return valid;
  }

  // clear an error as soon as the visitor fixes the field
  fields.forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
      if (document.getElementById(id).parentElement.classList.contains('invalid')) {
        validateField(id);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.className = 'form-status';

    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) {
      status.textContent = 'Please fix the highlighted fields.';
      status.classList.add('fail');
      return;
    }

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // This site has no server, so the message is sent through the visitor's email app.
    const body = `${message}\n\n- ${name} (${email})`;
    window.location.href =
      'mailto:jericryangamal@gmail.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    status.textContent = `Thank you, ${name}! Your email app should open with the message ready to send.`;
    form.reset();
  });

  form.addEventListener('reset', () => {
    fields.forEach((id) => {
      document.getElementById(id).parentElement.classList.remove('invalid');
      document.getElementById(id + '-error').textContent = '';
    });
    status.textContent = '';
  });
}
