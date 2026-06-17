/* ============================================================
   THEME SYSTEM — Dark/Light mode with localStorage
============================================================ */
(function initThemeSystem() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const THEME_KEY = 'portfolio-theme';
  const html = document.documentElement;

  // Get saved theme or default to 'dark'
  function getSavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Apply theme
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  // Initialize theme on page load
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  // Toggle theme on button click
  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  });

  // Sync theme when system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
})();


/* ============================================================
   LOADER
============================================================ */
(function initLoader() {
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  
  if (!loader) return;

  document.body.style.overflow = 'hidden';

  // Simulate progress
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 30;
    if (progress > 90) progress = 90;
    if (loaderBar) loaderBar.style.width = progress + '%';
  }, 200);

  // Hide loader after delay
  window.addEventListener('load', () => {
    clearInterval(progressInterval);
    if (loaderBar) loaderBar.style.width = '100%';
    
    setTimeout(() => {
      loader.classList.add('fade-out');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (loader.parentNode) loader.remove();
      }, 600);
    }, 600);
  });

  // Fallback if page takes too long
  setTimeout(() => {
    if (loader.parentNode) {
      clearInterval(progressInterval);
      loader.classList.add('fade-out');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (loader.parentNode) loader.remove();
      }, 600);
    }
  }, 3000);
})();


/* ============================================================
   TYPEWRITER EFFECT
============================================================ */
(function initTypewriter() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const roles = ['Frontend Developer', 'Web Developer', 'HTML CSS Developer', 'UI Designer'];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = roles[roleIndex];
    
    if (deleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 50);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 75);
    }
  }

  // Start typing after page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(type, 300));
  } else {
    setTimeout(type, 300);
  }
})();


/* ============================================================
   NAVBAR — scroll behavior + active link + hamburger
============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  
  if (!navbar) return;

  // Create mobile menu dynamically
  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'navbar__mobile-menu';
  mobileMenu.id = 'mobileMenu';
  
  const links = [
    'Home:#home',
    'About:#about',
    'Skills:#skills',
    'Projects:#projects',
    'Testimonials:#testimonials',
    'Contact:#contact'
  ];
  
  links.forEach(item => {
    const [label, href] = item.split(':');
    const a = document.createElement('a');
    a.href = href;
    a.className = 'navbar__mobile-link';
    a.textContent = label;
    mobileMenu.appendChild(a);
  });
  
  document.body.appendChild(mobileMenu);

  // Update active link based on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 150) {
        current = sec.id;
      }
    });
    
    document.querySelectorAll('.navbar__link, .navbar__mobile-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // Scroll event
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(updateActiveLink, 50);
  }, { passive: true });

  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Close menu on link click
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('navbar__mobile-link')) {
      mobileMenu.classList.remove('open');
      if (hamburger) {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      if (hamburger) {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Initial active link update
  updateActiveLink();
})();


/* ============================================================
   SMOOTH SCROLL for nav links
============================================================ */
(function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    
    const href = anchor.getAttribute('href');
    const target = document.querySelector(href);
    
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
})();


/* ============================================================
   SCROLL REVEAL — IntersectionObserver
============================================================ */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  items.forEach((el) => observer.observe(el));
})();


/* ============================================================
   STATS COUNTER — count up on scroll
============================================================ */
(function initCounters() {
  const stats = document.querySelectorAll('.about__stat-num[data-target]');
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      observer.unobserve(el);

      // Animation
      const duration = 1500;
      const start = Date.now();
      const animate = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(target * progress);
        
        el.textContent = current;
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          el.textContent = target;
        }
      };
      
      animate();
    });
  }, { threshold: 0.5 });

  stats.forEach((el) => observer.observe(el));
})();


/* ============================================================
   SKILL BARS — animate on scroll
============================================================ */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.dataset.width;
        fill.style.width = width + '%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach((bar) => observer.observe(bar));
})();


/* ============================================================
   CONTACT FORM — validation + success message
============================================================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn = document.getElementById('submitBtn');
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate required fields
    const required = form.querySelectorAll('[required]');
    let isValid = true;
    
    required.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = '#ef4444';
        isValid = false;
        
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });

    if (!isValid) return;

    // Disable button and show sending state
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;animation:spin 1s linear infinite"><circle cx="12" cy="12" r="10"/><path d="M12 2v8M12 14v8"/></svg> Sending...';

    // Simulate sending
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.disabled = false;
      
      // Reset form
      form.reset();
      
      // Show success message
      if (success) {
        success.classList.add('show');
        setTimeout(() => {
          success.classList.remove('show');
        }, 4000);
      }
    }, 1200);
  });
})();


/* ============================================================
   ADD SPINNER ANIMATION
============================================================ */
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);


/* ============================================================
   INITIALIZE ON DOM READY
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Ensure all scripts run after DOM is ready
  console.log('Portfolio loaded successfully!');
});
