// @ts-check
import { defineConfig } from 'astro/config';

// Adresse du site et sous-dossier : fournis automatiquement par GitHub Actions
// au moment de la publication (voir .github/workflows/deploy.yml).
// En local, le site tourne simplement sur http://localhost:4321/
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  i18n: {
    locales: ['ja', 'en', 'fr'],
    defaultLocale: 'ja',
    routing: {
      // Chaque langue a son dossier : /ja/, /en/, /fr/
      prefixDefaultLocale: true,
      // La racine du site renvoie vers /ja/ (voir src/pages/index.astro)
      redirectToDefaultLocale: false,
    },
  },
});
