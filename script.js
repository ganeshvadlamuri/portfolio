// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const menuLinks = mobileMenu.querySelectorAll('a');

function setMenuOpen(open) {
  mobileMenu.classList.toggle('active', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
}

mobileMenuBtn.addEventListener('click', () => setMenuOpen(true));
closeMenu.addEventListener('click', () => setMenuOpen(false));
menuLinks.forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
    setMenuOpen(false);
    mobileMenuBtn.focus();
  }
});

// Back to Top
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.style.display = window.scrollY > 300 ? 'flex' : 'none';
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Typing Effect
const roles = ['Senior Software Engineer', 'Full Stack Developer', 'Cloud Architect', 'Microservices Expert'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById('typing');

function type() {
  const current = roles[roleIndex];
  typingEl.textContent = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);
  
  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  
  setTimeout(type, isDeleting ? 50 : 100);
}
type();

// Counter Animation
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  let count = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.ceil(count);
    }
  }, 30);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Load Experience with Error Handling
fetch('./data/experience.json')
  .then(r => {
    if (!r.ok) throw new Error('Failed to load experience');
    return r.json();
  })
  .then(data => {
    const container = document.getElementById('exp-container');
    container.innerHTML = '';
    
    // Create timeline container
    const timeline = document.createElement('div');
    timeline.className = 'relative timeline-line pl-8 md:pl-12 space-y-12';
    
    data.forEach((exp, idx) => {
      const isPresent = !exp.end;
      const startDate = new Date(exp.start).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      const endDate = exp.end ? new Date(exp.end).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present';
      const duration = exp.end ? 
        Math.round((new Date(exp.end) - new Date(exp.start)) / (1000 * 60 * 60 * 24 * 30)) + ' mos' : 
        'Current';
      
      const div = document.createElement('div');
      div.className = 'relative group';
      
      // Fallback logo details if Clearbit fails
      const fallbackLogo = `<div class="fallback-logo w-12 h-12 rounded-lg bg-gradient-to-br from-accent/20 to-blue/20 flex items-center justify-center font-bold text-accent border border-accent/30">${exp.company.substring(0, 2).toUpperCase()}</div>`;
      const logoHtml = exp.logo ? 
        `<img src="${exp.logo}" alt="${exp.company} Logo" class="w-12 h-12 rounded-lg object-contain bg-white/5 p-1 border border-white/10" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden'); this.nextElementSibling.classList.add('flex');">${fallbackLogo.replace('fallback-logo', 'fallback-logo hidden')}` : 
        fallbackLogo;

      div.innerHTML = `
        <!-- Timeline node dot -->
        <div class="absolute -left-10 md:-left-12 top-8 w-6 h-6 rounded-full bg-accent border-4 border-black shadow-[0_0_12px_rgba(16,185,129,0.5)] group-hover:scale-115 transition-all"></div>
        
        <!-- Content card -->
        <div class="glass rounded-2xl p-8 hover:glow transition-all duration-300 ${isPresent ? 'ring-2 ring-accent' : ''}">
          <div class="flex items-start gap-4 mb-4 flex-wrap">
            ${logoHtml}
            <div class="flex-1">
              <h3 class="text-2xl font-bold gradient-rainbow mb-1">${exp.role}</h3>
              <p class="text-lg accent font-semibold">${exp.company}</p>
              <p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                <i data-lucide="map-pin" class="w-4 h-4 text-gray-500"></i> ${exp.location}
              </p>
            </div>
            ${isPresent ? '<span class="px-4 py-2 bg-accent text-black font-bold rounded-full text-sm">CURRENT</span>' : ''}
          </div>
          
          <!-- Duration badges -->
          <div class="flex gap-3 mb-6 flex-wrap">
            <span class="px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-xs font-semibold text-accent flex items-center gap-1.5">
              <i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${startDate} &rarr; ${endDate}
            </span>
            <span class="px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs font-semibold text-blue-300 flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3.5 h-3.5"></i> ${duration}
            </span>
          </div>
          
          <!-- Highlights -->
          <ul class="mb-6 space-y-2">
            ${exp.highlights.map(highlight => `
              <li class="flex items-start gap-3 text-gray-300">
                <span class="text-accent font-bold mt-0.5">&bull;</span>
                <span>${highlight}</span>
              </li>
            `).join('')}
          </ul>
          
          <!-- Tech Stack -->
          <div class="flex flex-wrap gap-2">
            ${exp.technologies.map(tech => `
              <span class="px-2.5 py-1 bg-gradient-to-r from-accent/10 to-blue/10 border border-accent/30 rounded-lg text-xs font-medium text-gray-200 hover:border-accent/50 transition-colors">
                ${tech}
              </span>
            `).join('')}
          </div>
        </div>
      `;
      timeline.appendChild(div);
    });
    
    container.appendChild(timeline);
    lucide.createIcons();
  })
  .catch(err => {
    document.getElementById('exp-container').innerHTML = '<p class="text-center text-gray-500">Experience data unavailable</p>';
    console.error(err);
  });

