const currentUrl = new URL(window.location.href);
const language = currentUrl.searchParams.get('lang') === 'de' ? 'de' : 'ro';

document.documentElement.lang = language;

if (language === 'de') {
  document.querySelectorAll('[data-de]').forEach((element) => {
    element.textContent = element.dataset.de;
  });
  document.querySelectorAll('[data-de-href]').forEach((element) => {
    element.href = element.dataset.deHref;
  });
  document.querySelectorAll('[data-de-label]').forEach((element) => {
    element.setAttribute('aria-label', element.dataset.deLabel);
  });
  document.querySelectorAll('[data-de-alt]').forEach((image) => {
    image.alt = image.dataset.deAlt;
  });
  document.querySelectorAll('a[data-page]').forEach((link) => {
    const destination = new URL(link.href);
    destination.searchParams.set('lang', language);
    link.href = destination.href;
  });
}

const languages = document.querySelector('.languages');
languages.querySelectorAll('[data-language]').forEach((link) => {
  const destination = new URL(currentUrl);
  const targetLanguage = link.dataset.language;

  if (targetLanguage === 'ro') {
    destination.searchParams.delete('lang');
  } else {
    destination.searchParams.set('lang', targetLanguage);
  }

  link.href = destination.href;
  if (targetLanguage === language) link.setAttribute('aria-current', 'true');
});
languages.hidden = false;

const menu = document.querySelector('.menu');

document.addEventListener('click', (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
