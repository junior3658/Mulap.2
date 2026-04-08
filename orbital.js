/* ============================================================
   ORBITAL.JS — Système planétaire 3D scroll-driven
   Junior Ngwej Mulap — Portfolio
   ============================================================ */

/* ===== PROJECTS DATA ===== */
const PROJECTS = {
  devskill: {
    emoji: '🧠', name: 'DevSkill Future', subtitle: 'Projet Star · Recrutement Intelligent',
    color: '#7C3AED', glow: 'rgba(124,58,237,0.3)',
    image: 'assets/images/devskill.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.18) 0%, transparent 70%)',
    problem: 'Le recrutement tech est biaisé et ne reflète pas les vraies compétences. Les meilleurs talents passent inaperçus.',
    solution: 'Plateforme de blind hiring basée sur des tests techniques automatisés et une exécution de code sécurisée (Docker).',
    tech: ['Python', 'Django', 'Docker', 'PostgreSQL', 'Tailwind'],
    features: ['Tests techniques automatisés', 'Exécution sécurisée (Docker)', 'Classement objectif des candidats', 'Dashboard recruteur avancé'],
    impact: 'Favorise l\'égalité des chances et révolutionne le recrutement en Afrique.'
  },
  monebank: {
    emoji: '💰', name: 'MoneBank', subtitle: 'Plateforme Éducative Financière',
    color: '#3B82F6', glow: 'rgba(59,130,246,0.3)',
    image: 'assets/images/monebank.jpg.jfif',
    bg: 'radial-gradient(ellipse at 70% 40%, rgba(59,130,246,0.15) 0%, transparent 70%)',
    problem: 'L\'éducation financière reste peu accessible aux étudiants et jeunes professionnels africains.',
    solution: 'Plateforme web éducative qui simplifie et interactivise l\'apprentissage de l\'économie bancaire.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Concepts financiers simplifiés', 'Interface moderne et intuitive', 'Contenus interactifs'],
    impact: 'Démocratise l\'accès à l\'éducation financière pour les jeunes africains.'
  },
  univote: {
    emoji: '🗳️', name: 'UniVote', subtitle: 'Système d\'Élection Sécurisé',
    color: '#8B5CF6', glow: 'rgba(139,92,246,0.3)',
    image: 'assets/images/univote.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 50% 60%, rgba(139,92,246,0.15) 0%, transparent 70%)',
    problem: 'Les élections universitaires manquent de transparence et de sécurité fiable.',
    solution: 'Application web sécurisée pour organiser des élections digitales fiables avec résultats en temps réel.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Flask'],
    features: ['Authentification sécurisée', 'Vote chiffré', 'Gestion des candidats', 'Résultats en temps réel'],
    impact: 'Renforce la transparence et la crédibilité des élections étudiantes.'
  },
  stock: {
    emoji: '📦', name: 'Gestion de Stock', subtitle: 'Application PME',
    color: '#F97316', glow: 'rgba(249,115,22,0.3)',
    image: 'assets/images/stock.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 20% 70%, rgba(249,115,22,0.12) 0%, transparent 70%)',
    problem: 'Les PME locales perdent des ressources faute d\'un suivi de stock fiable.',
    solution: 'Application web de gestion des entrées, sorties et inventaires avec alertes automatiques.',
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    features: ['Suivi produits temps réel', 'Entrées / sorties', 'Dashboard analytique', 'Alertes stock critique'],
    impact: 'Optimise la gestion des ressources et réduit les pertes financières des PME.'
  },
  cours: {
    emoji: '🎓', name: 'Gestion des Cours', subtitle: 'Plateforme Académique',
    color: '#10B981', glow: 'rgba(16,185,129,0.3)',
    image: 'assets/images/cours.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 80% 30%, rgba(16,185,129,0.12) 0%, transparent 70%)',
    problem: 'La gestion académique reste manuelle et inefficace dans beaucoup d\'établissements.',
    solution: 'Plateforme web centralisée pour gérer étudiants, cours et suivi académique.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Backend'],
    features: ['Gestion des étudiants', 'Organisation des cours', 'Suivi académique', 'Interface admin'],
    impact: 'Améliore l\'organisation et l\'efficacité des établissements scolaires.'
  },
  arduino: {
    emoji: '⚡', name: 'Projet Arduino', subtitle: 'Systèmes Électroniques / IoT',
    color: '#06B6D4', glow: 'rgba(6,182,212,0.3)',
    image: 'assets/images/arduino.jpg.webp',
    bg: 'radial-gradient(ellipse at 40% 80%, rgba(6,182,212,0.12) 0%, transparent 70%)',
    problem: 'Automatiser des tâches physiques nécessite des systèmes intelligements et accessibles.',
    solution: 'Développement de systèmes électroniques programmés avec Arduino pour l\'automatisation.',
    tech: ['Arduino', 'C/C++', 'IoT', 'Capteurs'],
    features: ['Automatisation physique', 'Interaction matériel/logiciel', 'Contrôle de systèmes'],
    impact: 'Introduction concrète à l\'IoT et aux systèmes embarqués.'
  },
  fraude: {
    emoji: '🛡️', name: 'Détection Fraude', subtitle: 'Intégrité Académique · IA',
    color: '#EF4444', glow: 'rgba(239,68,68,0.3)',
    image: 'assets/images/fraude.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 60% 20%, rgba(239,68,68,0.1) 0%, transparent 70%)',
    problem: 'La triche académique est difficile à détecter et porte atteinte à l\'intégrité des diplômes.',
    solution: 'Système intelligent analysant les comportements et réponses pour détecter automatiquement les patterns suspects.',
    tech: ['Python', 'IA', 'Analyse', 'Web'],
    features: ['Analyse des réponses', 'Détection de patterns', 'Alertes automatiques', 'Rapports consolidés'],
    impact: 'Renforce l\'intégrité académique et valorise les diplômes légitimes.'
  },
  ribambelle: {
    emoji: '🏫', name: 'Ribambelle', subtitle: 'Plateforme École Numérique',
    color: '#EC4899', glow: 'rgba(236,72,153,0.3)',
    image: 'assets/images/ribambelle.jpg.jpeg',
    bg: 'radial-gradient(ellipse at 50% 50%, rgba(236,72,153,0.1) 0%, transparent 70%)',
    problem: 'Les écoles locales manquent de solutions numériques modernes pour leur gestion quotidienne.',
    solution: 'Plateforme digitale complète pour la gestion scolaire, communication école/parents et suivi des élèves.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Backend'],
    features: ['Gestion des élèves', 'Communication parents/école', 'Interface moderne', 'Suivi pédagogique'],
    impact: 'Digitalise le système éducatif local pour les générations futures.'
  }
};

