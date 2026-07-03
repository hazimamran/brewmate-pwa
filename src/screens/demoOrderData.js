/**
 * Fallback / seed data for the order-related screens.
 * Used whenever live AppState (cartItems) is empty, and for screens
 * that aren't driven by live cart state (OrderHistory, OrderTracking, RatingReview).
 */
import coldBrewCart from '../assets/orders/cold-brew-cart.png';
import croissant from '../assets/menu/croissant.jpg';
import courierDavid from '../assets/orders/courier-david.png';
import reviewPhoto from '../assets/orders/review-photo-1.png';

export const demoCartItems = [
  {
    id: 'salted-caramel-cold-brew',
    name: 'Salted Caramel Cold Brew',
    variant: 'Large, Oat Milk',
    price: 5.5,
    qty: 1,
    image: coldBrewCart,
  },
  {
    id: 'pistachio-croissant',
    name: 'Pistachio Croissant',
    variant: 'Classic size',
    price: 4.8,
    qty: 1,
    image: croissant,
  },
];

export const demoFees = {
  deliveryFee: 2.5,
  serviceFee: 1.2,
};

export const demoOrder = {
  id: 'BR-2847',
  etaMinutes: '25–35',
  paymentLast4: '4242',
  paymentBrand: 'Visa',
  address: 'Home',
};

export const demoCourier = {
  name: 'David K.',
  rating: 4.9,
  photo: courierDavid,
};

export const demoOrderHistory = [
  {
    id: 'BR-2847',
    date: 'Oct 24, 2024',
    itemsCount: 2,
    total: 14.5,
    status: 'delivered',
    image: coldBrewCart,
    itemName: 'Salted Caramel Cold Brew',
  },
  {
    id: 'BR-2801',
    date: 'Oct 20, 2024',
    itemsCount: 1,
    total: 6.0,
    status: 'delivered',
    image: croissant,
    itemName: 'Pistachio Croissant',
  },
  {
    id: 'BR-2756',
    date: 'Oct 15, 2024',
    itemsCount: 3,
    total: 18.2,
    status: 'delivered',
    image: coldBrewCart,
    itemName: 'Salted Caramel Cold Brew',
  },
  {
    id: 'BR-2699',
    date: 'Oct 10, 2024',
    itemsCount: 2,
    total: 11.0,
    status: 'cancelled',
    image: croissant,
    itemName: 'Pistachio Croissant',
  },
];

export const demoReviewTarget = {
  orderId: 'BR-2847',
  itemName: 'Salted Caramel Cold Brew',
  image: coldBrewCart,
};

export const demoReviewPhotos = [reviewPhoto];
