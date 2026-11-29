const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuToggle && primaryNav) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Închide meniul' : 'Deschide meniul');
    primaryNav.classList.toggle('is-open', isOpen);
  };

  menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  primaryNav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.matchMedia('(min-width: 681px)').addEventListener('change', (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  });
}

const heroImage = document.querySelector('#hero-image');

if (heroImage instanceof HTMLImageElement) {
  const carouselSlides = [
    { src: 'img/Imagine%20adult.avif', alt: 'Un zâmbet adult, îngrijit cu atenție', isLogo: false },
    { src: 'img/Imagine%20copil.jpeg', alt: 'Un copil fericit în timpul unei vizite la dentist', isLogo: false },
    { src: 'img/molaris%20logo.jpg', alt: 'Logo Mollaris Dental Clinic', isLogo: true }
  ];
  let carouselIndex = 0;
 
  window.setInterval(() => {
    carouselIndex = (carouselIndex + 1) % carouselSlides.length;
    heroImage.classList.add('is-changing');

    window.setTimeout(() => {
      heroImage.src = carouselSlides[carouselIndex].src;
      heroImage.alt = carouselSlides[carouselIndex].alt;
      heroImage.classList.toggle('is-logo', carouselSlides[carouselIndex].isLogo);
      heroImage.classList.remove('is-changing');
    }, 180);
  }, 4000);
}

const currentYear = document.querySelector('#current-year');

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
