// Description des contenus du site (textes en Markdown dans src/content/).
// Chaque fichier est rangé par langue : src/content/<type>/<ja|en|fr>/<fichier>.md
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Une fiche par château et par langue.
const chateaux = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chateaux' }),
  schema: z.object({
    title: z.string(), // titre de la page dans la langue de la fiche
    nameJa: z.string(), // nom du château en japonais (titre et adresse de la page)
    order: z.number().default(0), // ordre d'affichage dans l'index
    draft: z.boolean().default(true), // une fiche reste masquée tant qu'elle n'est pas prête
  }),
});

// Pages de texte : accueil, formules, contact, pages légales…
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});

// Questions fréquentes / Préparer son voyage.
const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    category: z.enum(['acces', 'vtc', 'billets', 'saisons', 'tenue', 'paiement', 'annulation']),
    order: z.number().default(0),
    draft: z.boolean().default(true),
  }),
});

export const collections = { chateaux, pages, faq };
