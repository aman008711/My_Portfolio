const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

const sectionMap = {
  'home-section': 'Home/home.html',
  'hero-section': 'Hero/hero.html',
  'about-section': 'About/about.html',
  'skills-section': 'Skills/skills.html',
  'projects-section': 'Featured Projects/projects.html',
  'experience-section': 'Experience/experience.html',
  'certifications-section': 'Certifications/certifications.html',
  'contact-section': 'Contact/contact.html',
  'footer-section': 'Footer/footer.html'
};

const fallbackSections = {
  'home-section': `<section class="section hero" id="home">
    <div class="hero-content">
      <p class="eyebrow">Full-Stack Developer • Designer • Problem Solver</p>
      <h1>Building modern web experiences that feel effortless.</h1>
      <p class="lead">
        I create thoughtful digital products with clean interfaces, strong performance,
        and user-centered design.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">View Projects</a>
        <a class="btn btn-secondary" href="#contact">Let's Talk</a>
      </div>
    </div>
  </section>`,
  'hero-section': `<section class="section hero" id="hero">
    <div class="hero-bg" aria-hidden="true">
      <span class="hero-particle particle-one"></span>
      <span class="hero-particle particle-two"></span>
      <span class="hero-particle particle-three"></span>
      <span class="hero-particle particle-four"></span>
    </div>

    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Full-Stack Developer • UI/UX • Product</p>
        <h1>Designing polished web experiences that feel effortless.</h1>
        <p class="hero-tagline">I build modern interfaces with motion, performance, and clarity.</p>

        <div class="type-wrap">
          <span class="type-prefix">I specialize in</span>
          <span class="typed-text" aria-live="polite"></span>
          <span class="cursor" aria-hidden="true"></span>
        </div>

        <p class="lead">Interactive product websites, React apps, and API-driven tools built for growth.</p>

        <div class="hero-actions">
          <a class="btn btn-primary" href="resume.pdf" download>Download Resume</a>
          <a class="btn btn-secondary" href="#projects">View Projects</a>
        </div>

        <div class="github-stats" data-gh-user="octocat" aria-label="GitHub statistics">
          <div>
            <span id="gh-repos">—</span>
            <small>Public repos</small>
          </div>
          <div>
            <span id="gh-followers">—</span>
            <small>Followers</small>
          </div>
          <div>
            <span id="gh-gists">—</span>
            <small>Gists</small>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="profile-card" id="profile-card" aria-label="Profile card">
          <div class="card-glow"></div>
          <div class="card-content">
            <div class="card-avatar">AK</div>
            <h2>Hi, I’m Ak</h2>
            <p>Product-focused engineer building elegant UIs, scalable APIs, and memorable interactions.</p>
            <div class="card-meta">
              <span>React</span>
              <span>Node.js</span>
              <span>Design</span>
            </div>
          </div>
        </div>
        <div class="hero-note">Live projects · fast UI · thoughtful code</div>
      </div>
    </div>

    <a class="scroll-indicator" href="#projects" aria-label="Scroll to projects">
      <span></span>
      <small>Scroll</small>
    </a>
  </section>`,
  'about-section': `<section id="about" class="section">
    <div class="section-heading">
      <p class="eyebrow">About</p>
      <h2>Designing with clarity and engineering with purpose.</h2>
    </div>
    <div class="about-grid">
      <p>
        I’m a developer who enjoys blending visual design, front-end craftsmanship, and
        reliable engineering. My work focuses on turning complex ideas into simple,
        human-centered digital experiences.
      </p>
      <div class="stats">
        <div>
          <strong>5+</strong>
          <span>Years Experience</span>
        </div>
        <div>
          <strong>20+</strong>
          <span>Projects Delivered</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Client Satisfaction</span>
        </div>
      </div>
    </div>
  </section>`,
  'skills-section': `<section id="skills" class="section">
    <div class="section-heading">
      <p class="eyebrow">Skills</p>
      <h2>Tools and technologies I use every day.</h2>
    </div>
    <div class="skills-grid">
      <div class="skill-card">
        <h3>Frontend</h3>
        <p>HTML, CSS, JavaScript, React, TypeScript</p>
      </div>
      <div class="skill-card">
        <h3>Backend</h3>
        <p>Node.js, Express, REST APIs, databases</p>
      </div>
      <div class="skill-card">
        <h3>Design</h3>
        <p>UI systems, wireframes, accessibility, responsive design</p>
      </div>
      <div class="skill-card">
        <h3>Workflow</h3>
        <p>Git, CI/CD, testing, agile collaboration</p>
      </div>
    </div>
  </section>`,
  'projects-section': `<section id="projects" class="section">
    <div class="section-heading">
      <p class="eyebrow">Featured Projects</p>
      <h2>Selected work that shows my range and approach.</h2>
    </div>
    <div class="projects-grid">
      <article class="project-card">
        <h3>Product Dashboard</h3>
        <p>A premium analytics dashboard designed for fast decision-making and clarity.</p>
        <a href="#contact">See Case Study</a>
      </article>
      <article class="project-card">
        <h3>Brand Landing Page</h3>
        <p>A polished launch site with storytelling, motion, and conversion-focused UI.</p>
        <a href="#contact">See Case Study</a>
      </article>
      <article class="project-card">
        <h3>Workflow Platform</h3>
        <p>An internal tool that simplifies operations and improves daily team efficiency.</p>
        <a href="#contact">See Case Study</a>
      </article>
    </div>
  </section>`,
  'experience-section': `<section id="experience" class="section">
    <div class="section-heading">
      <p class="eyebrow">Experience</p>
      <h2>Professional milestones and growth.</h2>
    </div>
    <div class="timeline">
      <div class="timeline-item">
        <h3>Senior Frontend Developer</h3>
        <p>2022 — Present</p>
        <p>Led product interfaces and delivered high-impact experiences for clients.</p>
      </div>
      <div class="timeline-item">
        <h3>Web Developer</h3>
        <p>2019 — 2022</p>
        <p>Built responsive websites, content systems, and conversion-focused features.</p>
      </div>
    </div>
  </section>`,
  'certifications-section': `<section id="certifications" class="section">
    <div class="section-heading">
      <p class="eyebrow">Certifications</p>
      <h2>Credentials that support my craft.</h2>
    </div>
    <div class="cert-grid">
      <div class="cert-card">Google UX Design</div>
      <div class="cert-card">Meta Front-End Developer</div>
      <div class="cert-card">AWS Cloud Practitioner</div>
    </div>
  </section>`,
  'contact-section': `<section id="contact" class="section">
    <div class="section-heading">
      <p class="eyebrow">Contact</p>
      <h2>Let’s build something meaningful together.</h2>
    </div>
    <form class="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea rows="5" placeholder="Tell me about your project" required></textarea>
      <button class="btn btn-primary" type="submit">Send Message</button>
    </form>
  </section>`,
  'footer-section': `<footer class="site-footer">
    <p>© <span id="year"></span> YourName. All rights reserved.</p>
    <div class="footer-links">
      <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  </footer>`
};

