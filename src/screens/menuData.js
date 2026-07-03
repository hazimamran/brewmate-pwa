import coldBrew from '../assets/menu/cold-brew.jpg';
import flatWhite from '../assets/menu/flat-white.jpg';
import cortado from '../assets/menu/cortado.jpg';
import icedV60 from '../assets/menu/iced-v60.jpg';
import croissant from '../assets/menu/croissant.jpg';
import mochaLatte from '../assets/menu/mocha-latte.jpg';
import artisanLatte from '../assets/menu/artisan-latte.jpg';

/**
 * Shared product catalog used across Home, MenuList, MenuDetail and SearchFilters
 * so navigating between screens shows consistent products.
 */
export const products = [
  {
    id: 'salted-caramel-cold-brew',
    name: 'Salted Caramel Cold Brew',
    category: 'Cold Brew',
    price: 5.5,
    rating: 4.9,
    reviews: 120,
    image: coldBrew,
    description:
      'Our signature third-wave latte, crafted with house-roasted Ethiopian beans and perfectly textured steamed milk. Balanced notes of jasmine and cocoa.',
  },
  {
    id: 'oat-milk-flat-white',
    name: 'Oat Milk Flat White',
    category: 'Espresso',
    price: 4.8,
    rating: 4.8,
    reviews: 98,
    image: flatWhite,
    description:
      'A silky flat white made with double-shot espresso and creamy oat milk, finished with delicate latte art.',
  },
  {
    id: 'cortado',
    name: 'Cortado',
    category: 'Espresso',
    price: 4.2,
    rating: 4.9,
    reviews: 76,
    image: cortado,
    description:
      'Equal parts espresso and steamed milk for a strong, smooth sip with just a touch of sweetness.',
  },
  {
    id: 'iced-v60',
    name: 'Iced V60',
    category: 'Pourover',
    price: 6.0,
    rating: 5.0,
    reviews: 54,
    image: icedV60,
    description:
      'Hand-poured over ice using our single-origin beans, delivering a bright, clean, and refreshing cup.',
  },
  {
    id: 'pistachio-croissant',
    name: 'Pistachio Croissant',
    category: 'Pastry',
    price: 5.5,
    rating: 4.7,
    reviews: 41,
    image: croissant,
    description:
      'Buttery, flaky croissant filled with pistachio cream and topped with roasted pistachio crumble.',
  },
  {
    id: 'mocha-latte',
    name: 'Mocha Latte',
    category: 'Espresso',
    price: 5.2,
    rating: 4.8,
    reviews: 88,
    image: mochaLatte,
    description:
      'Rich espresso blended with velvety steamed milk and decadent chocolate, topped with a light dusting of cocoa.',
  },
  {
    id: 'artisan-latte',
    name: 'Artisan Latte',
    category: 'Espresso',
    price: 5.5,
    rating: 4.9,
    reviews: 120,
    image: artisanLatte,
    description:
      'Our signature third-wave latte, crafted with house-roasted Ethiopian beans and perfectly textured steamed milk. Balanced notes of jasmine and cocoa.',
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'cold-brew', label: 'Cold Brew' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'pastries', label: 'Pastries' },
];

export function getProductById(id) {
  return products.find((p) => p.id === id) ?? products[0];
}
