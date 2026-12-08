export interface DealItem {
  id: string;
  dealNumber: string;
  price: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export interface DealCategory {
  id: string;
  title: string;
  deals: DealItem[];
}

export interface StandardMenuItem {
  id: string;
  name: string;
  price: string;
  note?: string;
  image: string;
  imageAlt: string;
}

export interface PortionMenuItem {
  id: string;
  name: string;
  halfPrice: string;
  fullPrice: string;
  image: string;
  imageAlt: string;
}

export interface SpecialComboMenuItem {
  id: string;
  name: string;
  status: string;
  includes: string[];
  price: string;
  image: string;
  imageAlt: string;
}

export interface MenuCategoryData {
  id: string;
  title: string;
  description?: string;
  type: 'standard' | 'portion' | 'combo' | 'beverage';
  standardItems?: StandardMenuItem[];
  portionItems?: PortionMenuItem[];
  comboItem?: SpecialComboMenuItem;
}

export interface GalleryCollection {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
  caption: string;
  highlightItems: string;
  targetSectionId: string;
}

export const BUSINESS_INFO = {
  name: 'Avenue Cafe',
  brandUpper: 'AVENUE CAFE',
  tagline: 'LET US FULFILL YOUR AVENUE',
  description: 'PIZZA - INJECTED BROAST - BURGERS',
  locationShort: 'BUREWALA, PAKISTAN',
  fullAddress: 'Yousaf Center, Canal Road, Chak No 435/EB, Burewala, 61010, Pakistan.',
  additionalAddress: 'Canal Road Avenue Cafe Burewala.',
  plusCode: '5MFR+VX Burewala, Pakistan.',
  phones: [
    { display: '0300-5549599', intl: '+92 300 5549599', tel: 'tel:+923005549599' },
    { display: '0300-1061599', intl: '+92 300 1061599', tel: 'tel:+923001061599' },
  ],
  openingHours: '11:00 AM – 02:00 AM',
  website: 'https://www.avenuecafe.pk',
  websiteDisplay: 'www.avenuecafe.pk',
  socialHandle: '@avenuecafepk',
  priceRange: 'Rs. 1,000 – 2,000 per person',
  whatsappBase: 'https://wa.me/923005549599',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/GrULDkrbskx3Duj98',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=30.1747442,72.6924182&hl=en&z=18&output=embed',
  logoPath: '/assets/aistudio/image_a5a035ec.png',
};

export const FOOD_IMAGES = {
  heroFeast: '/src/assets/images/hero_avenue_feast_1796730630096.jpg',
  burgers: '/src/assets/images/food_crispy_burgers_1796730630457.jpg',
  broast: '/src/assets/images/food_injected_broast_1796730631551.jpg',
  pizza: '/src/assets/images/food_artisan_pizza_1796730632304.jpg',
  sidesFries: '/src/assets/images/food_sides_fries_1796730632389.jpg',
  pastaWrapSandwich: '/src/assets/images/food_pasta_wrap_sandwich_1796730632886.jpg',
};

export const ORIGINAL_MENU_SHEETS = [
  {
    id: 'sheet-deals-broast',
    title: 'Injected Broast, Special Deals & Cold Beverages',
    src: '/assets/aistudio/image_fefe3e93.png',
  },
  {
    id: 'sheet-burgers-pasta',
    title: 'Burgers, Sandwich, Wrap, Pasta & Finger Fish',
    src: '/assets/aistudio/image_8d933997.png',
  },
  {
    id: 'sheet-sides-fries',
    title: 'Sides, French Fries & Hours',
    src: '/assets/aistudio/image_561afed0.png',
  },
  {
    id: 'sheet-pizza',
    title: 'Pizza Flavors Reference',
    src: '/assets/aistudio/image_e94306c5.png',
  },
];

export function buildWhatsAppInquiryUrl(itemTitle: string, priceLabel: string): string {
  const message = `Assalam-o-Alaikum Avenue Cafe! I would like to inquire about:\n• ${itemTitle}\n• Price: ${priceLabel}\n\nPlease share availability.`;
  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const DEAL_CATEGORIES: DealCategory[] = [
  {
    id: 'burger-deals',
    title: 'BURGER DEALS',
    deals: [
      {
        id: 'burger-deal-1',
        dealNumber: 'DEAL 1',
        price: 'Rs. 1,820',
        items: [
          '1 × De Zingo Burger',
          '1 × Avenue Classic',
          '5 PCS Strip Fries',
          '0.5L Cold Drink',
        ],
        image: '/src/assets/images/items/deal_burger_1.jpg',
        imageAlt:
          'Burger Deal 1 with 1 De Zingo Burger, 1 Avenue Classic, 5 PCS Strip Fries, and 0.5L Cold Drink',
      },
      {
        id: 'burger-deal-2',
        dealNumber: 'DEAL 2',
        price: 'Rs. 3,330',
        items: [
          '2 × Big Bash',
          '2 × Avenue Classic',
          '10 PCS Strips',
          '1.5L Cold Drink',
        ],
        image: '/src/assets/images/items/deal_burger_2.jpg',
        imageAlt:
          'Burger Deal 2 with 2 Big Bash burgers, 2 Avenue Classic burgers, 10 PCS Strips, and 1.5L Cold Drink',
      },
    ],
  },
  {
    id: 'pizza-deals',
    title: 'PIZZA DEALS',
    deals: [
      {
        id: 'pizza-deal-1',
        dealNumber: 'DEAL 1',
        price: 'Rs. 2,470',
        items: [
          '1 × Large Pizza (Old School)',
          '10 PCS Crispy Wings',
          'Fries',
          '1.5L Cold Drink',
        ],
        image: '/src/assets/images/items/deal_pizza_1.jpg',
        imageAlt:
          'Pizza Deal 1 featuring 1 Large Old School Pizza, 10 PCS Crispy Wings, Fries, and 1.5L Cold Drink',
      },
      {
        id: 'pizza-deal-2',
        dealNumber: 'DEAL 2',
        price: 'Rs. 3,400',
        items: [
          '2 × Large Pizza (Block Buster)',
          '1.5L Cold Drink',
        ],
        image: '/src/assets/images/items/deal_pizza_2.jpg',
        imageAlt:
          'Pizza Deal 2 featuring 2 Large Block Buster Pizzas and 1.5L Cold Drink',
      },
    ],
  },
  {
    id: 'broast-deals',
    title: 'BROAST DEALS',
    deals: [
      {
        id: 'broast-deal-1',
        dealNumber: 'DEAL 1',
        price: 'Rs. 2,199',
        items: [
          '2 × Quarter Broast',
          '2 × Leg',
          '2 × Thigh',
          '2 × Garlic Bun',
          '2 × Fries',
          '2 × Signature Sauces',
        ],
        image: '/src/assets/images/items/deal_broast_1.jpg',
        imageAlt:
          'Broast Deal 1 with 2 Quarter Broasts, 2 Garlic Buns, 2 Fries, and 2 Signature Sauces',
      },
      {
        id: 'broast-deal-2',
        dealNumber: 'DEAL 2',
        price: 'Rs. 4,390',
        items: [
          '4 × Quarter Broast',
          '4 × Leg',
          '4 × Thigh',
          '4 × Garlic Bun',
          '4 × Fries',
          '4 × Signature Sauces',
        ],
        image: '/src/assets/images/items/deal_broast_2.jpg',
        imageAlt:
          'Broast Deal 2 family feast with 4 Quarter Broasts, 4 Garlic Buns, 4 Fries, and 4 Signature Sauces',
      },
    ],
  },
];

export const MENU_CATEGORIES: MenuCategoryData[] = [
  {
    id: 'injected-broast',
    title: 'INJECTED BROAST',
    description: 'Served with Bun, French Fries, Dip Sauce.',
    type: 'standard',
    standardItems: [
      {
        id: 'broast-quarter',
        name: 'Quarter Broast',
        price: 'Rs. 849',
        image: '/src/assets/images/items/broast_quarter.jpg',
        imageAlt: 'Quarter Broast served with garlic bun, french fries, and dip sauce',
      },
      {
        id: 'broast-half',
        name: 'Half Broast',
        price: 'Rs. 1,399',
        image: '/src/assets/images/items/broast_half.jpg',
        imageAlt: 'Half Broast platter with crispy chicken pieces, bun, fries, and dip sauce',
      },
      {
        id: 'broast-full',
        name: 'Full Broast',
        price: 'Rs. 2,599',
        image: '/src/assets/images/items/broast_full.jpg',
        imageAlt: 'Full Broast platter of crispy golden chicken served with buns, fries, and sauces',
      },
      {
        id: 'broast-half-lt',
        name: 'Half Broast Leg / Thigh',
        price: 'Rs. 1,449',
        image: '/src/assets/images/items/broast_half_lt.jpg',
        imageAlt: 'Half Broast Leg and Thigh pieces served with bun, french fries, and dip sauce',
      },
      {
        id: 'broast-full-lt',
        name: 'Full Broast Leg / Thigh',
        price: 'Rs. 2,699',
        image: '/src/assets/images/items/broast_full_lt.jpg',
        imageAlt: 'Full Broast Leg and Thigh platter with garlic buns, fries, and signature sauces',
      },
    ],
  },
  {
    id: 'sides',
    title: 'SIDES',
    type: 'standard',
    standardItems: [
      {
        id: 'sides-oven-wings',
        name: 'Oven Baked Wings',
        price: 'Rs. 650',
        image: '/src/assets/images/items/sides_oven_wings.jpg',
        imageAlt: 'Glazed Oven Baked Chicken Wings with sesame and dip sauce',
      },
      {
        id: 'sides-crispy-wings',
        name: 'Crispy Coated Wings',
        price: 'Rs. 680',
        image: '/src/assets/images/items/sides_crispy_wings.jpg',
        imageAlt: 'Golden Crispy Coated Wings in a basket with creamy dip sauce',
      },
      {
        id: 'sides-spin-rolls',
        name: 'Spin Rolls',
        price: 'Rs. 650',
        image: '/src/assets/images/items/sides_spin_rolls.jpg',
        imageAlt: 'Toasted chicken Spin Rolls served with dipping sauces',
      },
      {
        id: 'sides-kababish-rolls',
        name: 'Kababish Rolls',
        price: 'Rs. 690',
        image: '/src/assets/images/items/sides_kababish_rolls.jpg',
        imageAlt: 'Grilled Kababish Rolls stuffed with spiced seekh kabab and sauce',
      },
      {
        id: 'sides-nuggets',
        name: 'Chicken Nuggets',
        price: 'Rs. 400',
        image: '/src/assets/images/items/sides_nuggets.jpg',
        imageAlt: 'Golden crispy Chicken Nuggets served with ketchup and garlic mayo',
      },
      {
        id: 'sides-strips',
        name: 'Chicken Boneless Strips',
        price: 'Rs. 650',
        image: '/src/assets/images/items/sides_strips.jpg',
        imageAlt: 'Crispy golden Chicken Boneless Strips with creamy dip sauce',
      },
    ],
  },
  {
    id: 'french-fries',
    title: 'FRENCH FRIES',
    type: 'standard',
    standardItems: [
      {
        id: 'fries-plain',
        name: 'Plain Fries',
        price: 'Rs. 290',
        image: '/src/assets/images/items/fries_plain.jpg',
        imageAlt: 'Classic crispy golden Plain French Fries with ketchup',
      },
      {
        id: 'fries-loaded',
        name: 'Loaded Cheesy Fries',
        price: 'Rs. 790',
        image: '/src/assets/images/items/fries_loaded_cheesy.jpg',
        imageAlt: 'Skillet of Loaded Cheesy Fries with melted cheddar, chicken bites, and herbs',
      },
      {
        id: 'fries-cheesy-mayo',
        name: 'Cheesy Mayo Fries',
        price: 'Rs. 890',
        image: '/src/assets/images/items/fries_cheesy_mayo.jpg',
        imageAlt: 'Golden fries topped with melted cheddar cheese and creamy mayo drizzle',
      },
    ],
  },
  {
    id: 'burgers',
    title: 'BURGERS',
    type: 'standard',
    standardItems: [
      {
        id: 'burger-de-zingo',
        name: 'De Zingo',
        price: 'Rs. 520',
        image: '/src/assets/images/items/burger_de_zingo.jpg',
        imageAlt: 'De Zingo crispy fried chicken burger with lettuce, tomato, and spicy mayo',
      },
      {
        id: 'burger-big-bash',
        name: 'Big Bash',
        price: 'Rs. 650',
        image: '/src/assets/images/items/burger_big_bash.jpg',
        imageAlt: 'Big Bash double crunch spicy fried chicken burger with cheddar cheese',
      },
      {
        id: 'burger-avenue-classic',
        name: 'Avenue Classic (Chicken / Beef)',
        price: 'Rs. 690',
        image: '/src/assets/images/items/burger_avenue_classic.jpg',
        imageAlt: 'Avenue Classic grilled chicken or beef burger with melted cheese on brioche bun',
      },
      {
        id: 'burger-fish-sensation',
        name: 'Fish Sensation (Seasonal)',
        price: 'Rs. 690',
        note: 'Seasonal',
        image: '/src/assets/images/items/burger_fish_sensation.jpg',
        imageAlt: 'Fish Sensation crispy fried fish fillet burger with tartar sauce',
      },
      {
        id: 'burger-double-deckar',
        name: 'Double Deckar',
        price: 'Rs. 790',
        image: '/src/assets/images/items/burger_double_deckar.jpg',
        imageAlt: 'Double Deckar towering multi-patty burger with melted cheese and signature sauce',
      },
      {
        id: 'burger-chapli-melt',
        name: 'Chapli Melt',
        price: 'Rs. 300',
        image: '/src/assets/images/items/burger_chapli_melt.jpg',
        imageAlt: 'Chapli Melt spiced chapli kabab burger with melted cheese and herb mayo',
      },
    ],
  },
  {
    id: 'sandwich',
    title: 'SANDWICH',
    type: 'standard',
    standardItems: [
      {
        id: 'sandwich-kamira',
        name: 'Kamira Sandwich',
        price: 'Rs. 890',
        image: '/src/assets/images/items/sandwich_kamira.jpg',
        imageAlt: 'Kamira Sandwich golden grilled panini filled with spiced chicken and melted cheese',
      },
      {
        id: 'sandwich-stuff-sando',
        name: 'Stuff Sando',
        price: 'Rs. 890',
        image: '/src/assets/images/items/sandwich_stuff_sando.jpg',
        imageAlt: 'Stuff Sando thick toasted club sandwich packed with shredded chicken and cheddar',
      },
    ],
  },
  {
    id: 'wrap',
    title: 'WRAP',
    type: 'standard',
    standardItems: [
      {
        id: 'wrap-chipotle',
        name: 'Chipotle Wrap',
        price: 'Rs. 750',
        image: '/src/assets/images/items/wrap_chipotle.jpg',
        imageAlt: 'Chipotle Wrap grilled tortilla filled with chicken and smoky chipotle sauce',
      },
      {
        id: 'wrap-grilled',
        name: 'Grilled Wrap',
        price: 'Rs. 650',
        image: '/src/assets/images/items/wrap_grilled.jpg',
        imageAlt: 'Grilled Wrap char-grilled chicken tortilla wrap with crisp greens',
      },
    ],
  },
  {
    id: 'pasta',
    title: 'PASTA',
    description: 'Available in Half and Full portions.',
    type: 'portion',
    portionItems: [
      {
        id: 'pasta-crunchy',
        name: 'Crunchy Pasta',
        halfPrice: 'Rs. 500',
        fullPrice: 'Rs. 890',
        image: '/src/assets/images/items/pasta_crunchy.jpg',
        imageAlt: 'Crunchy Pasta skillet baked with crispy chicken bites and signature sauce swirl',
      },
      {
        id: 'pasta-flaming',
        name: 'Flaming Pasta',
        halfPrice: 'Rs. 450',
        fullPrice: 'Rs. 850',
        image: '/src/assets/images/items/pasta_flaming.jpg',
        imageAlt: 'Flaming Pasta sizzling skillet of spicy red baked pasta with melted mozzarella',
      },
      {
        id: 'pasta-creamy',
        name: 'Creamy Pasta',
        halfPrice: 'Rs. 500',
        fullPrice: 'Rs. 890',
        image: '/src/assets/images/items/pasta_creamy.jpg',
        imageAlt: 'Creamy Pasta skillet of rich white alfredo pasta topped with grilled chicken',
      },
    ],
  },
  {
    id: 'finger-fish',
    title: 'FINGER FISH',
    description: 'Seasonal Special Menu',
    type: 'combo',
    comboItem: {
      id: 'finger-fish-special',
      name: 'Finger Fish Special',
      status: 'Seasonal',
      includes: ['8 PCS Finger Fish', '1 Signature Sauce', '1 Fries'],
      price: 'Rs. 1,699',
      image: '/src/assets/images/items/finger_fish_special.jpg',
      imageAlt: '8 PCS crispy golden Finger Fish served with 1 signature sauce and 1 fries',
    },
  },
  {
    id: 'cold-beverages',
    title: 'COLD BEVERAGES',
    type: 'beverage',
    standardItems: [
      {
        id: 'bev-tin',
        name: 'Tin Pack',
        price: 'Rs. 130',
        image: '/src/assets/images/items/bev_tin_pack.jpg',
        imageAlt: 'Chilled Tin Pack cold beverage can with ice cubes',
      },
      {
        id: 'bev-500ml',
        name: '500-ml',
        price: 'Rs. 130',
        image: '/src/assets/images/items/bev_500ml.jpg',
        imageAlt: 'Chilled 500-ml soft drink bottle with frosted ice glass',
      },
      {
        id: 'bev-1l',
        name: '1 Liter',
        price: 'Rs. 180',
        image: '/src/assets/images/items/bev_1liter.jpg',
        imageAlt: 'Chilled 1 Liter cold beverage bottle with two ice-filled glasses',
      },
      {
        id: 'bev-15l',
        name: '1.5 Liter',
        price: 'Rs. 230',
        image: '/src/assets/images/items/bev_15liter.jpg',
        imageAlt: 'Chilled 1.5 Liter family-size soft drink bottle with party glasses',
      },
      {
        id: 'bev-water',
        name: 'Water',
        price: 'Small Rs. 70 / Large Rs. 130',
        image: '/src/assets/images/items/bev_water.jpg',
        imageAlt: 'Chilled Small and Large mineral water bottles with condensation',
      },
    ],
  },
];

export const GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: 'gal-broast',
    label: 'Injected Broast',
    image: FOOD_IMAGES.broast,
    imageAlt: 'Injected Broast visual showcase with fries, garlic bun, and dip sauce',
    caption: 'Crispy golden Injected Broast served with bun, fries, and dip sauce.',
    highlightItems: 'Quarter Rs. 849 · Half Rs. 1,399 · Full Rs. 2,599',
    targetSectionId: 'injected-broast',
  },
  {
    id: 'gal-burgers',
    label: 'Burgers',
    image: FOOD_IMAGES.burgers,
    imageAlt: 'Burgers visual showcase including De Zingo and Avenue Classic',
    caption: 'Signature crispy and grilled burgers crafted fresh to order.',
    highlightItems: 'De Zingo · Big Bash · Avenue Classic · Double Deckar',
    targetSectionId: 'burgers',
  },
  {
    id: 'gal-pizza',
    label: 'Pizza',
    image: FOOD_IMAGES.pizza,
    imageAlt: 'Pizza visual showcase for Old School and Block Buster Pizza Deals',
    caption: 'Featured exclusively in our Old School & Block Buster Pizza Deals.',
    highlightItems: 'Deal 1 Rs. 2,470 · Deal 2 Rs. 3,400',
    targetSectionId: 'pizza-deals',
  },
  {
    id: 'gal-fries',
    label: 'French Fries',
    image: '/src/assets/images/items/gallery_fries.jpg',
    imageAlt: 'Loaded Cheesy Fries visual showcase',
    caption: 'Golden fries available plain or loaded with melted cheese & mayo.',
    highlightItems: 'Plain Rs. 290 · Loaded Cheesy Rs. 790 · Cheesy Mayo Rs. 890',
    targetSectionId: 'french-fries',
  },
  {
    id: 'gal-sandwich',
    label: 'Sandwich',
    image: '/src/assets/images/items/gallery_sandwich.jpg',
    imageAlt: 'Toasted club sandwich visual showcase',
    caption: 'Toasted, generously stuffed sandwiches made for sharing or solo feasts.',
    highlightItems: 'Kamira Sandwich Rs. 890 · Stuff Sando Rs. 890',
    targetSectionId: 'sandwich',
  },
  {
    id: 'gal-wrap',
    label: 'Wrap',
    image: '/src/assets/images/items/wrap_chipotle.jpg',
    imageAlt: 'Chipotle and Grilled Wrap visual showcase',
    caption: 'Char-grilled wraps packed with tender chicken and bold sauces.',
    highlightItems: 'Chipotle Wrap Rs. 750 · Grilled Wrap Rs. 650',
    targetSectionId: 'wrap',
  },
  {
    id: 'gal-pasta',
    label: 'Pasta',
    image: FOOD_IMAGES.pastaWrapSandwich,
    imageAlt: 'Skillet baked pasta spread visual showcase',
    caption: 'Baked skillet pastas available in convenient Half and Full portions.',
    highlightItems: 'Crunchy · Flaming · Creamy Pasta (Rs. 450 – Rs. 890)',
    targetSectionId: 'pasta',
  },
  {
    id: 'gal-fish',
    label: 'Finger Fish',
    image: '/src/assets/images/items/finger_fish_special.jpg',
    imageAlt: 'Seasonal Finger Fish visual showcase',
    caption: 'Seasonal crispy 8 PCS Finger Fish platter with signature sauce & fries.',
    highlightItems: 'Seasonal Special · Rs. 1,699',
    targetSectionId: 'finger-fish',
  },
  {
    id: 'gal-sides',
    label: 'Sides',
    image: FOOD_IMAGES.sidesFries,
    imageAlt: 'Oven Baked Wings, Spin Rolls, Strips, and Loaded Fries visual showcase',
    caption: 'Wings, Spin Rolls, Kababish Rolls, Nuggets, and Boneless Strips.',
    highlightItems: 'Wings · Rolls · Nuggets · Strips (Rs. 400 – Rs. 690)',
    targetSectionId: 'sides',
  },
  {
    id: 'gal-beverages',
    label: 'Cold Beverages',
    image: '/src/assets/images/items/gallery_beverages.jpg',
    imageAlt: 'Chilled Cold Beverages visual showcase',
    caption: 'Chilled soft drinks and mineral water to complete every meal.',
    highlightItems: 'Tin Pack · 500-ml · 1L · 1.5L · Water',
    targetSectionId: 'cold-beverages',
  },
];
