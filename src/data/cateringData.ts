export type MenuCategory =
  | 'Entrées & Salades'
  | 'Pastillas'
  | 'Tajines & Couscous'
  | 'Méchoui & Plats Royaux'
  | 'Pâtisseries & Thé';

export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  category: MenuCategory;
  description: string;
  pricePerGuest: number;
  dietaryNote: string;
  origin: string;
  image?: string;
  isSignature?: boolean;
}

export interface CateringFormula {
  id: string;
  name: string;
  arabicTitle: string;
  subtitle: string;
  pricePerGuest: number;
  minGuests: number;
  description: string;
  courses: string[];
  recommendedFor: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  arabicTitle: string;
  category: 'Banquets' | 'Plats Signatures' | 'Pâtisseries & Thé';
  origin: string;
  caption: string;
  ingredients: string;
  src: string;
  aspect: 'landscape' | 'card';
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  city: string;
  eventSummary: string;
  quote: string;
}

export const HERO_BANQUET_IMAGE = '/src/assets/images/hero_royal_banquet_1797200950017.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Entrées & Salades',
  'Pastillas',
  'Tajines & Couscous',
  'Méchoui & Plats Royaux',
  'Pâtisseries & Thé',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'salades-royales',
    name: 'Assortiment de Salades Royales',
    arabicName: 'تشكيلة سلطات مغربية',
    category: 'Entrées & Salades',
    description:
      'Zaalouk d’aubergines grillées au feu de bois, taktouka de poivrons confits, carottes au cumin et fleur d’oranger, betteraves aux herbes fraîches et pain khobz maison.',
    pricePerGuest: 14,
    dietaryNote: 'Végétarien · Fait maison',
    origin: 'Marrakech',
  },
  {
    id: 'briouates-assorties',
    name: 'Trilogie de Briouates Croustillantes',
    arabicName: 'بريوات مشكلة',
    category: 'Entrées & Salades',
    description:
      'Feuilles de ouarka dorées au four, farcies au fromage frais aux fines herbes, au bœuf épicé au ras el hanout et aux crevettes marinées à la chermoula.',
    pricePerGuest: 16,
    dietaryNote: 'Halal · Sur commande',
    origin: 'Tanger',
  },
  {
    id: 'harira-fassi',
    name: 'Harira Traditionnelle de Fès & Dattes Medjool',
    arabicName: 'حريرة فاسية',
    category: 'Entrées & Salades',
    description:
      'Velouté parfumé aux tomates mûres, lentilles, pois chiches, céleri et coriandre fraîche, accompagné de dattes Medjool farcies aux amandes et chebakia au miel.',
    pricePerGuest: 13,
    dietaryNote: 'Halal · Traditionnel',
    origin: 'Fès',
  },
  {
    id: 'pastilla-pigeon',
    name: 'Pastilla Royale au Pigeon & Amandes',
    arabicName: 'بسطيلة الحمام واللوز',
    category: 'Pastillas',
    description:
      'Feuilleté aérien de ouarka artisanale garni de pigeon effiloché confit au safran de Taliouine, œufs fermiers, amandes torréfiées, sucre glace et dentelle de cannelle.',
    pricePerGuest: 24,
    dietaryNote: 'Plat signature · Halal',
    origin: 'Fès',
    image: '/src/assets/images/dish_pastilla_royal_1797200950864.jpg',
    isSignature: true,
  },
  {
    id: 'pastilla-fruits-mer',
    name: 'Pastilla Impériale aux Fruits de Mer',
    arabicName: 'بسطيلة فواكه البحر',
    category: 'Pastillas',
    description:
      'Lotte, gambas et calamars poêlés à la chermoula citronnée, vermicelles parfumés au gingembre et citron confit de Meknès, enrobés d’une ouarka dorée au beurre clarifié.',
    pricePerGuest: 26,
    dietaryNote: 'Poissons & crustacés',
    origin: 'Essaouira',
  },
  {
    id: 'pastilla-poulet-amandes',
    name: 'Pastilla Fermière au Poulet & Fleur d’Oranger',
    arabicName: 'بسطيلة الدجاج واللوز',
    category: 'Pastillas',
    description:
      'Volaille fermière mijotée aux oignons confits, safran et gingembre, associée à un pralin d’amandes grillées parfumé à l’eau de fleur d’oranger.',
    pricePerGuest: 21,
    dietaryNote: 'Halal · Classique de réception',
    origin: 'Rabat',
  },
  {
    id: 'tajine-pruneaux',
    name: 'Tajine d’Agneau aux Pruneaux & Sésame',
    arabicName: 'طاجين اللحم بالبرقوق',
    category: 'Tajines & Couscous',
    description:
      'Épaule et souriceau d’agneau mijotés longuement en plat de terre cuite au safran et curcuma, coiffés de pruneaux caramélisés au miel de thym, amandes dorées et sésame.',
    pricePerGuest: 27,
    dietaryNote: 'Plat signature · Sans gluten · Halal',
    origin: 'Meknès',
    image: '/src/assets/images/dish_tagine_pruneaux_1797200950808.jpg',
    isSignature: true,
  },
  {
    id: 'tajine-poulet-citrons',
    name: 'Tajine de Poulet aux Citrons Confits & Olives',
    arabicName: 'طاجين الدجاج بالحامض المصير',
    category: 'Tajines & Couscous',
    description:
      'Poulet fermier mariné 24 heures à la chermoula, cuit doucement avec citrons confits beldi, olives violettes de Marrakech et safran pur.',
    pricePerGuest: 23,
    dietaryNote: 'Sans gluten · Halal',
    origin: 'Marrakech',
  },
  {
    id: 'couscous-royal-sept',
    name: 'Couscous Royal aux Sept Légumes & Tfaya',
    arabicName: 'كسكس سبع خضاري بالتفاية',
    category: 'Tajines & Couscous',
    description:
      'Semoule fine roulée à la main et étuvée trois fois, servie avec agneau fondant, sept légumes de saison, pois chiches et confit d’oignons caramélisés aux raisins secs.',
    pricePerGuest: 25,
    dietaryNote: 'Plat signature · Halal',
    origin: 'Fès',
    image: '/src/assets/images/dish_couscous_royal_1797200951439.jpg',
    isSignature: true,
  },
  {
    id: 'couscous-vegetarien',
    name: 'Couscous Jardinier au Safran & Légumes Confits',
    arabicName: 'كسكس بالخضر',
    category: 'Tajines & Couscous',
    description:
      'Semoule dorée au bouillon végétal safrané, courge rouge, navets tendres, carottes, courgettes, pois chiches et oignons tfaya à la cannelle.',
    pricePerGuest: 20,
    dietaryNote: 'Végétarien · Sans lactose',
    origin: 'Moyen Atlas',
  },
  {
    id: 'mechoui-safran',
    name: 'Méchoui d’Épaule d’Agneau Rôtie au Safran',
    arabicName: 'مشوي بالزعفران والكمون',
    category: 'Méchoui & Plats Royaux',
    description:
      'Agneau rôti lentement à basse température, badigeonné de smen affiné au safran et cumin beldi, servi sur grand plateau ciselé avec citrons confits, olives et pain matlouh.',
    pricePerGuest: 32,
    dietaryNote: 'Plat signature · Sans gluten · Halal',
    origin: 'Marrakech',
    image: '/src/assets/images/dish_mechoui_safran_1797200952341.jpg',
    isSignature: true,
  },
  {
    id: 'tangia-marrakchia',
    name: 'Tangia Marrakchia Confite au Four Traditionnel',
    arabicName: 'طنجية مراكشية',
    category: 'Méchoui & Plats Royaux',
    description:
      'Jarret de veau ou d’agneau confit six heures en amphore avec ail entier, cumin, safran de Taliouine, smen fermier et citron confit.',
    pricePerGuest: 29,
    dietaryNote: 'Spécialité de fête · Halal',
    origin: 'Marrakech',
  },
  {
    id: 'patisseries-imperial',
    name: 'Plateau de Pâtisseries Marocaines Fines',
    arabicName: 'حلويات مغربية تقليدية',
    category: 'Pâtisseries & Thé',
    description:
      'Cornes de gazelle à la pâte d’amande et fleur d’oranger, briouates au miel d’acacia, chebakia au sésame doré, ghriba aux pistaches et fekkas croustillants.',
    pricePerGuest: 14,
    dietaryNote: 'Artisanal · Végétarien',
    origin: 'Fès & Rabat',
    image: '/src/assets/images/dish_patisseries_the_1797200951841.jpg',
    isSignature: true,
  },
  {
    id: 'ceremonie-the-menthe',
    name: 'Cérémonie du Thé à la Menthe Nanah',
    arabicName: 'شاي مغربي بالنعناع',
    category: 'Pâtisseries & Thé',
    description:
      'Service théâtral à la théière en argent ciselé avec thé vert gunpowder, menthe fraîche nanah, verres dorés et plateau de dattes Medjool aux noix.',
    pricePerGuest: 9,
    dietaryNote: 'Service en salle inclus',
    origin: 'Maison Achkid',
  },
];

