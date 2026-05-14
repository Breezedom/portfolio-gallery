document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Render Hero
  // ============================================================
  const hero = portfolioData.hero;
  document.getElementById('heroGreeting').textContent = hero.greeting;
  document.getElementById('heroName').textContent = hero.name;
  document.getElementById('heroTagline').textContent = hero.tagline;
  document.getElementById('heroDesc').textContent = hero.description;

  // ============================================================
  // 2. Render Works Grid
  // ============================================================
  const worksGrid = document.getElementById('worksGrid');
  portfolioData.works.forEach((work, index) => {
    const card = document.createElement('div');
    card.className = 'work-card fade-in-up';
    card.style.transitionDelay = `${index * 0.1}s`;

    const imgHtml = work.image
      ? `<img class="work-card__image" src="${work.image}" alt="${work.title}" loading="lazy">`
      : `<div class="work-card__image--placeholder">[ ${work.category} ]</div>`;

    card.innerHTML = `
      ${imgHtml}
      <div class="work-card__info">
        <p class="work-card__category">${work.category}</p>
        <h3 class="work-card__title">${work.title}</h3>
        <p class="work-card__description">${work.description}</p>
      </div>
    `;
    worksGrid.appendChild(card);
  });

  // ============================================================
  // 3. Render Journal Entries
  // ============================================================
  const timeline = document.getElementById('journalTimeline');
  portfolioData.journal.forEach((entry, index) => {
    const el = document.createElement('div');
    el.className = 'journal-entry fade-in-up';
    el.style.transitionDelay = `${index * 0.15}s`;

    el.innerHTML = `
      <p class="journal-entry__date">${entry.date}</p>
      <div class="journal-entry__card">
        <h3 class="journal-entry__title">${entry.title}</h3>
        <p class="journal-entry__content">${entry.content}</p>
      </div>
    `;
    timeline.appendChild(el);
  });

  // ============================================================
  // 4. Render About
  // ============================================================
  const aboutBio = document.getElementById('aboutBio');
  aboutBio.innerHTML = portfolioData.about.bio.map(p => `<p>${p}</p>`).join('');

  const aboutDetails = document.getElementById('aboutDetails');
  portfolioData.about.details.forEach(detail => {
    const el = document.createElement('div');
    el.className = 'about__detail fade-in-up';
    el.innerHTML = `
      <p class="about__detail-label">${detail.label}</p>
      <p class="about__detail-value">${detail.value}</p>
    `;
    aboutDetails.appendChild(el);
  });

  // ============================================================
  // 5. Render Footer
  // ============================================================
  const footerName = document.querySelector('.footer__name');
  footerName.textContent = portfolioData.hero.name;

  document.getElementById('footerCopyright').textContent = portfolioData.footer.copyright;

  const footerLinks = document.getElementById('footerLinks');
  Object.entries(portfolioData.social).forEach(([key, link]) => {
    const a = document.createElement('a');
    a.href = link.url;
    a.className = 'footer__link';
    a.textContent = link.label;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    footerLinks.appendChild(a);
  });

  // ============================================================
  // 6. Scroll Animations (Intersection Observer)
  // ============================================================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });

  // ============================================================
  // 7. Cursor Glow Effect
  // ============================================================
  const cursorGlow = document.getElementById('cursorGlow');
  let cursorTimeout;

  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.display = 'block';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      clearTimeout(cursorTimeout);
    });

    document.addEventListener('mouseleave', () => {
      cursorTimeout = setTimeout(() => {
        cursorGlow.style.display = 'none';
      }, 300);
    });

    if ('ontouchstart' in window) {
      cursorGlow.style.display = 'none';
    }
  }

  // ============================================================
  // 8. Initialize Navigation
  // ============================================================
  new Navigation();
});
