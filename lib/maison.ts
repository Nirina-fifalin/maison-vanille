/** Informations de la boutique (fictive), utilisées sur toutes les pages. */
export const MAISON = {
  name: 'Maison Vanille',
  address: 'Lot IVG 12, Ankorondrano',
  city: 'Antananarivo 101',
  country: 'Madagascar',
  phone: '034 12 345 67',
  phoneHref: 'tel:+261341234567',
  hours: [
    { days: 'Lundi au samedi', time: '6\u00a0h\u00a030 – 18\u00a0h\u00a030' },
    { days: 'Dimanche', time: '7\u00a0h – 13\u00a0h' },
  ],
};

export interface MenuItem {
  name: string;
  detail: string;
  price: number; // ariary
  image?: string;
  /** Texte alternatif de l'illustration : ce qu'elle représente. */
  imageAlt?: string;
}

export interface MenuSection {
  title: string;
  intro: string;
  items: MenuItem[];
}

export const MENU: MenuSection[] = [
  {
    title: 'Viennoiseries',
    intro: 'Pétries la veille, cuites à partir de 6 h 30.',
    items: [
      { name: 'Croissant', detail: 'Beurre doux, feuilletage en trois tours', price: 2500, image: '/carte/croissant.svg', imageAlt: 'Dessin d’un croissant' },
      { name: 'Pain au chocolat', detail: 'Deux barres de chocolat noir', price: 3000, image: '/carte/pain-au-chocolat.svg', imageAlt: 'Dessin d’un pain au chocolat avec sa barre de chocolat' },
      { name: 'Brioche à la vanille', detail: 'Mie filante, sucre perlé', price: 3500 },
      { name: 'Mofo gasy (5 pièces)', detail: 'Galettes de riz au lait de coco, servies tièdes', price: 2000, image: '/carte/mofo-gasy.svg', imageAlt: 'Dessin de trois mofo gasy, galettes de riz rondes' },
    ],
  },
  {
    title: 'Pâtisseries',
    intro: 'Toutes nos crèmes sont infusées à la vanille Bourbon de la SAVA.',
    items: [
      { name: 'Éclair vanille', detail: 'Crème pâtissière, glaçage blanc', price: 6000, image: '/carte/eclair.svg', imageAlt: 'Dessin d’un éclair glacé' },
      { name: 'Tarte au citron', detail: 'Citrons de Mananjary, meringue brûlée', price: 6500, image: '/carte/tarte.svg', imageAlt: 'Dessin d’une tarte au citron meringuée' },
      { name: 'Gâteau au chocolat (part)', detail: 'Chocolat noir 70 %, cœur fondant', price: 7000 },
      { name: 'Millefeuille', detail: 'Crème diplomate à la vanille', price: 7500 },
    ],
  },
  {
    title: 'Le midi',
    intro: 'Servi de 11 h 30 à 14 h, sur place ou à emporter.',
    items: [
      { name: 'Assiette composée', detail: 'Crudités du marché d’Anosibe, œuf, riz parfumé et poulet rôti', price: 12000 },
      { name: 'Sandwich jambon-fromage', detail: 'Baguette de la maison, beurre demi-sel', price: 8000 },
      { name: 'Quiche du jour', detail: 'Pâte brisée au beurre, salade verte', price: 9000 },
    ],
  },
  {
    title: 'Boissons fraîches',
    intro: 'Pressées à la commande avec les fruits de saison.',
    items: [
      { name: 'Jus de fruits frais', detail: 'Mangue, ananas, passion ou corossol selon la saison', price: 5000 },
      { name: 'Citronnade au gingembre', detail: 'Citron vert, gingembre frais, sucre de canne', price: 4000 },
    ],
  },
  {
    title: 'Boissons chaudes',
    intro: 'Café des hauts plateaux, torréfié à Antsirabe.',
    items: [
      { name: 'Café noir', detail: 'Arabica, tasse ou à emporter', price: 2500 },
      { name: 'Café au lait', detail: 'Lait entier chauffé à la vapeur', price: 3500 },
      { name: 'Thé à la vanille', detail: 'Thé noir et gousse fendue', price: 3000 },
    ],
  },
];

export const ariary = (value: number) =>
  `${value.toLocaleString('fr-FR').replace(/ /g, ' ')} Ar`;