/* ===== ORBITAL RING CONFIG ===== */
const RING_CONFIG = [
  { id: 'ring-1', radius: 340, speed: 1.0,  dir:  1, projects: ['monebank', 'univote'] },
  { id: 'ring-2', radius: 510, speed: 0.65, dir: -1, projects: ['stock', 'cours'] },
  { id: 'ring-3', radius: 680, speed: 0.45, dir:  1, projects: ['arduino', 'fraude', 'ribambelle'] }
];

/* ===== STATE ===== */
let scrollProgress = 0;
let targetProgress = 0;
let activeProject = null;
let animFrame;
let autoAngle = 0;       // Auto-rotation (time-based)
const AUTO_SPEED = 0.08; // Increased speed per frame

/* ===== INIT ORBITAL ===== */
function initOrbital() {
  buildCenterCard();
  RING_CONFIG.forEach(ring => buildRing(ring));
  buildOrbitPaths();
  buildDetailPanel();
  buildSidebar();
  startScrollLoop();
  bindCenterCard();
}

/* ===== BUILD CENTER CARD ===== */
function buildCenterCard() {
  const center = document.getElementById('center-card-click');
  if (!center) return;
  center.addEventListener('click', () => openDetail('devskill'));
}

/* ===== BUILD RINGS ===== */
function buildRing(config) {
  const ringEl = document.getElementById(config.id);
  if (!ringEl) return;
  const count = config.projects.length;
  config.projects.forEach((projectId, i) => {
    const baseAngle = (i / count) * 360;
    const cardEl = document.createElement('div');
    cardEl.className = 'orbit-card';
    cardEl.dataset.baseAngle = baseAngle;
    cardEl.dataset.project = projectId;
    const p = PROJECTS[projectId];
    cardEl.innerHTML = `
      <div class="orbit-card-inner"
           style="--card-color:${p.color};--card-glow:${p.glow}">
        <div class="card-img-container">
          <img src="${p.image}" class="card-project-img" onerror="this.src='https://via.placeholder.com/300x180/0d1117/${p.color.replace('#','')}/?text=${p.name}'" alt="${p.name}">
        </div>
        <div class="card-info-overlay">
          <span class="card-emoji">${p.emoji}</span>
          <div class="card-name">${p.name}</div>
          <div class="card-tech">${p.tech.slice(0,2).join(' · ')}</div>
        </div>
      </div>
    `;
    cardEl.querySelector('.orbit-card-inner').addEventListener('click', () => {
       // Stop rotation briefly on click?
       openDetail(projectId);
    });
    ringEl.appendChild(cardEl);
  });
}

/* ===== BUILD VISUAL ORBIT PATHS ===== */
function buildOrbitPaths() {
  const world = document.getElementById('orbital-world');
  if (!world) return;
  const sizes = [680, 1020, 1360];
  sizes.forEach(size => {
    const path = document.createElement('div');
    path.className = 'orbit-path-ring';
    path.style.width  = size + 'px';
    path.style.height = size + 'px';
    world.appendChild(path);
  });
}

