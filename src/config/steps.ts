export type StepType = {
  name: string;
  submenu?: string[];
};

export const STEPS: StepType[] = [
  {
    name: 'Expertises',
    submenu: [
      'Product Management',
      'Product Design',
      'Product Development',
      'Product Quality',
      'Product Data/IA',
    ],
  },
  {
    name: 'Offres',
    submenu: ['Diagnostic Produit', '"Audit·d\'accesibilité"'],
  },
  {
    name: 'Workshop',
  },
  {
    name: 'Carrière',
    submenu: [
      '5 raisons de nous rejoindre',
      'Accompagnement et évolution',
      'La vie chez 5D',
      '"Offres·d\'emploi"',
      'FAQ du candidat',
    ],
  },
  {
    name: 'À propos',
    submenu: ['Qui somme-nous ?', 'Engagements RSE', 'Nos agences'],
  },
  {
    name: 'Actualités',
  },
  {
    name: 'Lab',
  },
];
