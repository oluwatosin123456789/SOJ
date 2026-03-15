/* ============================================
   MAIN.JS — Portfolio Interactivity
   Clean, minimal — no particle effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- DOM References ---- */
  const header    = document.getElementById('header');
  const navMenu   = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose  = document.getElementById('nav-close');
  const navLinks  = document.querySelectorAll('.nav__link');

  /* ---- Mobile menu overlay ---- */
  const overlay = document.createElement('div');
  overlay.classList.add('menu-overlay');
  document.body.appendChild(overlay);

  /* ---- Open Mobile Menu ---- */
  function openMenu() {
    navMenu.classList.add('show-menu');
    navToggle.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    navLinks.forEach((link, i) => {
      link.style.transitionDelay = `${0.04 * (i + 1)}s`;
    });
  }

  /* ---- Close Mobile Menu ---- */
  function closeMenu() {
    navMenu.classList.remove('show-menu');
    navToggle.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';

    navLinks.forEach(link => {
      link.style.transitionDelay = '0s';
    });
  }

  if (navToggle) navToggle.addEventListener('click', openMenu);
  if (navClose)  navClose.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ---- Header scroll effect ---- */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');

  function highlightNavOnScroll() {
    const scrollY = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop    = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId     = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  /* ---- Escape key closes menu ---- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
      closeMenu();
    }
  });

  /* ---- Dynamic copyright year ---- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---- Contact Form — Web3Forms ---- */
  const contactForm = document.getElementById('contact-form');
  const formStatus  = document.getElementById('form-status');
  const formSubmit  = document.getElementById('form-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Update button state
      const btnText = formSubmit.querySelector('span');
      const originalText = btnText.textContent;
      btnText.textContent = 'Sending...';
      formSubmit.disabled = true;
      formSubmit.style.opacity = '0.7';

      // Clear previous status
      formStatus.textContent = '';
      formStatus.className = 'form__status';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });

        const result = await response.json();

        if (result.success) {
          formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
          formStatus.classList.add('form__status--success');
          contactForm.reset();
        } else {
          formStatus.textContent = '✗ Something went wrong. Please try again or email me directly.';
          formStatus.classList.add('form__status--error');
        }
      } catch (error) {
        formStatus.textContent = '✗ Network error. Please check your connection and try again.';
        formStatus.classList.add('form__status--error');
      }

      // Restore button
      btnText.textContent = originalText;
      formSubmit.disabled = false;
      formSubmit.style.opacity = '1';

      // Auto-hide status after 6s
      setTimeout(() => {
        formStatus.style.opacity = '0';
        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form__status';
          formStatus.style.opacity = '';
        }, 400);
      }, 6000);
    });
  }

});