// Load Skills with Error Handling
fetch('./data/skills.json')
  .then(r => {
    if (!r.ok) throw new Error('Failed to load skills');
    return r.json();
  })
  .then(data => {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';
    
    // Define colors for each category
    const categoryColors = {
      'Programming Languages': { bg: 'from-pink-500 to-rose-500', text: 'accent-pink', icon: 'code' },
      'Cloud Platforms': { bg: 'from-blue-500 to-cyan-500', text: 'accent-blue', icon: 'cloud' },
      'Databases': { bg: 'from-green-500 to-emerald-500', text: 'accent', icon: 'database' },
      'DevOps & CI/CD': { bg: 'from-orange-500 to-red-500', text: 'accent-orange', icon: 'git-branch' },
      'Frameworks & Tools': { bg: 'from-purple-500 to-indigo-500', text: 'accent-purple', icon: 'tool' },
      'Data & Analytics': { bg: 'from-yellow-500 to-amber-500', text: 'accent-orange', icon: 'bar-chart' },
      'AI & Machine Learning': { bg: 'from-violet-500 to-purple-500', text: 'accent-purple', icon: 'cpu' }
    };
    
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(350px, 1fr))';
    container.style.gap = '1.5rem';
    
    data.forEach((category) => {
      const colors = categoryColors[category.category] || { bg: 'from-accent to-blue-400', text: 'accent', icon: 'terminal' };
      
      const div = document.createElement('div');
      div.className = 'glass rounded-2xl p-8 hover:glow transition-all duration-300 h-full';
      
      // Category header
      let header = `
        <div class="mb-8">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 rounded-lg bg-gradient-to-br ${colors.bg} flex items-center justify-center text-white font-bold text-lg">
              <i data-lucide="${colors.icon}" class="w-6 h-6"></i>
            </div>
            <h3 class="text-xl font-bold ${colors.text}">${category.category}</h3>
          </div>
          <div class="h-1 bg-gradient-to-r ${colors.bg} rounded-full w-full opacity-70"></div>
        </div>
        
        <div class="space-y-4">
      `;
      
      // Skills with progress bars
      category.skills.forEach(skill => {
        header += `
          <div class="skill-item">
            <div class="flex justify-between items-center text-sm font-semibold mb-1">
              <span class="text-gray-300">${skill.name}</span>
              <span class="text-xs ${colors.text} font-bold">${skill.level}%</span>
            </div>
            <div class="skill-progress-bg">
              <div class="skill-progress-fill bg-gradient-to-r ${colors.bg}" style="width: 0%;" data-level="${skill.level}"></div>
            </div>
          </div>
        `;
      });
      
      header += `</div>`;
      div.innerHTML = header;
      container.appendChild(div);
    });
    
    lucide.createIcons();
    
    // Animate progress bars after insertion
    setTimeout(() => {
      document.querySelectorAll('.skill-progress-fill').forEach(bar => {
        bar.style.width = bar.dataset.level + '%';
      });
    }, 150);
  })
  .catch(err => {
    document.getElementById('skills-container').innerHTML = '<p class="text-center text-gray-500">Skills data unavailable</p>';
    console.error(err);
  });

// Static Fallback Projects — mirrors the real GitHub repositories in case the GitHub API fails or is rate-limited
const fallbackProjects = [
  {
    name: "fraud-detection",
    description: "Fraud detection service in Java — transaction risk scoring and anomaly checks.",
    html_url: "https://github.com/ganeshvadlamuri/fraud-detection",
    stargazers_count: 0,
    forks_count: 0,
    language: "Java"
  },
  {
    name: "superstore-data-analysis-aws",
    description: "AWS data pipeline for Superstore sales analysis (S3, Glue, Athena, QuickSight). Explore data acquisition, storage, querying & visualization.",
    html_url: "https://github.com/ganeshvadlamuri/superstore-data-analysis-aws",
    stargazers_count: 1,
    forks_count: 0,
    language: null
  },
  {
    name: "LCCDE-Framework-for-Intrusion-Detection",
    description: "Leader Class and Confidence Decision Ensemble (LCCDE) — safeguarding smart vehicles from online threats in the Internet of Vehicles (IoV) era.",
    html_url: "https://github.com/ganeshvadlamuri/LCCDE-Framework-for-Intrusion-Detection",
    stargazers_count: 0,
    forks_count: 0,
    language: "Jupyter Notebook"
  },
  {
    name: "Safeguarding-Finances-Detecting-Fraud-through-Machine-Learning",
    description: "Machine learning approach to detect fraud in financial transactions and keep credit card payments secure.",
    html_url: "https://github.com/ganeshvadlamuri/Safeguarding-Finances-Detecting-Fraud-through-Machine-Learning",
    stargazers_count: 0,
    forks_count: 0,
    language: "Jupyter Notebook"
  },
  {
    name: "Car-Sales-Dashboard-Power-BI",
    description: "Interactive car sales dashboard built with Power BI — total sales, regional distribution, and trend analysis.",
    html_url: "https://github.com/ganeshvadlamuri/Car-Sales-Dashboard-Power-BI",
    stargazers_count: 1,
    forks_count: 1,
    language: null
  },
  {
    name: "decision-kernel",
    description: "Decision kernel implementation in Python for data-driven decision workflows.",
    html_url: "https://github.com/ganeshvadlamuri/decision-kernel",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python"
  }
];

