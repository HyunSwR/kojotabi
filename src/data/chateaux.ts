// Les châteaux, dans l'ordre d'affichage. Pour en ajouter un, copier un bloc.
// photo : chemin d'une image dans src/assets/photos/ (une photo absente affiche « Photo à venir »).
// Les photos de temp/ sont provisoires et ne sont jamais publiées.
import type { Lang } from '../i18n/ui';

export interface Chateau {
  id: string;
  name: Record<Lang, string>;
  slug: Record<Lang, string>;
  photo: string;
  alt: Record<Lang, string>;
}

export const chateaux: Chateau[] = [
  {
    id: 'chambord',
    name: { ja: 'シャンボール城', en: 'Chambord', fr: 'Chambord' },
    slug: { ja: 'シャンボール城', en: 'chambord', fr: 'chambord' },
    photo: 'temp/escalier.jpg',
    alt: { ja: 'シャンボール城の二重らせん階段', en: 'The double-helix staircase at Chambord', fr: "L'escalier à double révolution de Chambord" },
  },
  {
    id: 'chenonceau',
    name: { ja: 'シュノンソー城', en: 'Chenonceau', fr: 'Chenonceau' },
    slug: { ja: 'シュノンソー城', en: 'chenonceau', fr: 'chenonceau' },
    photo: 'temp/galerie.jpg',
    alt: { ja: 'シュノンソー城のギャラリー', en: 'The gallery at Chenonceau', fr: 'La galerie de Chenonceau' },
  },
  {
    id: 'amboise',
    name: { ja: 'アンボワーズ城', en: 'Amboise', fr: 'Amboise' },
    slug: { ja: 'アンボワーズ城', en: 'amboise', fr: 'amboise' },
    photo: 'temp/amboise.jpg',
    alt: { ja: 'アンボワーズ城', en: 'Château d’Amboise', fr: "Le château d'Amboise" },
  },
  {
    id: 'villandry',
    name: { ja: 'ヴィランドリー城', en: 'Villandry', fr: 'Villandry' },
    slug: { ja: 'ヴィランドリー城', en: 'villandry', fr: 'villandry' },
    photo: 'temp/villandry.jpg',
    alt: { ja: 'ヴィランドリー城の庭園', en: 'The gardens of Villandry', fr: 'Les jardins de Villandry' },
  },
];
