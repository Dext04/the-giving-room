/* ============================================
   THE GIVING ROOM - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Header Scroll Effect ----------
  const header = document.querySelector('.site-header');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  // ---------- Mobile Navigation ----------
  const hamburger = document.querySelector('.hamburger');
  const navMobile = document.querySelector('.nav-mobile');
  const navMobileLinks = document.querySelectorAll('.nav-mobile a');

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });

    navMobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }


  // ---------- Scroll Reveal Animations ----------
  const revealElements = document.querySelectorAll('.reveal, .stagger-children');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ---------- Active Navigation Link ----------
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  // ---------- Contact Form Handling ----------
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');
      let isValid = true;

      [name, email, message].forEach(field => {
        if (field && !field.value.trim()) {
          field.style.borderColor = '#C4756A';
          isValid = false;
        } else if (field) {
          field.style.borderColor = '#DDD5CC';
        }
      });

      // Email format check
      if (email && email.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
          email.style.borderColor = '#C4756A';
          isValid = false;
        }
      }

      if (!isValid) return;

      // Show success message (replace with actual form submission)
      const submitBtn = contactForm.querySelector('.form-submit .btn');
      const successMessage = contactForm.querySelector('.form-message');

      if (submitBtn) {
        submitBtn.textContent = 'SENDING...';
        submitBtn.disabled = true;
      }

      // Simulate submission delay
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.textContent = 'SENT';
        }
        if (successMessage) {
          successMessage.classList.add('form-message--success');
          successMessage.style.display = 'block';
          successMessage.textContent = 'Thank you for your inquiry. We\'ll be in touch soon.';
        }

        // Reset form after delay
        setTimeout(() => {
          contactForm.reset();
          if (submitBtn) {
            submitBtn.textContent = 'SEND INQUIRY';
            submitBtn.disabled = false;
          }
        }, 3000);
      }, 1200);
    });

    // Clear validation styling on input
    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('focus', () => {
        field.style.borderColor = '';
      });
    });
  }


  // ---------- Smooth Anchor Scrolling ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset - 20;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ---------- Page Enter Animation ----------
  document.body.classList.add('page-enter');


  // ---------- Video Placeholder Play Button ----------
  const playButtons = document.querySelectorAll('.video-placeholder__play');

  playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Placeholder: replace with actual video logic
      const videoContainer = btn.closest('.video-placeholder');
      if (videoContainer) {
        videoContainer.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--color-muted);font-size:0.85rem;letter-spacing:0.1em;text-transform:uppercase;">
            [VIDEO_PLAYER_EMBED]
          </div>
        `;
      }
    });
  });

});
