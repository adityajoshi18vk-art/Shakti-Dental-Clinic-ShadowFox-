/* ===== FILE: script.js ===== */
/* Sakthi Dental Clinic — All JavaScript Features */

document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. STICKY NAV — add .scrolled class on scroll =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ===== 2. MOBILE HAMBURGER TOGGLE =====
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.innerHTML = '☰';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== 3. ACTIVE NAV LINK =====
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a:not(.nav-cta)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html') || 
        (currentPath === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== 4. TESTIMONIAL CAROUSEL =====
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  let currentSlide = 0;
  let autoplayInterval;

  function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  function startAutoplay() {
    autoplayInterval = setInterval(() => showSlide(currentSlide + 1), 4500);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  if (slides.length > 0) {
    showSlide(0);
    startAutoplay();

    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoplay(); showSlide(currentSlide - 1); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoplay(); showSlide(currentSlide + 1); startAutoplay(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAutoplay(); showSlide(i); startAutoplay(); });
    });

    // Pause on hover
    const carouselContainer = document.querySelector('.testimonials-carousel');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', stopAutoplay);
      carouselContainer.addEventListener('mouseleave', startAutoplay);
    }
  }

  // ===== 5. FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (question && answer) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close all others
        faqItems.forEach(other => {
          other.classList.remove('open');
          const otherAnswer = other.querySelector('.faq-answer');
          if (otherAnswer) otherAnswer.style.maxHeight = '0';
        });

        // Toggle current
        if (!isOpen) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // Open first FAQ by default
  if (faqItems.length > 0) {
    const firstItem = faqItems[0];
    const firstAnswer = firstItem.querySelector('.faq-answer');
    firstItem.classList.add('open');
    if (firstAnswer) firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
  }

  // ===== 6. FAQ SEARCH =====
  const faqSearch = document.querySelector('#faq-search');
  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.classList.toggle('hidden', !text.includes(query));
      });
    });
  }

  // ===== 7. TREATMENTS FILTER =====
  const filterTabs = document.querySelectorAll('.filter-tab');
  const treatmentCards = document.querySelectorAll('.treatment-card[data-category]');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      treatmentCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ===== 8. CONTACT FORM VALIDATION =====
  const contactForm = document.querySelector('#contact-form');
  const formSuccess = document.querySelector('.form-success');

  if (contactForm) {
    // Email validation regex — stricter pattern
    const emailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/;

    // Real-time email validation
    const emailInput = contactForm.querySelector('#email');
    if (emailInput) {
      emailInput.addEventListener('blur', () => {
        const val = emailInput.value.trim();
        if (val && !emailRegex.test(val)) {
          showError(emailInput, 'Please enter a valid email (e.g. name@example.com)');
        }
      });
    }

    // Real-time phone validation — digits only
    const phoneInput = contactForm.querySelector('#phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/[^0-9\s]/g, '');
      });
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('has-error');
      });

      // Validate required fields
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const phone = contactForm.querySelector('#phone');

      if (name && !name.value.trim()) {
        showError(name, 'Please enter your full name');
        isValid = false;
      }

      if (email) {
        const emailVal = email.value.trim();
        if (!emailVal) {
          showError(email, 'Email address is required');
          isValid = false;
        } else if (!emailRegex.test(emailVal)) {
          showError(email, 'Please enter a valid email (e.g. name@example.com)');
          isValid = false;
        }
      }

      if (phone) {
        const phoneVal = phone.value.replace(/\s/g, '');
        if (!phoneVal) {
          showError(phone, 'Phone number is required');
          isValid = false;
        } else if (phoneVal.length < 7 || phoneVal.length > 15 || !/^\d+$/.test(phoneVal)) {
          showError(phone, 'Enter a valid phone number (7–15 digits)');
          isValid = false;
        }
      }

      if (isValid) {
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        const formData = new FormData();
        formData.append("access_key", "b10325d3-0f14-4eb0-9519-076da99009cc");
        formData.append("subject", "New Contact Form Submission - Sakthi Dental Clinic");
        formData.append("Name", name.value);
        if (email) formData.append("Email", email.value);
        
        const code = document.querySelector('#selected-code');
        if (code && phone) {
          formData.append("Phone", code.textContent + " " + phone.value);
        } else if (phone) {
          formData.append("Phone", phone.value);
        }
        
        const msg = contactForm.querySelector('#message');
        if (msg) formData.append("Message", msg.value);

        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        })
        .then(async (response) => {
          if (response.status === 200) {
            contactForm.style.display = 'none';
            if (formSuccess) formSuccess.classList.add('show');
          } else {
            alert("Something went wrong. Please try again.");
            btn.textContent = originalText;
            btn.disabled = false;
          }
        })
        .catch(err => {
          alert("Error sending request. Please check your connection.");
          btn.textContent = originalText;
          btn.disabled = false;
        });
      }
    });
  }

  function showError(input, message) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.add('has-error');
      input.classList.add('error');
      const errorEl = group.querySelector('.form-error');
      if (errorEl) errorEl.textContent = message;
    }
  }

  // Clear error on input
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
        input.classList.remove('error');
      }
    });
  });
  // ===== 9. CUSTOM COUNTRY DROPDOWN =====
  const countryDropdown = document.querySelector('#country-dropdown');
  if (countryDropdown) {
    const btn = countryDropdown.querySelector('.country-dropdown-btn');
    const list = countryDropdown.querySelector('.country-list');
    const selectedFlag = document.querySelector('#selected-flag');
    const selectedCode = document.querySelector('#selected-code');

    // Toggle dropdown
    btn.addEventListener('click', () => {
      const isOpen = countryDropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
    });

    // Select a country
    list.querySelectorAll('li').forEach(item => {
      item.addEventListener('click', () => {
        // Update selected display
        const code = item.dataset.code;
        const country = item.dataset.country;
        selectedFlag.src = `https://flagcdn.com/w40/${country}.png`;
        selectedFlag.alt = item.dataset.name;
        selectedCode.textContent = code;

        // Update selected state in list
        list.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
        item.classList.add('selected');

        // Close dropdown & focus phone input
        countryDropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        const phoneInput = document.querySelector('#phone');
        if (phoneInput) phoneInput.focus();
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!countryDropdown.contains(e.target)) {
        countryDropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && countryDropdown.classList.contains('open')) {
        countryDropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ===== 10. SCROLL REVEAL =====
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

  // ===== 11. SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== 12. BACK TO TOP =====
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== 13. STATS COUNTER =====
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar && 'IntersectionObserver' in window) {
    const statNumbers = statsBar.querySelectorAll('.stat-number');
    let animated = false;

    function animateCounter(el, target, suffix, duration) {
      const start = performance.now();
      const isDecimal = target !== Math.floor(target);
      function step(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const value = Math.round(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }

    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        const configs = [
          { target: 20, suffix: '+' },
          { target: 9,  suffix: '' },
          { target: 16, suffix: '' },
          { target: 10, suffix: 'K+' },
        ];
        statNumbers.forEach((el, i) => {
          if (configs[i]) animateCounter(el, configs[i].target, configs[i].suffix, 1800);
        });
      }
    }, { threshold: 0.3 });
    statsObserver.observe(statsBar);
  }

  // ===== 14. READ MORE / READ LESS (Treatments) =====
  document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const desc = btn.previousElementSibling;
      if (!desc) return;
      const expanded = desc.classList.toggle('expanded');
      btn.textContent = expanded ? 'Read less ↑' : 'Read more ↓';
    });
  });

  // ===== 15. APPOINTMENT MODAL =====
  const modalOverlay = document.getElementById('appointment-modal');
  if (modalOverlay) {
    const modalForm = modalOverlay.querySelector('#modal-appointment-form');
    const modalSuccess = modalOverlay.querySelector('.modal-success');
    const closeBtn = modalOverlay.querySelector('.modal-close');
    const modalCard = modalOverlay.querySelector('.modal-card');

    // Open modal
    function openModal() {
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      // Focus first focusable element
      setTimeout(() => {
        const first = modalCard.querySelector('input, select, textarea, button');
        if (first) first.focus();
      }, 300);
    }

    // Close modal
    function closeModal() {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
      if (modalForm) modalForm.style.display = '';
      if (modalSuccess) modalSuccess.classList.remove('show');
      if (modalForm) modalForm.reset();
    }

    // All appointment buttons
    document.querySelectorAll('.appointment-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    // Close on X
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Close on overlay click (outside card)
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeModal();
    });

    // Close on ESC key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
    });

    // Trap focus inside modal
    modalCard.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(modalCard.querySelectorAll(
        'input, select, textarea, button, [href], [tabindex]:not([tabindex="-1"])'
      )).filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Form submit
    if (modalForm) {
      modalForm.addEventListener('submit', e => {
        e.preventDefault();
        let valid = true;
        const required = modalForm.querySelectorAll('[required]');
        required.forEach(f => {
          const grp = f.closest('.form-group');
          if (!f.value.trim()) {
            valid = false;
            if (grp) grp.classList.add('has-error');
            const errEl = grp && grp.querySelector('.form-error');
            if (errEl) errEl.textContent = 'This field is required';
          } else {
            if (grp) grp.classList.remove('has-error');
          }
        });
        if (valid) {
          const btn = modalForm.querySelector('button[type="submit"]');
          const originalText = btn.textContent;
          btn.textContent = 'Sending...';
          btn.disabled = true;

          const formData = new FormData();
          formData.append("access_key", "b10325d3-0f14-4eb0-9519-076da99009cc");
          formData.append("subject", "New Appointment Request - Sakthi Dental Clinic");
          formData.append("Name", document.getElementById("m-name").value);
          formData.append("Phone", document.getElementById("m-phone").value);
          formData.append("Date", document.getElementById("m-date").value);
          formData.append("Treatment", document.getElementById("m-treatment").value);
          formData.append("Message", document.getElementById("m-message").value);

          fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
          })
          .then(async (response) => {
            if (response.status === 200) {
              modalForm.style.display = 'none';
              if (modalSuccess) modalSuccess.classList.add('show');
            } else {
              alert("Something went wrong. Please try again.");
              btn.textContent = originalText;
              btn.disabled = false;
            }
          })
          .catch(err => {
            alert("Error sending request. Please check your connection.");
            btn.textContent = originalText;
            btn.disabled = false;
          });
        }
      });
      // Clear errors on input
      modalForm.querySelectorAll('input, select, textarea').forEach(f => {
        f.addEventListener('input', () => {
          const grp = f.closest('.form-group');
          if (grp) grp.classList.remove('has-error');
        });
      });
    }
  }

});

// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('page-loader')?.classList.add('hidden');
  }, 600);
});