function renderProjects(projectsData) {
  const container = document.getElementById('projects-container');
  container.innerHTML = '';
  
  const colors = [
    { bg: 'from-blue-500 to-cyan-500', text: 'text-blue-300', border: 'border-blue-400' },
    { bg: 'from-purple-500 to-pink-500', text: 'text-purple-300', border: 'border-purple-400' },
    { bg: 'from-green-500 to-emerald-500', text: 'text-green-300', border: 'border-green-400' },
    { bg: 'from-orange-500 to-red-500', text: 'text-orange-300', border: 'border-orange-400' },
    { bg: 'from-indigo-500 to-violet-500', text: 'text-indigo-300', border: 'border-indigo-400' },
    { bg: 'from-pink-500 to-rose-500', text: 'text-pink-300', border: 'border-pink-400' }
  ];
  
  projectsData.forEach((repo, idx) => {
    const color = colors[idx % colors.length];
    const a = document.createElement('a');
    a.href = repo.html_url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'group';
    a.innerHTML = `
      <div class="glass rounded-2xl p-8 hover:glow transition-all duration-300 h-full relative overflow-hidden">
        <!-- Top gradient border -->
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color.bg}"></div>
        
        <!-- Header with icon and stats -->
        <div class="flex items-start justify-between mb-6">
          <div class="w-12 h-12 rounded-lg bg-gradient-to-br ${color.bg} flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
            <i data-lucide="package" class="w-6 h-6"></i>
          </div>
          <div class="flex gap-3">
            <span class="px-2.5 py-1 bg-yellow-500/20 border border-yellow-400/50 rounded text-xs font-bold text-yellow-300 flex items-center gap-1">
              <i data-lucide="star" class="w-3.5 h-3.5 text-yellow-300"></i> ${repo.stargazers_count}
            </span>
            <span class="px-2.5 py-1 bg-purple-500/20 border border-purple-400/50 rounded text-xs font-bold text-purple-300 flex items-center gap-1">
              <i data-lucide="git-fork" class="w-3.5 h-3.5 text-purple-300"></i> ${repo.forks_count}
            </span>
          </div>
        </div>
        
        <!-- Title -->
        <h3 class="text-xl font-bold mb-3 ${color.text} group-hover:scale-105 transition-transform origin-left">${repo.name}</h3>
        
        <!-- Description -->
        <p class="text-sm text-gray-400 mb-6 line-clamp-2">${repo.description || 'No description available'}</p>
        
        <!-- Language tag -->
        ${repo.language ? `<div class="flex gap-2 flex-wrap mb-4">
          <span class="px-3 py-1.5 bg-gradient-to-r ${color.bg} rounded-full text-xs font-semibold text-white shadow-lg">
            ${repo.language}
          </span>
        </div>` : ''}
        
        <!-- View button -->
        <div class="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <span class="inline-block px-4 py-2 bg-gradient-to-r ${color.bg} text-white font-bold rounded-lg text-sm">
            View Project &rarr;
          </span>
        </div>
      </div>
    `;
    container.appendChild(a);
  });
  lucide.createIcons();
}

// Load Projects from GitHub API with fallback.
// Forks, archived repos and this portfolio repo itself are filtered out.
fetch('https://api.github.com/users/ganeshvadlamuri/repos?sort=updated&per_page=100')
  .then(r => {
    if (!r.ok) throw new Error('Failed to load projects');
    return r.json();
  })
  .then(data => {
    const projects = (Array.isArray(data) ? data : [])
      .filter(repo => !repo.fork && !repo.archived && repo.name.toLowerCase() !== 'portfolio')
      .slice(0, 6);
    renderProjects(projects.length ? projects : fallbackProjects);
  })
  .catch(err => {
    console.warn('Using fallback local projects due to rate-limit/error:', err);
    renderProjects(fallbackProjects);
  });

// Initial Lucide parse for non-dynamic elements on window load
window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
});
