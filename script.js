// ============================================================
// Ganesh Vadlamuri — Portfolio interactions
// Vanilla JS · no dependencies
// ============================================================

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Inline SVG icons (Lucide-style strokes) used by dynamically rendered content
const ICONS = {
  pin: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  calendar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  clock: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/></svg>',
  fork: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 13v4"/></svg>',
  arrow: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>'
};

// ---------- Mobile menu ----------
const mobileMenuBtn = $('#mobile-menu-btn');
const mobileMenu = $('#mobile-menu');
const closeMenu = $('#close-menu');
const menuLinks = $$('a', mobileMenu);

function setMenuOpen(open) {
  mobileMenu.classList.toggle('active', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
}

mobileMenuBtn.addEventListener('click', () => setMenuOpen(true));
closeMenu.addEventListener('click', () => setMenuOpen(false));
menuLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
    setMenuOpen(false);
    mobileMenuBtn.focus();
  }
});

// ---------- Back to top + footer year ----------
const backToTop = $('#back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 420);
}, { passive: true });
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});
$('#year').textContent = new Date().getFullYear();

// ---------- Scroll progress bar + active nav section ----------
const progressBar = $('#scroll-progress');
const navLinks = $$('.nav-links a');
const sectionMap = navLinks
  .map((link) => ({ link, section: $(link.getAttribute('href')) }))
  .filter((item) => item.section);

let sectionOffsets = [];
function measureSections() {
  sectionOffsets = sectionMap.map((item) => ({ item, top: item.section.offsetTop }));
}
measureSections();
window.addEventListener('resize', measureSections);
window.addEventListener('load', measureSections);
if ('ResizeObserver' in window) {
  new ResizeObserver(measureSections).observe(document.body);
}

function onScroll() {
  const doc = document.documentElement;
  if (progressBar) {
    const max = doc.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  }
  const marker = window.scrollY + 150;
  let current = null;
  for (const { item, top } of sectionOffsets) {
    if (top <= marker) current = item;
  }
  navLinks.forEach((link) => link.classList.remove('active'));
  if (current) current.link.classList.add('active');
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Scroll reveal + animated skill bars ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in-view');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observe(els) {
  els.forEach((el) => revealObserver.observe(el));
}

if (prefersReducedMotion) {
  $$('.reveal').forEach((el) => el.classList.add('in-view'));
} else {
  observe($$('.reveal'));
}

// ---------- Counter animation ----------
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    counterObserver.unobserve(el);
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion) { el.textContent = target + suffix; return; }
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
$$('.stat-num').forEach((el) => counterObserver.observe(el));

// ---------- Typing effect ----------
const roles = ['Cybersecurity & Application Security Leader', 'Application Security Champion', 'Vulnerability Remediation Lead', 'Secure Code Reviewer', 'DevSecOps & Secure Delivery'];
const typingEl = $('#typing');
if (prefersReducedMotion) {
  typingEl.textContent = roles[0];
} else {
  let roleIndex = 0, charIndex = 0, isDeleting = false;
  const tick = () => {
    const current = roles[roleIndex];
    charIndex += isDeleting ? -1 : 1;
    typingEl.textContent = current.slice(0, Math.max(0, charIndex));
    let delay = isDeleting ? 42 : 85;
    if (!isDeleting && charIndex === current.length) { delay = 2200; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 380; }
    setTimeout(tick, delay);
  };
  tick();
}

// ---------- Experience (data/experience.json) ----------
const expContainer = $('#exp-container');
const EXP_COLORS = ['#34d399', '#22d3ee', '#60a5fa', '#a78bfa', '#fbbf24'];
const fmtDate = (value) => new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
const fmtDuration = (start, end) => {
  if (!end) return 'Current';
  const months = Math.max(1, Math.round((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24 * 30.44)));
  if (months < 12) return `${months} mo`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return `${years} yr${years > 1 ? 's' : ''}${rest ? ` ${rest} mo` : ''}`;
};

