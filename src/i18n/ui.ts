// Langues du site, adresses des pages et petits textes d'interface.
// Tous les textes japonais doivent être relus par un natif avant publication.

export const languages = {
  ja: '日本語',
  en: 'English',
  fr: 'Français',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ja';
export const langs = Object.keys(languages) as Lang[];

// Adresse de chaque page, par langue (sans la langue ni les barres obliques).
const slugs = {
  home: { ja: '', en: '', fr: '' },
  plans: { ja: 'plans', en: 'sessions', fr: 'formules' },
  chateaux: { ja: 'chateaux', en: 'chateaux', fr: 'chateaux' },
  faq: { ja: 'faq', en: 'plan-your-trip', fr: 'preparer-son-voyage' },
  contact: { ja: 'contact', en: 'contact', fr: 'contact' },
  legal: { ja: 'legal', en: 'legal', fr: 'mentions-legales' },
  terms: { ja: 'terms', en: 'terms', fr: 'cgv' },
  privacy: { ja: 'privacy', en: 'privacy', fr: 'confidentialite' },
  imageRights: { ja: 'image-rights', en: 'image-rights', fr: 'droit-a-l-image' },
} as const;

export type PageKey = keyof typeof slugs;

/** Adresse complète d'une page, ex. path('fr', 'plans') → /formules/ en français. */
export function path(lang: Lang, page: PageKey, sub?: string): string {
  const parts = [lang, slugs[page][lang], sub].filter(Boolean);
  return `${import.meta.env.BASE_URL}${parts.join('/')}/`;
}

export const ui = {
  ja: {
    'meta.description': '[À RELIRE] ロワールの古城で撮る、旅のポートレート撮影。新婚旅行、前撮り、家族旅行に。',
    'nav.plans': '撮影プラン',
    'nav.chateaux': '古城',
    'nav.faq': '旅の準備',
    'nav.contact': 'お問い合わせ',
    'nav.menu': 'メニュー',
    'nav.languages': '言語',
    'book.cta': '予約・お問い合わせ',
    'photo.soon': '写真準備中',
    'home.title': 'ロワールの古城で、<br />旅の一日を写真に。',
    'home.lead': '新婚旅行、前撮り、家族旅行。古城を背景にしたポートレート撮影です。',
    'home.chateaux': '撮影できる古城',
    'home.chateaux.all': '古城の一覧を見る',
    'home.about': 'フォトグラファー',
    'home.about.text': '[À COMPLÉTER — présentation du photographe en quelques lignes, traduite et relue]',
    'home.language': 'やりとりは英語です',
    'home.plans': '撮影プラン',
    'home.plans.more': '料金・撮影の流れ・写真のお渡し',
    'plan.wedding': '新婚旅行・前撮り',
    'plan.family': '家族',
    'plan.creator': 'インフルエンサー',
    'legal.legal': '法的表示',
    'legal.terms': '利用規約',
    'legal.privacy': 'プライバシーポリシー',
    'legal.imageRights': '肖像権について',
  },
  en: {
    'meta.description': 'Portrait sessions in the châteaux of the Loire Valley, for honeymoons, pre-wedding shoots and family trips.',
    'nav.plans': 'Sessions',
    'nav.chateaux': 'Châteaux',
    'nav.faq': 'Plan your trip',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.languages': 'Language',
    'book.cta': 'Book a session',
    'photo.soon': 'Photo coming soon',
    'home.title': 'A day in the Loire châteaux, told in portraits.',
    'home.lead': 'Honeymoons, pre-wedding shoots, family trips: portrait sessions with a château as your backdrop.',
    'home.chateaux': 'Where we shoot',
    'home.chateaux.all': 'See all châteaux',
    'home.about': 'Your photographer',
    'home.about.text': '[À COMPLÉTER — short introduction of the photographer]',
    'home.language': 'All communication is in English',
    'home.plans': 'Sessions',
    'home.plans.more': 'Prices, how a session works, photo delivery',
    'plan.wedding': 'Honeymoon & pre-wedding',
    'plan.family': 'Family',
    'plan.creator': 'Creators & influencers',
    'legal.legal': 'Legal notice',
    'legal.terms': 'Terms of sale',
    'legal.privacy': 'Privacy',
    'legal.imageRights': 'Image rights',
  },
  fr: {
    'meta.description': 'Séances photo portrait dans les châteaux de la Loire : voyage de noces, pré-mariage, voyage en famille.',
    'nav.plans': 'Formules',
    'nav.chateaux': 'Châteaux',
    'nav.faq': 'Préparer son voyage',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.languages': 'Langue',
    'book.cta': 'Réserver une séance',
    'photo.soon': 'Photo à venir',
    'home.title': 'Une journée dans les châteaux de la Loire, en portraits.',
    'home.lead': 'Voyage de noces, séance pré-mariage, voyage en famille : des portraits avec un château pour décor.',
    'home.chateaux': 'Les châteaux',
    'home.chateaux.all': 'Voir tous les châteaux',
    'home.about': 'Le photographe',
    'home.about.text': '[À COMPLÉTER — présentation du photographe en quelques lignes]',
    'home.language': 'Les échanges se font en anglais',
    'home.plans': 'Formules',
    'home.plans.more': 'Tarifs, déroulé de la séance, livraison des photos',
    'plan.wedding': 'Voyage de noces et pré-mariage',
    'plan.family': 'Famille',
    'plan.creator': 'Créateurs et influenceurs',
    'legal.legal': 'Mentions légales',
    'legal.terms': 'CGV',
    'legal.privacy': 'Confidentialité',
    'legal.imageRights': "Droit à l'image",
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui.en[key];
}
