class Navigation {
  constructor() {
    this.header = document.getElementById('header');
    this.nav = document.getElementById('nav');
    this.hamburger = document.getElementById('hamburger');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.sections = document.querySelectorAll('section[id]');
    this.backToTop = document.getElementById('backToTop');

    this.init();
  }

  init() {
    this.smoothScroll();
    this.scrollSpy();
    this.headerShrink();
    this.mobileMenu();
    this.backToTopHandler();
  }

  smoothScroll() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (this.nav.classList.contains('open')) {
          this.nav.classList.remove('open');
          this.hamburger.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
  }

  scrollSpy() {
    window.addEventListener('scroll', () => {
      let current = '';
      const scrollY = window.scrollY;
      this.sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
      this.navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === current);
      });
    }, { passive: true });
  }

  headerShrink() {
    window.addEventListener('scroll', () => {
      this.header.classList.toggle('header--scrolled', window.scrollY > 100);
    }, { passive: true });
  }

  mobileMenu() {
    this.hamburger.addEventListener('click', () => {
      const isOpen = this.nav.classList.toggle('open');
      this.hamburger.classList.toggle('active');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  backToTopHandler() {
    window.addEventListener('scroll', () => {
      this.backToTop.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });

    this.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