async function loadSection(id, filePath) {
  const container = document.getElementById(id);
  if (!container) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Failed to load ${filePath}`);
    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    container.innerHTML = fallbackSections[id] || '<p class="error">Section content unavailable.</p>';
  }
}

async function init() {
  for (const [id, filePath] of Object.entries(sectionMap)) {
    await loadSection(id, filePath);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  setupHeroEffects();
}

const heroTypedPhrases = [
  'React applications.',
  'API-first products.',
  'motion-rich interfaces.',
  'performance-driven builds.'
];
let heroPhraseIndex = 0;
let heroCharacterIndex = 0;
let heroTypingForward = true;

function typeHeroText() {
  const textEl = document.querySelector('.typed-text');
  if (!textEl) return;

  const currentPhrase = heroTypedPhrases[heroPhraseIndex];
  if (heroTypingForward) {
    heroCharacterIndex += 1;
    textEl.textContent = currentPhrase.slice(0, heroCharacterIndex);

    if (heroCharacterIndex === currentPhrase.length) {
      heroTypingForward = false;
      setTimeout(typeHeroText, 1500);
      return;
    }
  } else {
    heroCharacterIndex -= 1;
    textEl.textContent = currentPhrase.slice(0, heroCharacterIndex);

    if (heroCharacterIndex === 0) {
      heroTypingForward = true;
      heroPhraseIndex = (heroPhraseIndex + 1) % heroTypedPhrases.length;
    }
  }

  const delay = heroTypingForward ? 80 : 40;
  setTimeout(typeHeroText, delay);
}

function setupProfileCardMotion() {
  const card = document.getElementById('profile-card');
  if (!card) return;

  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tiltX = ((x / rect.width) - 0.5) * 18;
    const tiltY = ((y / rect.height) - 0.5) * -18;

    card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    card.dataset.hover = 'true';
  });

  card.addEventListener('pointerleave', () => {
    card.dataset.hover = 'false';
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  });
}

async function fetchGithubStats() {
  const statsRoot = document.querySelector('.github-stats');
  if (!statsRoot) return;

  const username = statsRoot.dataset.ghUser || 'octocat';
  const reposEl = document.getElementById('gh-repos');
  const followersEl = document.getElementById('gh-followers');
  const gistsEl = document.getElementById('gh-gists');

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error('GitHub stats unavailable');
    const data = await response.json();

    reposEl.textContent = data.public_repos ?? '—';
    followersEl.textContent = data.followers ?? '—';
    gistsEl.textContent = data.public_gists ?? '—';
  } catch (error) {
    reposEl.textContent = '—';
    followersEl.textContent = '—';
    gistsEl.textContent = '—';
  }
}

function setupHeroEffects() {
  typeHeroText();
  setupProfileCardMotion();
  fetchGithubStats();
}

init();