fetch('./data/experience.json')
  .then((r) => { if (!r.ok) throw new Error('Failed to load experience'); return r.json(); })
  .then((data) => {
    expContainer.innerHTML = '';
    data.forEach((exp, idx) => {
      const isCurrent = !exp.end;
      const job = document.createElement('article');
      job.className = `job reveal${isCurrent ? ' job-current' : ''}`;
      job.style.setProperty('--cat', EXP_COLORS[idx % EXP_COLORS.length]);
      job.innerHTML = `
        <div class="job-head">
          ${exp.logo ? `<span class="job-logo"><img src="${exp.logo}" alt="${exp.company} logo" loading="lazy" onerror="this.remove()"></span>` : ''}
          <div>
            <h3 class="job-title">${exp.role}</h3>
            <p class="job-company">${exp.company}</p>
            <p class="job-location">${ICONS.pin} ${exp.location}</p>
          </div>
          ${isCurrent ? '<span class="job-badge">Current</span>' : ''}
        </div>
        <div class="job-meta">
          <span>${ICONS.calendar} ${fmtDate(exp.start)} — ${isCurrent ? 'Present' : fmtDate(exp.end)}</span>
          <span>${ICONS.clock} ${fmtDuration(exp.start, exp.end)}</span>
        </div>
        <ul class="job-list">
          ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div class="tags">
          ${exp.technologies.map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
      `;
      expContainer.appendChild(job);
    });
    observe($$('.reveal', expContainer));
  })
  .catch((err) => {
    console.error(err);
    expContainer.innerHTML = '<p class="contact-note">Experience data is unavailable right now.</p>';
  });

// ---------- Skills (data/skills.json) — bento capability cards + chips ----------
const skillsContainer = $('#skills-container');
const CAT_META = {
  'Application Security Assurance': { color: '#34d399', icon: 'shield', desc: 'SAST · DAST · SCA · CWE · Secure code review', featured: true },
  'Vulnerability Lifecycle': { color: '#fbbf24', icon: 'search', desc: 'Triage → root cause → fix → retest → closure' },
  'Security Governance': { color: '#a78bfa', icon: 'landmark', desc: 'Attestations · pen-tests · release reviews' },
  'Engineering': { color: '#60a5fa', icon: 'code', desc: 'Java · Spring Boot · Spring Security · CI/CD' },
  'Cloud & Containers': { color: '#22d3ee', icon: 'cloud', desc: 'Docker · Kubernetes · GKE · AWS · GCP' }
};
const SKILL_ICONS = {
  shield: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 7.6-8 9-4.6-1.4-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  search: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M21 21l-4.6-4.6"/><path d="M8.5 11l1.8 1.8 3.2-3.4"/></svg>',
  landmark: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6"/></svg>',
  code: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/></svg>',
  cloud: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 19a4.5 4.5 0 0 0 .4-9 7 7 0 0 0-13.4 1.8A4.2 4.2 0 0 0 6 19z"/></svg>'
};

fetch('./data/skills.json')
  .then((r) => { if (!r.ok) throw new Error('Failed to load skills'); return r.json(); })
  .then((data) => {
    skillsContainer.innerHTML = '';
    data.forEach((category) => {
      const meta = CAT_META[category.category] || { color: '#34d399', icon: 'shield', desc: '' };
      const card = document.createElement('article');
      card.className = 'skill-card reveal';
      card.style.setProperty('--cat', meta.color);
      card.innerHTML = `
        <header class="skill-head">
          <span class="skill-icon" aria-hidden="true">${SKILL_ICONS[meta.icon] || SKILL_ICONS.shield}</span>
          <h3 class="skill-title">${category.category}</h3>
          ${meta.featured ? '<span class="skill-badge">Core focus</span>' : ''}
        </header>
        ${meta.desc ? `<p class="skill-desc">${meta.desc}</p>` : ''}
        <ul class="skill-chips" aria-label="${category.category} skills">
          ${category.skills.map((skill) => `<li class="skill-chip">${skill.name}</li>`).join('')}
        </ul>
      `;
      skillsContainer.appendChild(card);
    });
    observe($$('.reveal', skillsContainer));
  })
  .catch((err) => {
    console.error(err);
    skillsContainer.innerHTML = '<p class="contact-note">Skills data is unavailable right now.</p>';
  });

