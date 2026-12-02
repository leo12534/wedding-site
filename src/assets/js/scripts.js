// Loaded with `defer`, so the DOM is ready and GSAP (also deferred, listed first) is available.

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktopQuery = window.matchMedia('(min-width: 62em)');

// ---------------------------------------------------------------------------
// Mobile navigation
// ---------------------------------------------------------------------------
const hamburger = document.querySelector('.nav-toggle');
const headerNavigation = document.querySelector('.primary-header__navigation');

if (hamburger && headerNavigation) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    headerNavigation.classList.toggle('is-open', !isOpen);
  });
}

// Everything below is decorative motion.
if (!prefersReducedMotion && window.gsap) {
  // -------------------------------------------------------------------------
  // Intro photos drift with the mouse (desktop, home page only)
  // -------------------------------------------------------------------------
  const intro = document.querySelector('.intro');
  const floatingImages = [...document.querySelectorAll('.intro__photos img')].map((img) => ({
    direction: img.dataset.direction === 'right' ? -1 : 1,
    multiplier: Number(img.dataset.multiplier),
    moveX: gsap.quickTo(img, 'x', { duration: 3, ease: 'back.out' }),
    moveY: gsap.quickTo(img, 'y', { duration: 3, ease: 'back.out' }),
  }));

  const handleIntroMouseMove = (event) => {
    const { innerWidth: ww, innerHeight: hh } = window;
    const mouseY = Math.abs(event.clientY - intro.getBoundingClientRect().top);

    floatingImages.forEach(({ direction, multiplier, moveX, moveY }) => {
      moveX(((direction * (event.clientX - ww / 2)) / multiplier) * 2);
      moveY((direction * (mouseY - hh / 2)) / multiplier);
    });
  };

  const syncFloatingImages = () => {
    if (!intro || floatingImages.length === 0) return;
    if (desktopQuery.matches) {
      intro.addEventListener('mousemove', handleIntroMouseMove);
    } else {
      intro.removeEventListener('mousemove', handleIntroMouseMove);
      floatingImages.forEach(({ moveX, moveY }) => {
        moveX(0);
        moveY(0);
      });
    }
  };

  syncFloatingImages();
  desktopQuery.addEventListener('change', syncFloatingImages);

  // -------------------------------------------------------------------------
  // Hero entrance
  // -------------------------------------------------------------------------
  gsap
    .timeline({ defaults: { ease: 'back.out(1.7)' } })
    .set('.js-reveal', { opacity: 0 })
    .set('.primary-header, .primary-header__ring', { yPercent: -500 })
    .set('.page-title', { yPercent: 500 })
    .set('.page-subtitle', { xPercent: -500 })
    .to('.primary-header', { opacity: 1, yPercent: 0 }, 0.5)
    .to('.primary-header__navigation', { opacity: 1, yPercent: 0 })
    .set('.primary-header__ring', { scale: 1.75 })
    .to('.primary-header__ring', { opacity: 1, duration: 1.5, scale: 1, yPercent: 0, ease: 'bounce.out' }, '<')
    .to('.primary-header__ring', { duration: 0.5, rotate: 20, yoyo: true, repeat: 1, ease: 'power1.out' }, '-=1.5')
    .set('.page-title', { scale: 3 })
    .to('.page-title', { opacity: 1, yPercent: 0, scale: 1, duration: 0.75 }, '+=0.3')
    .set('.primary-header__content picture', { scale: 0, yPercent: 500 })
    .to(
      '.primary-header__content picture',
      { opacity: 1, scale: 1, duration: 0.95, stagger: { each: 0.2, from: 'random' }, yPercent: 0 },
      '+=0.5'
    )
    .to('.page-date', { opacity: 1 }, '+=0.25')
    .to('.page-subtitle', { opacity: 1, xPercent: 0 }, '+=0.25');

  // -------------------------------------------------------------------------
  // Hero photos lift slightly as the header scrolls away
  // -------------------------------------------------------------------------
  if (window.ScrollTrigger) {
    document.querySelectorAll('.primary-header__content picture').forEach((picture) => {
      ScrollTrigger.create({
        trigger: '.primary-header',
        start: 'center center',
        end: 'bottom center',
        scrub: 2,
        animation: gsap.timeline().to(picture, {
          yPercent: gsap.utils.random(-10, -5),
          scale: gsap.utils.random(1, 1.02),
          padding: '4px',
        }),
      });
    });
  }

  // -------------------------------------------------------------------------
  // Footer heart pulse
  // -------------------------------------------------------------------------
  gsap.to('.footer__heart', {
    transformOrigin: '50% 50%',
    scale: 1.5,
    rotate: -5,
    repeat: -1,
    yoyo: true,
  });
}
