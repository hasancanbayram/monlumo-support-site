(() => {
  const requested = new URLSearchParams(window.location.search).get('lang');
  const browserLanguage = (navigator.language || 'en').toLowerCase();
  const language = requested === 'en' || requested === 'tr'
    ? requested
    : browserLanguage.startsWith('tr') ? 'tr' : 'en';

  document.documentElement.lang = language;
  document.title = `${document.body.dataset[language === 'tr' ? 'titleTr' : 'titleEn']} · Monlumo`;
  document.querySelectorAll('[data-language]').forEach(element => {
    element.hidden = element.dataset.language !== language;
  });

  document.querySelectorAll('a[data-page]').forEach(link => {
    link.setAttribute('href', `/monlumo-support-site/${link.dataset.page}/?lang=${language}`);
  });

  document.querySelectorAll('[data-set-language]').forEach(link => {
    const destination = new URL(window.location.href);
    destination.search = '';
    destination.searchParams.set('lang', link.dataset.setLanguage);
    link.href = destination.pathname + destination.search + destination.hash;
    if (link.dataset.setLanguage === language) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
})();
