'use strict';

/* ---------- Mobile menu (MDN: aria-expanded) ---------- */
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.getElementById('primary-nav');

function setMenu(open) {
    primaryNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

// Close the menu after choosing a link, or when Escape is pressed
primaryNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

/* ---------- Highlight the current section in the nav (MDN: IntersectionObserver) ---------- */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

/* ---------- Portfolio filter ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((btn) => {
            const isActive = btn === button;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        projects.forEach((project) => {
            project.hidden = !(filter === 'all' || project.dataset.category === filter);
        });
    });
});

/* ---------- Contact form (MDN: Constraint Validation API) ---------- */
const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('form-status');

function validateField(field) {
    const error = document.getElementById(`${field.id}-error`);
    let message = '';

    if (field.validity.valueMissing) {
        message = 'This field is required.';
    } else if (field.validity.typeMismatch) {
        message = 'Please enter a valid email address.';
    } else if (field.validity.tooShort) {
        message = `Please enter at least ${field.minLength} characters.`;
    }

    error.textContent = message;
    field.setAttribute('aria-invalid', String(message !== ''));
    return message === '';
}

form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [...form.querySelectorAll('input, textarea')];
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
        statusMessage.textContent = '';
        fields.find((f) => f.getAttribute('aria-invalid') === 'true').focus();
        return;
    }

    // Demo behaviour: there is no server yet. Replace this with a
    // fetch() call to your form service (e.g. Formspree, Netlify Forms).
    statusMessage.textContent = 'Thanks! Your message is ready to send (demo only, no server connected yet).';
    form.reset();
});

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
