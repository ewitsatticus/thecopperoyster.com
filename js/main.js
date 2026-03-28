/* ============================================
   The Copper Oyster — Main JS
   ============================================ */

(function () {
  'use strict';

  // --- Mobile Nav Toggle ---
  const toggle = document.querySelector('.nav__toggle');
  const navLinks = document.querySelector('.nav__links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Nav Shadow on Scroll ---
  const nav = document.querySelector('.nav');

  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  // --- Form Validation & Submission ---
  const form = document.getElementById('inquiry-form');
  const successMsg = document.getElementById('form-success');

  if (form && successMsg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous errors
      form.querySelectorAll('.form__group').forEach(function (group) {
        group.classList.remove('has-error');
      });

      var valid = true;
      var required = form.querySelectorAll('[required]');

      required.forEach(function (field) {
        var group = field.closest('.form__group');
        if (!field.value.trim()) {
          group.classList.add('has-error');
          valid = false;
        }
        // Basic email check
        if (field.type === 'email' && field.value.trim()) {
          var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(field.value.trim())) {
            group.classList.add('has-error');
            valid = false;
          }
        }
      });

      if (!valid) return;

      // Submit via Formspree
      var data = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          form.style.display = 'none';
          successMsg.classList.add('visible');
        } else {
          alert('Something went wrong. Please try again or email us directly.');
        }
      }).catch(function () {
        alert('Something went wrong. Please check your connection and try again.');
      });
    });
  }
})();
