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
| `src/assets/photos/` | Uniquement les photos affichées sur le site (le site fabrique tout seul les versions légères) |
| `ressources img/` | Les photos originales en haute définition (jamais envoyées sur GitHub) |
| `fonts-source/` | Les polices complètes, dont le site extrait une version allégée |
| `public/` | Fichiers copiés tels quels (icône du site…) |
| `.github/workflows/deploy.yml` | La publication automatique sur GitHub Pages |

## Commandes

```bash
npm install      # installer les outils (une seule fois)
npm run dev      # voir le site en local sur http://localhost:4321/
npm run build    # construire le site comme sur GitHub
```

Ne mettre dans `src/assets/photos/` que les photos réellement utilisées : toute photo de ce dossier
est copiée dans le site publié.

Le dossier `node_modules` est marqué pour qu'iCloud ne le synchronise pas. S'il est supprimé
puis recréé, relancer :

```bash
xattr -w 'com.apple.fileprovider.ignore#P' 1 node_modules
```
