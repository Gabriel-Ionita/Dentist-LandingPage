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

const audienceDialog = document.querySelector('#audience-dialog');
const profileChangeButton = document.querySelector('.profile-change');
const heroImage = document.querySelector('#hero-image');

if (
  audienceDialog instanceof HTMLDialogElement &&
  profileChangeButton instanceof HTMLButtonElement &&
  heroImage instanceof HTMLImageElement
) {
  const audienceChoices = audienceDialog.querySelectorAll('[data-audience]');
  const storageKey = 'little-grove-audience';

  const setAudience = (audience) => {
    document.body.dataset.audience = audience;
    heroImage.src = audience === 'child' ? 'img/Imagine%20copil.jpeg' : 'img/Imagine%20adult.avif';
    heroImage.alt = audience === 'child'
      ? 'Un copil fericit în timpul unei vizite la dentist'
      : 'Un zâmbet adult, îngrijit cu atenție';
  };

  const openAudienceDialog = () => {
    if (!audienceDialog.open) {
      audienceDialog.showModal();
    }
  };

  let savedAudience = null;

  try {
    const storedAudience = window.localStorage.getItem(storageKey);

    if (storedAudience === 'child' || storedAudience === 'adult') {
      savedAudience = storedAudience;
    }
  } catch (error) {
    console.warn('Preferința pentru profil nu a putut fi citită din acest browser.', error);
  }

  if (savedAudience) {
    setAudience(savedAudience);
  } else {
    openAudienceDialog();
  }

  audienceChoices.forEach((choice) => {
    choice.addEventListener('click', () => {
      const audience = choice.getAttribute('data-audience');

      if (audience !== 'child' && audience !== 'adult') {
        return;
      }

      setAudience(audience);

      try {
        window.localStorage.setItem(storageKey, audience);
      } catch (error) {
        console.warn('Preferința a fost aplicată, dar nu a putut fi salvată în acest browser.', error);
      }

      audienceDialog.close();
    });
  });

  audienceDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
  });

  profileChangeButton.addEventListener('click', openAudienceDialog);
}

const currentYear = document.querySelector('#current-year');

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
