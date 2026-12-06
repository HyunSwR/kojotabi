// Langues du site et petits textes d'interface (menus, boutons).
// Les textes japonais doivent être relus par un natif avant publication.

export const languages = {
  ja: '日本語',
  en: 'English',
  fr: 'Français',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ja';

export const ui = {
  ja: {
    'site.status': '[À COMPLÉTER — texte japonais à faire relire]',
    'contact.language': '[À COMPLÉTER — « Les échanges se font en anglais » en japonais]',
  },
  en: {
    'site.status': 'Website in preparation.',
    'contact.language': 'All communication is in English.',
  },
  fr: {
    'site.status': 'Site en préparation.',
    'contact.language': 'Les échanges se font en anglais.',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['en']): string {
  return ui[lang][key] ?? ui.en[key];
}
