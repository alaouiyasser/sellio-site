import { fr } from './content/fr';
import { tarifs as frTarifs } from './content/fr-tarifs';
import { faq as frFaq } from './content/fr-faq';
import { ar } from './content/ar';
import { ma } from './content/ma';

// FR at the root, Arabic under /ar, Darija (Arabic letters, French words in Latin) under /ma.
export const LOCALES = {
  fr: { prefix: '', lang: 'fr', dir: 'ltr', label: 'FR' },
  ar: { prefix: '/ar', lang: 'ar', dir: 'rtl', label: 'العربية' },
  ma: { prefix: '/ma', lang: 'ar-MA', dir: 'rtl', label: 'الدارجة' },
};

export const CONTENT = {
  fr: { home: fr, tarifs: frTarifs, faq: frFaq },
  ar,
  ma,
};

/** Page link in a locale: link('ar', '/tarifs') → '/ar/tarifs'; link('fr', '', '#boutique') → '/#boutique'. */
export function link(locale, path = '', hash = '') {
  const p = `${LOCALES[locale].prefix}${path}`;
  return `${p || '/'}${hash}`;
}