/* ===== SCROLL LOOP ===== */
function startScrollLoop() {
  const section = document.getElementById('orbital-section');
  if (!section) return;

  window.addEventListener('scroll', () => {
    const rect = section.getBoundingClientRect();
    const totalH = section.offsetHeight - window.innerHeight;
    const scrolled = Math.max(0, -rect.top);
    targetProgress = Math.min(1, scrolled / totalH);

    // Update progress bar
    const bar = document.querySelector('.scroll-progress-fill');
    if (bar) bar.style.width = (targetProgress * 100) + '%';
  }, { passive: true });

function animate() {
  // Auto increment (always spinning)
  autoAngle += AUTO_SPEED;

  // Smooth scroll lerp
  scrollProgress += (targetProgress - scrollProgress) * 0.06;

  updateOrbitPositions(scrollProgress, autoAngle);
  animFrame = requestAnimationFrame(animate);
}
animate();
}

/* ===== UPDATE CARD POSITIONS ===== */
function updateOrbitPositions(progress, auto) {
  // Center card floating & pulsing
  const center = document.getElementById('center-card-click');
  if (center) {
    const tiltX = Math.sin(auto * 0.02) * 5;
    const tiltY = Math.cos(auto * 0.02) * 5;
    const scale = 1 + Math.sin(auto * 0.03) * 0.03;
    center.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
  }

  RING_CONFIG.forEach((config) => {
    const ringEl = document.getElementById(config.id);
    if (!ringEl) return;
    // auto rotates freely; scroll adds orbit arc
    const ringAngle = (auto * config.speed * config.dir) + (progress * 800 * config.speed * config.dir);
    const cards = ringEl.querySelectorAll('.orbit-card');
    cards.forEach(card => {
      const base = parseFloat(card.dataset.baseAngle);
      const total = base + ringAngle;
      card.style.transform = `
        rotateY(${total}deg)
        translateZ(${config.radius}px)
        rotateY(${-total}deg)
      `;
    });
  });
}

/* ===== DETAIL PANEL ===== */
function buildDetailPanel() {
  const closeBtn = document.getElementById('detail-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeDetail);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDetail();
  });
}

function openDetail(projectId) {
  const p = PROJECTS[projectId];
  if (!p) return;
  activeProject = projectId;

  // Update page background
  document.querySelector('.page-bg-layer').style.background = p.bg;

  // Fill detail panel
  const panel = document.getElementById('detail-panel');
  panel.querySelector('.detail-emoji').textContent   = p.emoji;
  panel.querySelector('.detail-title').textContent   = p.name;
  panel.querySelector('.detail-subtitle').textContent = p.subtitle;
  panel.querySelector('.detail-accent').style.background = `linear-gradient(90deg, ${p.color}, transparent)`;

  const imgEl = panel.querySelector('.detail-image');
  if (imgEl) {
    imgEl.src = p.image;
    imgEl.onerror = () => imgEl.src = 'https://via.placeholder.com/600x350/0d1117/ffffff/?text=No+Image';
  }

  panel.querySelector('.detail-problem-text').textContent  = p.problem;
  panel.querySelector('.detail-solution-text').textContent = p.solution;
  panel.querySelector('.detail-impact-text').textContent   = p.impact;

  // Tags
  const tagsEl = panel.querySelector('.detail-tags');
  tagsEl.innerHTML = p.tech.map(t =>
    `<span class="detail-tag" style="color:${p.color};border-color:${p.color}40;background:${p.color}12">${t}</span>`
  ).join('');

  // Features
  const featEl = panel.querySelector('.detail-features');
  featEl.innerHTML = p.features.map(f => `<div class="detail-feature">${f}</div>`).join('');

  panel.classList.add('open');

  // Activate sidebar dot
  document.querySelectorAll('.orbit-dot-btn').forEach(d => {
    d.classList.toggle('active', d.dataset.project === projectId);
  });
}

function closeDetail() {
  document.getElementById('detail-panel').classList.remove('open');
  document.querySelector('.page-bg-layer').style.background = 'var(--bg-dark)';
  document.querySelectorAll('.orbit-dot-btn').forEach(d => d.classList.remove('active'));
  activeProject = null;
}

/* ===== SIDEBAR DOTS ===== */
function buildSidebar() {
  const sidebar = document.getElementById('orbit-sidebar');
  if (!sidebar) return;
  const allProjects = ['devskill', ...RING_CONFIG.flatMap(r => r.projects)];
  allProjects.forEach(id => {
    const p = PROJECTS[id];
    const btn = document.createElement('button');
    btn.className = 'orbit-dot-btn';
    btn.dataset.project = id;
    btn.dataset.label = p.name;
    btn.setAttribute('aria-label', p.name);
    btn.addEventListener('click', () => openDetail(id));
    sidebar.appendChild(btn);
  });
}

/* ===== CENTER CARD (devskill) click ===== */
function bindCenterCard() {
  const c = document.getElementById('center-card-click');
  if (c) c.addEventListener('click', () => openDetail('devskill'));
}

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(() => {
      loader.style.display = 'none';
      initOrbital();
    }, 700);
  }, 1600);
});

/* ===== CUSTOM CURSOR ===== */
(function() {
  const cur = document.getElementById('cursor');
  const fol = document.getElementById('cursor-follower');
  if (!cur || !fol) return;
  let mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  (function loop() {
    fx += (mx - fx) * 0.12; fy += (my - fy) * 0.12;
    fol.style.transform = `translate(${fx}px, ${fy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
})();

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });
