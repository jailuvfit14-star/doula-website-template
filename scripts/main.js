/* ========================================
   SOFT WOMB DOULA CARE - MAIN JAVASCRIPT
   Handles interactive behaviors for the website
   ======================================== */

// ========================================
// MOBILE NAVIGATION TOGGLE
// ========================================

document.addEventListener('DOMContentLoaded', function() {

  // Get hamburger button and nav menu
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    // Toggle mobile menu on click
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('mobile-active');
    });

    // Close mobile menu when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('mobile-active');
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navMenu.contains(event.target);
      const isClickOnHamburger = hamburger.contains(event.target);

      if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('mobile-active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('mobile-active');
      }
    });
  }

  // ========================================
  // HIGHLIGHT ACTIVE PAGE IN NAVIGATION
  // ========================================

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = document.querySelectorAll('.nav-menu a');

  navItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ========================================
  // FAQ ACCORDION
  // ========================================

  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      // Toggle active class on question
      this.classList.toggle('active');

      // Get the corresponding answer
      const answer = this.nextElementSibling;

      // Toggle active class on answer
      answer.classList.toggle('active');

      // Optional: Close other open FAQs (uncomment if you want accordion behavior)
      /*
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== this && otherQuestion.classList.contains('active')) {
          otherQuestion.classList.remove('active');
          otherQuestion.nextElementSibling.classList.remove('active');
        }
      });
      */
    });
  });

  // ========================================
  // CONTACT FORM VALIDATION
  // ========================================

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault(); // Prevent actual form submission

      // Reset previous error states
      const errorMessages = document.querySelectorAll('.error-message');
      errorMessages.forEach(msg => msg.classList.remove('show'));

      const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
      inputs.forEach(input => input.classList.remove('error'));

      // Validate form fields
      let isValid = true;

      // Name validation
      const nameInput = document.getElementById('name');
      if (!nameInput.value.trim()) {
        showError(nameInput, 'Please enter your name');
        isValid = false;
      }

      // Email validation
      const emailInput = document.getElementById('email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        showError(emailInput, 'Please enter your email');
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
      }

      // Preferred support validation
      const supportSelect = document.getElementById('support');
      if (!supportSelect.value) {
        showError(supportSelect, 'Please select a support option');
        isValid = false;
      }

      // Message validation
      const messageInput = document.getElementById('message');
      if (!messageInput.value.trim()) {
        showError(messageInput, 'Please enter a message');
        isValid = false;
      }

      // If form is valid, show success message
      if (isValid) {
        // Hide the form
        contactForm.style.display = 'none';

        // Show success message
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
          successMessage.classList.add('show');

          // Scroll to success message
          successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Optional: Reset form after a delay
        setTimeout(() => {
          contactForm.reset();
          // Uncomment to show form again after reset
          // contactForm.style.display = 'block';
          // successMessage.classList.remove('show');
        }, 3000);
      }
    });
  }

  // Helper function to show validation errors
  function showError(input, message) {
    input.classList.add('error');

    // Find or create error message element
    let errorMsg = input.parentElement.querySelector('.error-message');
    if (!errorMsg) {
      errorMsg = document.createElement('div');
      errorMsg.className = 'error-message';
      input.parentElement.appendChild(errorMsg);
    }

    errorMsg.textContent = message;
    errorMsg.classList.add('show');
  }

  // Clear error on input
  const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
  formInputs.forEach(input => {
    input.addEventListener('input', function() {
      this.classList.remove('error');
      const errorMsg = this.parentElement.querySelector('.error-message');
      if (errorMsg) {
        errorMsg.classList.remove('show');
      }
    });
  });

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================

  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      const href = this.getAttribute('href');

      // Only handle if it's not just "#"
      if (href !== '#' && href.length > 1) {
        event.preventDefault();

        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // ========================================
  // HANDLE CONTACT FORM QUERY PARAMETERS
  // (For linking to contact form with pre-selected package)
  // ========================================

  const urlParams = new URLSearchParams(window.location.search);
  const packageParam = urlParams.get('package');

  if (packageParam && contactForm) {
    const supportSelect = document.getElementById('support');
    if (supportSelect) {
      // Try to match the package parameter to a select option
      const options = supportSelect.options;
      for (let i = 0; i < options.length; i++) {
        if (options[i].value.toLowerCase().includes(packageParam.toLowerCase())) {
          supportSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  // ========================================
  // ANIMATION ON SCROLL (Optional Enhancement)
  // Uncomment this section if you want elements to fade in as you scroll
  // ========================================

  /*
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.card, .testimonial, .pillar');
  animatedElements.forEach(el => observer.observe(el));
  */

});
