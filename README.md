# Site photo portrait – Châteaux de la Loire

Site vitrine en trois langues (japonais par défaut, anglais, français), construit avec Astro
et publié automatiquement sur GitHub Pages à chaque commit envoyé sur `main`.

## Où se trouve quoi

| Dossier / fichier | Rôle |
|---|---|
| `src/content/` | Les textes du site, en Markdown, par type et par langue |
| `src/pages/` | Les adresses du site (`/ja/`, `/en/`, `/fr/`…) |
| `src/layouts/` | Le gabarit commun à toutes les pages |
| `src/i18n/ui.ts` | Les petits textes d'interface (menus, boutons) dans les trois langues |
| `src/assets/photos/` | Les photos préparées pour le web |
| `public/` | Fichiers copiés tels quels (icône du site…) |
| `.github/workflows/deploy.yml` | La publication automatique sur GitHub Pages |

## Commandes

```bash
npm install      # installer les outils (une seule fois)
npm run dev      # voir le site en local sur http://localhost:4321/
npm run build    # construire le site comme sur GitHub
```

Le dossier `node_modules` est marqué pour qu'iCloud ne le synchronise pas. S'il est supprimé
puis recréé, relancer :

```bash
xattr -w 'com.apple.fileprovider.ignore#P' 1 node_modules
```
