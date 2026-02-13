
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Midnight Pearl Satin',
    category: 'Satin',
    price: 299,
    image: 'https://i.ibb.co/XZmwCv8C/Satin-Scrunchie-Concept.png',
    description: 'Ultra-smooth satin that prevents hair breakage and adds a touch of elegance to any outfit.',
    careDetails: 'Hand wash only. Air dry in shade.',
    isPopular: true
  },
  {
    id: '2',
    name: 'Blush Velvet Dream',
    category: 'Velvet',
    price: 399,
    image: 'https://i.ibb.co/7tJr4NKD/Ethereal-Pink-Sheer.png',
    description: 'Thick, lush velvet with a strong grip. Perfect for messy buns and cozy days.',
    careDetails: 'Gentle hand wash. Do not iron.',
    isPopular: true
  },
  {
    id: '3',
    name: 'Daisy Organza',
    category: 'Organza',
    price: 349,
    image: 'https://i.ibb.co/SCrxsWz/Double-Layered-Volume-Scrunchie.png',
    description: 'Lightweight and airy. The perfect whimsical accessory for your hair.',
    careDetails: 'Spot clean only.',
  },
  {
    id: '4',
    name: 'Classic Cream Cotton',
    category: 'Cotton',
    price: 249,
    image: 'https://i.ibb.co/wrQWZKg6/Simple-Scrunchie-with-Ribbon-Detail.png',
    description: 'Breathable, 100% organic cotton. Reliable for everyday use.',
    careDetails: 'Machine washable.',
  },
  {
    id: '5',
    name: 'Lavender Fields Silk',
    category: 'Satin',
    price: 299,
    image: 'https://i.ibb.co/9H2YsSgX/Voluminous-Scrunchie-on-Stand.png',
    description: 'Soft pastel purple satin that glides through hair without snagging.',
    careDetails: 'Hand wash cold.',
    isPopular: true
  },
  {
    id: '6',
    name: 'Emerald Velvet',
    category: 'Velvet',
    price: 399,
    image: 'https://i.ibb.co/HfYv9NqR/Scrunchie-Size-and-Scarf-Options.png',
    description: 'Rich jewel-toned velvet for a sophisticated statement look.',
    careDetails: 'Gentle wipe with damp cloth.',
  },
];

export const REVIEWS: Review[] = [
  { id: 'r1', user: 'Sophie M.', rating: 5, comment: 'Literally the softest scrunchies I’ve ever owned. No headaches!', date: '2 days ago' },
  { id: 'r2', user: 'Emma L.', rating: 5, comment: 'The Organza one is so beautiful for brunch. 10/10 recommend.', date: '1 week ago' },
  { id: 'r3', user: 'Isabella G.', rating: 4, comment: 'Great quality, but the shipping took a few extra days. Worth the wait though!', date: '2 weeks ago' },
];
