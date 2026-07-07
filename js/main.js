(function () {
  'use strict';

  const frontendSkills = [
    'Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS',
    'Grapecity', 'SpreadJS', 'PptGenX', 'PrimeNG', 'Bootstrap', 
    'Angular Material', 'HighCharts', 'SyncFusion','Manual Testing', 'Integration Testing', 'Deployment Testing', 'End-to-End Testing', 'Non-Functional Testing', 'Integration Testing', 'Functional Testing', 'Non-Functional Testing'
  ];

  const toolsSkills = ['VS Code', 'Cursor AI', 'Chrome DevTools', 'Datadog','Figma','Adobe XD', 'chatGPT'];

  const typedRoles = [
    'Frontend Developer',
    'Angular Expert',
    'React Developer',
    'Team Lead'
  ];

  // --- Render skill badges ---
  function renderSkills(containerId, skills) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = skills
      .map((skill) => `<span class="skill-badge">${skill}</span>`)
      .join('');
  }

  renderSkills('frontend-skills', frontendSkills);
  renderSkills('tools-skills', toolsSkills);

  // --- Typing effect ---
  const typedEl = document.getElementById('typed-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typedEl) return;

    const current = typedRoles[roleIndex];

    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % typedRoles.length;
      delay = 500;
    }

    setTimeout(typeEffect, delay);
  }

  typeEffect();

  // --- Mobile menu ---
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        closeMobileMenu();
      } else {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // --- Navbar scroll + active link ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const backToTop = document.getElementById('back-to-top');

  function updateOnScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }

    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSection}`);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  // --- Back to top ---
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Scroll reveal ---
  const revealElements = document.querySelectorAll(
    '.section-header, .skill-card, .timeline-content, .project-card, .contact-card'
  );

  revealElements.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // --- Profile image (optional) ---
  const profileImg = new Image();
  profileImg.onload = function () {
    const avatar = document.getElementById('profile-avatar');
    if (avatar) {
      avatar.innerHTML = `<img src="assets/profile.jpg" alt="Nidhi Swami" class="w-full h-full object-cover" />`;
    }
  };
  profileImg.src = 'assets/profile.jpg';
})();
