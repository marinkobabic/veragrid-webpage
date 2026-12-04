// Site-wide settings. Change the contact address here; every page, the sitemap and llms.txt pick it up.
export const SITE = {
  name: 'VeraGrid',
  origin: 'https://www.veragrid.ch',
  email: 'info@veragrid.ch',
  city: 'Zürich',
  country: 'CH',
};

// German is the default (root). Each language has its own URL so search engines index all three.
export const LOCALES = [
  { lang: 'de', path: '/', name: 'Deutsch', ogLocale: 'de_CH', file: 'index.html' },
  { lang: 'fr', path: '/fr/', name: 'Français', ogLocale: 'fr_CH', file: 'fr/index.html' },
  { lang: 'en', path: '/en/', name: 'English', ogLocale: 'en_GB', file: 'en/index.html' },
];
