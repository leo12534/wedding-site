// Loaded with `defer`, so the DOM is ready. Handles the mobile menu and the intro photos' mouse drift;
// all animation is CSS.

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

// ---------------------------------------------------------------------------
// Intro photos drift with the mouse (desktop, home pages)
// All other motion is in the CSS. Here we only pass the mouse position to CSS as
// --follow-x/--follow-y; the CSS transition on the photos does the easing.
// ---------------------------------------------------------------------------
const intro = document.querySelector('.intro');
const floatingImages = [...document.querySelectorAll('.intro__photos img')];

const handleIntroMouseMove = (event) => {
  const { innerWidth: ww, innerHeight: hh } = window;
  const mouseY = Math.abs(event.clientY - intro.getBoundingClientRect().top);

  floatingImages.forEach((img) => {
    const direction = img.dataset.direction === 'right' ? -1 : 1;
    const multiplier = Number(img.dataset.multiplier);
    img.style.setProperty('--follow-x', `${((direction * (event.clientX - ww / 2)) / multiplier) * 2}px`);
    img.style.setProperty('--follow-y', `${(direction * (mouseY - hh / 2)) / multiplier}px`);
  });
};

const syncFloatingImages = () => {
  if (desktopQuery.matches) {
    intro.addEventListener('mousemove', handleIntroMouseMove);
  } else {
    intro.removeEventListener('mousemove', handleIntroMouseMove);
    floatingImages.forEach((img) => img.style.removeProperty('--follow-x') || img.style.removeProperty('--follow-y'));
  }
};

if (intro && floatingImages.length > 0 && !prefersReducedMotion) {
  syncFloatingImages();
  desktopQuery.addEventListener('change', syncFloatingImages);
}
