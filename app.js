/* ============================================================
   APP.JS — Portfolio Junior Ngwej Mulap
   Full Stack Dev | GSAP + Vanilla JS
   ============================================================ */

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => {
        loader.style.display = 'none';
        initAnimations();
      }
    });
  }, 1800);
});


/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ===== FLOATING 3D CUBES ===== */
function createCubes() {
  const container = document.querySelector('.cubes-bg');
  const count = 18;
  const sizes = [30, 50, 70, 90, 110, 40, 60, 80];
  const colors = [
    'rgba(99,102,241,0.12)',
    'rgba(6,182,212,0.08)',
    'rgba(139,92,246,0.10)',
    'rgba(59,130,246,0.08)',
  ];

  for (let i = 0; i < count; i++) {
    const cube = document.createElement('div');
    cube.classList.add('cube');
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = 12 + Math.random() * 20;
    const delay = -(Math.random() * duration);

    cube.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      border-color: ${color};
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      border-radius: ${Math.random() > 0.5 ? '8px' : '3px'};
    `;
    container.appendChild(cube);
  }
}
createCubes();

/* ===== TYPED TEXT EFFECT ===== */
function typeWriter(element, texts, speed = 80) {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = texts[textIndex];
    if (isDeleting) {
      element.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; }, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    const delay = isDeleting ? speed / 2 : speed;
    setTimeout(type, delay);
  }
  type();
}

/* ===== MAIN ANIMATIONS (after loader) ===== */
function initAnimations() {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance animations
  const tl = gsap.timeline();
  tl.from('.hero-badge', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' })
    .from('.hero-name', { opacity: 0, y: 40, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-cta', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.skill-chip', {
      opacity: 0,
      y: 20,
      stagger: 0.08,
      duration: 0.5,
      ease: 'power3.out'
    }, '-=0.3')
    .from('.scroll-indicator', { opacity: 0, duration: 0.5 }, '-=0.2');

  // Start typewriter
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    typeWriter(typedEl, [
      'Développeur Full Stack',
      'Python & Django Expert',
      'UI/UX Enthusiast',
      'Problem Solver',
    ]);
  }

  // Project cards scroll animations (orbital stagger)
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    const isEven = i % 2 === 0;
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 60,
      rotateX: 15,
      rotateY: isEven ? -10 : 10,
      scale: 0.9,
      duration: 0.8,
      delay: (i % 3) * 0.12,
      ease: 'power3.out',
    });
  });

  // Section headers
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header.children, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.7,
      ease: 'power3.out',
    });
  });

  // Roadmap items
  gsap.utils.toArray('.roadmap-item').forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      x: i % 2 === 0 ? -50 : 50,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  // Contact cards
  gsap.from('.contact-card', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
    },
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power3.out',
  });

  gsap.from('.social-btn', {
    scrollTrigger: {
      trigger: '.social-grid',
      start: 'top 85%',
    },
    opacity: 0,
    y: 20,
    scale: 0.85,
    stagger: 0.1,
    duration: 0.5,
    ease: 'back.out(1.7)',
  });
}

/* ===== DYNAMIC BACKGROUND PER PROJECT ===== */
const projectColors = {
  devskill: { color: '#7C3AED', glow: 'rgba(124,58,237,0.2)', gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(59,130,246,0.1))' },
  monebank: { color: '#3B82F6', glow: 'rgba(59,130,246,0.2)', gradient: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.08))' },
  univote: { color: '#8B5CF6', glow: 'rgba(139,92,246,0.2)', gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(99,102,241,0.1))' },
  stock: { color: '#F97316', glow: 'rgba(249,115,22,0.2)', gradient: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(245,158,11,0.08))' },
  cours: { color: '#10B981', glow: 'rgba(16,185,129,0.2)', gradient: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.08))' },
  arduino: { color: '#06B6D4', glow: 'rgba(6,182,212,0.2)', gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(99,102,241,0.08))' },
  fraude: { color: '#EF4444', glow: 'rgba(239,68,68,0.2)', gradient: 'linear-gradient(135deg, rgba(239,68,68,0.12), rgba(139,92,246,0.08))' },
  ribambelle: { color: '#EC4899', glow: 'rgba(236,72,153,0.2)', gradient: 'linear-gradient(135deg, rgba(236,72,153,0.12), rgba(139,92,246,0.08))' },
};

const bgOverlay = document.getElementById('project-bg-overlay');

document.querySelectorAll('.project-card').forEach(card => {
  const projectId = card.dataset.project;

  card.addEventListener('mouseenter', () => {
    const theme = projectColors[projectId];
    if (!theme || !bgOverlay) return;
    bgOverlay.style.background = theme.gradient;
    bgOverlay.style.opacity = '1';
    document.documentElement.style.setProperty('--active-glow', theme.glow);
  });

  card.addEventListener('mouseleave', () => {
    bgOverlay.style.opacity = '0';
  });
});

/* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1,
        ease: 'power3.inOut',
      });
    }
  });
});

/* ===== ACTIVE NAV LINK HIGHLIGHT ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(sec => observer.observe(sec));