// ---------- Projects (GitHub API with real fallback) ----------
const projectsContainer = $('#projects-container');

// Mirrors the real GitHub repositories — shown if the GitHub API fails or is rate-limited
const fallbackProjects = [
  {
    name: 'fraud-detection',
    description: 'Fraud detection service in Java — transaction risk scoring and anomaly checks.',
    html_url: 'https://github.com/ganeshvadlamuri/fraud-detection',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Java'
  },
  {
    name: 'superstore-data-analysis-aws',
    description: 'AWS data pipeline for Superstore sales analysis (S3, Glue, Athena, QuickSight). Explore data acquisition, storage, querying & visualization.',
    html_url: 'https://github.com/ganeshvadlamuri/superstore-data-analysis-aws',
    stargazers_count: 1,
    forks_count: 0,
    language: null
  },
  {
    name: 'LCCDE-Framework-for-Intrusion-Detection',
    description: 'Leader Class and Confidence Decision Ensemble (LCCDE) — safeguarding smart vehicles from online threats in the Internet of Vehicles (IoV) era.',
    html_url: 'https://github.com/ganeshvadlamuri/LCCDE-Framework-for-Intrusion-Detection',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Jupyter Notebook'
  },
  {
    name: 'Safeguarding-Finances-Detecting-Fraud-through-Machine-Learning',
    description: 'Machine learning approach to detect fraud in financial transactions and keep credit card payments secure.',
    html_url: 'https://github.com/ganeshvadlamuri/Safeguarding-Finances-Detecting-Fraud-through-Machine-Learning',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Jupyter Notebook'
  },
  {
    name: 'Car-Sales-Dashboard-Power-BI',
    description: 'Interactive car sales dashboard built with Power BI — total sales, regional distribution, and trend analysis.',
    html_url: 'https://github.com/ganeshvadlamuri/Car-Sales-Dashboard-Power-BI',
    stargazers_count: 1,
    forks_count: 1,
    language: null
  },
  {
    name: 'decision-kernel',
    description: 'Decision kernel implementation in Python for data-driven decision workflows.',
    html_url: 'https://github.com/ganeshvadlamuri/decision-kernel',
    stargazers_count: 0,
    forks_count: 0,
    language: 'Python'
  }
];

const PROJECT_COLORS = ['#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#22d3ee'];

function renderProjects(projects) {
  projectsContainer.innerHTML = '';
  projects.forEach((repo, idx) => {
    const a = document.createElement('a');
    a.className = 'project reveal';
    a.href = repo.html_url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.setProperty('--cat', PROJECT_COLORS[idx % PROJECT_COLORS.length]);
    a.innerHTML = `
      <div class="project-top">
        <span>${String(idx + 1).padStart(2, '0')} / REPO</span>
        <span class="project-stats">
          <span>${ICONS.star} ${repo.stargazers_count ?? 0}</span>
          <span>${ICONS.fork} ${repo.forks_count ?? 0}</span>
        </span>
      </div>
      <h3>${repo.name.replace(/-/g, ' ')}</h3>
      <p>${repo.description || 'No description provided — explore the repository on GitHub.'}</p>
      <div class="project-foot">
        <span class="project-lang">${repo.language || 'Code'}</span>
        <span class="project-link">View repo ${ICONS.arrow}</span>
      </div>
    `;
    projectsContainer.appendChild(a);
  });
  observe($$('.reveal', projectsContainer));
}

fetch('https://api.github.com/users/ganeshvadlamuri/repos?sort=updated&per_page=100')
  .then((r) => { if (!r.ok) throw new Error('Failed to load projects'); return r.json(); })
  .then((data) => {
    const projects = (Array.isArray(data) ? data : [])
      .filter((repo) => !repo.fork && !repo.archived && repo.name.toLowerCase() !== 'portfolio')
      .slice(0, 6);
    renderProjects(projects.length ? projects : fallbackProjects);
  })
  .catch((err) => {
    console.warn('Using fallback projects:', err);
    renderProjects(fallbackProjects);
  });