export const CATERING_FORMULAS: CateringFormula[] = [
  {
    id: 'formule-cocktail-henne',
    name: 'Formule Cocktail & Henné',
    arabicTitle: 'ضيافة الحناء',
    subtitle: 'Réceptions conviviales, fiançailles et soirées henné',
    pricePerGuest: 38,
    minGuests: 30,
    description:
      'Un accueil raffiné pensé pour les moments de partage autour de pièces salées chaudes, mignardises orientales et cérémonie du thé.',
    courses: [
      'Assortiment de 5 pièces salées par convive (briouates, mini-pastillas)',
      'Buffet de salades marocaines en verrines',
      'Fontaine de jus d’oranges pressées à la fleur d’oranger',
      'Plateau de pâtisseries fines & cérémonie du thé à la menthe',
    ],
    recommendedFor: 'Fiançailles, Henné, Afterwork',
  },
  {
    id: 'formule-fassi',
    name: 'Formule Fassi',
    arabicTitle: 'المائدة الفاسية',
    subtitle: 'L’équilibre authentique de la gastronomie marocaine',
    pricePerGuest: 52,
    minGuests: 40,
    description:
      'Le menu assis emblématique de la Maison Achkid, servi à table dans une vaisselle fassie artisanale avec maître d’hôtel dédié.',
    courses: [
      'Entrée au choix : Pastilla Royale au poulet & amandes ou Trilogie de salades royales',
      'Plat principal : Tajine d’agneau aux pruneaux ou Tajine de poulet aux citrons confits',
      'Accompagnements : Pain khobz tiède et olives marinées',
      'Dessert : Assiette de pâtisseries fines & thé à la menthe servi à table',
    ],
    recommendedFor: 'Dîners de gala, Baptêmes, Anniversaires',
  },
  {
    id: 'formule-imperiale',
    name: 'Formule Impériale',
    arabicTitle: 'الضيافة الملكية',
    subtitle: 'Grand banquet de mariage & réceptions d’exception',
    pricePerGuest: 74,
    minGuests: 60,
    description:
      'Une scénographie complète des arts de la table marocains : accueil musical et thé, double service gastronomique, méchoui en salle et pièce montée.',
    courses: [
      'Accueil royal : Dattes farcies, lait parfumé à la fleur d’oranger & thé à la menthe',
      'Première assiette : Pastilla Royale au pigeon & amandes ou aux fruits de mer',
      'Plat de prestige : Méchoui d’agneau au safran ou Couscous Royal aux sept légumes',
      'Final gourmand : Corbeille de fruits de saison, pâtisseries impériales & service du thé',
    ],
    recommendedFor: 'Mariages, Grands Galas, Réceptions VIP',
  },
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'gal-banquet',
    title: 'Table d’Honneur & Art du Banquet',
    arabicTitle: 'مائدة الشرف',
    category: 'Banquets',
    origin: 'Scénographie Maison Achkid',
    caption:
      'Mise en scène complète avec chemins de table bordeaux, tajines en laiton martelé, lanternes ouvragées et service du thé à la menthe en tenue traditionnelle.',
    ingredients: 'Laiton ciselé, verrerie dorée, service en salle',
    src: '/src/assets/images/hero_royal_banquet_1797200950017.jpg',
    aspect: 'landscape',
  },
  {
    id: 'gal-pastilla',
    title: 'Pastilla Royale au Pigeon & Amandes',
    arabicTitle: 'بسطيلة ملكية',
    category: 'Plats Signatures',
    origin: 'Tradition de Fès',
    caption:
      'Croustillant de feuilles de ouarka faites main, garniture moelleuse au safran, amandes dorées et dentelle de cannelle de Ceylan.',
    ingredients: 'Ouarka artisanale, amandes, safran de Taliouine, cannelle',
    src: '/src/assets/images/dish_pastilla_royal_1797200950864.jpg',
    aspect: 'card',
  },
  {
    id: 'gal-tajine',
    title: 'Tajine d’Agneau aux Pruneaux Confits',
    arabicTitle: 'طاجين بالبرقوق',
    category: 'Plats Signatures',
    origin: 'Cuisine de Meknès',
    caption:
      'Cuisson lente en plat de terre cuite préservant les jus safranés, relevée par le fondant des pruneaux caramélisés et le croquant du sésame.',
    ingredients: 'Agneau fermier, pruneaux, miel de thym, amandes grillées',
    src: '/src/assets/images/dish_tagine_pruneaux_1797200950808.jpg',
    aspect: 'card',
  },
  {
    id: 'gal-couscous',
    title: 'Couscous Royal aux Sept Légumes & Tfaya',
    arabicTitle: 'كسكس التفاية',
    category: 'Plats Signatures',
    origin: 'Patrimoine de Fès',
    caption:
      'Présenté en grande gsaa peinte à la main, semoule aérienne roulée et parfumée au smen, surmontée d’oignons caramélisés aux raisins.',
    ingredients: 'Semoule fine, sept légumes, pois chiches, tfaya caramélisée',
    src: '/src/assets/images/dish_couscous_royal_1797200951439.jpg',
    aspect: 'card',
  },
  {
    id: 'gal-mechoui',
    title: 'Méchoui d’Épaule Rôtie au Safran',
    arabicTitle: 'مشوي بالزعفران',
    category: 'Banquets',
    origin: 'Savoir-faire de Marrakech',
    caption:
      'Pièce maîtresse des grands mariages : agneau rôti pendant des heures au beurre safrané, servi avec citrons confits beldi et olives violettes.',
    ingredients: 'Agneau rôti, smen, safran pur, cumin, citrons confits',
    src: '/src/assets/images/dish_mechoui_safran_1797200952341.jpg',
    aspect: 'card',
  },
  {
    id: 'gal-patisseries',
    title: 'Pâtisseries Fines & Thé à la Menthe',
    arabicTitle: 'حلويات وشاي مغربي',
    category: 'Pâtisseries & Thé',
    origin: 'Salon de Thé Achkid',
    caption:
      'Cornes de gazelle délicatement poudrées, briouates dorées au miel, chebakia au sésame et ghriba aux pistaches autour d’une théière en argent.',
    ingredients: 'Amandes blanches, fleur d’oranger, miel d’acacia, menthe nanah',
    src: '/src/assets/images/dish_patisseries_the_1797200951841.jpg',
    aspect: 'card',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tem-1',
    author: 'Salma & Mehdi Benjelloun',
    role: 'Mariage Impérial · 240 convives',
    city: 'Paris 16e',
    eventSummary: 'Formule Impériale & Cérémonie du Thé',
    quote:
      'De la pastilla au pigeon servie brûlante et croustillante au service du thé en fin de soirée, l’équipe Achkid a orchestré notre dîner de mariage avec une précision et une chaleur inoubliables.',
  },
  {
    id: 'tem-2',
    author: 'Nadia El Fassi',
    role: 'Directrice des Événements, Maison Atlas Conseil',
    city: 'Lyon',
    eventSummary: 'Dîner de Gala Corporate · 120 invités',
    quote:
      'Nos partenaires internationaux ont été conquis par la présentation des tajines en laiton et la finesse des saveurs. Délais tenus à la minute près et coordination irréprochable.',
  },
  {
    id: 'tem-3',
    author: 'Karim & Yasmine Tazi',
    role: 'Soirée Henné & Fiançailles · 85 convives',
    city: 'Bruxelles',
    eventSummary: 'Formule Cocktail & Henné sur mesure',
    quote:
      'Les briouates, les verrines de zaalouk et le buffet de pâtisseries fines ont transformé notre réception familiale en un véritable voyage gastronomique au cœur de Fès.',
  },
];
