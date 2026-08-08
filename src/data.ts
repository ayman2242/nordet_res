import {
  Coffee,
  Croissant,
  Egg,
  Sandwich,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservation', href: '#reservation' },
  { label: 'Contact', href: '#contact' },
];

export const categories = [
  {
    name: 'Coffee',
    description: 'Single-origin beans, roasted in-house and pulled to perfection by our master baristas.',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Coffee,
  },
  {
    name: 'Pastries',
    description: 'Buttery croissants, delicate macarons and signature pâtisserie baked fresh every morning.',
    image: 'https://images.pexels.com/photos/32268825/pexels-photo-32268825.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Croissant,
  },
  {
    name: 'Breakfast',
    description: 'A refined morning ritual — artisan toasts, seasonal fruit and perfectly brewed accompaniments.',
    image: 'https://images.pexels.com/photos/18890149/pexels-photo-18890149.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Egg,
  },
  {
    name: 'Sandwiches',
    description: 'Gourmet fillings on house-made bread, layered with premium cured meats and aged cheeses.',
    image: 'https://images.pexels.com/photos/20219983/pexels-photo-20219983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Sandwich,
  },
];

export const menuItems = [
  {
    name: 'Nordet Signature Latte',
    description: 'Velvety espresso, steamed Jersey milk and a whisper of Madagascar vanilla.',
    price: '$6.50',
    image: 'https://images.pexels.com/photos/544113/pexels-photo-544113.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Paris-Brest Royale',
    description: 'Praline cream, toasted hazelnuts and a delicate choux crown dusted with gold.',
    price: '$9.00',
    image: 'https://images.pexels.com/photos/32268825/pexels-photo-32268825.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Avocado Tartine',
    description: 'Sourdough, smashed avocado, poached egg, microgreens and aged balsamic.',
    price: '$12.50',
    image: 'https://images.pexels.com/photos/793782/pexels-photo-793782.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Truffle Club Sandwich',
    description: 'Triple-decker with free-range chicken, black truffle aioli and crisp pancetta.',
    price: '$14.00',
    image: 'https://images.pexels.com/photos/23221027/pexels-photo-23221027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Maison Tiramisu',
    description: 'Mascarpone, espresso-soaked savoiardi and a dusting of single-estate cacao.',
    price: '$8.50',
    image: 'https://images.pexels.com/photos/17558644/pexels-photo-17558644.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Macaron du Chef',
    description: 'A jewel-box of six seasonal macarons, crafted fresh each day by our pâtissier.',
    price: '$11.00',
    image: 'https://images.pexels.com/photos/1346345/pexels-photo-1346345.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/36242875/pexels-photo-36242875.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Elegant café interior with marble tables and warm lighting',
    category: 'Interior',
    span: 'lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/15480366/pexels-photo-15480366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cappuccino with latte art on a wooden table',
    category: 'Coffee',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/34718258/pexels-photo-34718258.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Rich chocolate cake dessert on a white plate',
    category: 'Desserts',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/5709521/pexels-photo-5709521.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Customers enjoying coffee together in the café',
    category: 'Customers',
    span: 'lg:col-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/16724610/pexels-photo-16724610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Outdoor café terrace with green seating',
    category: 'Outdoor',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/13439075/pexels-photo-13439075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Freshly baked almond croissants with powdered sugar',
    category: 'Desserts',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/27626694/pexels-photo-27626694.png?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stylish modern café interior with chandeliers',
    category: 'Interior',
    span: '',
  },
];

export const reviews = [
  {
    name: 'Isabelle Laurent',
    role: 'Food Critic',
    rating: 5,
    text: 'Le Nordet is a revelation. The Paris-Brest is the finest I have tasted outside of Paris — a masterclass in texture and restraint. The ambiance is quietly opulent.',
    image: 'https://images.pexels.com/photos/7717254/pexels-photo-7717254.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Marcus Whitfield',
    role: 'Regular Guest',
    rating: 5,
    text: 'Every visit feels like an occasion. The coffee is impeccable, the pastries are works of art, and the service makes you feel like the only table in the room.',
    image: 'https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Sophia Marchetti',
    role: 'Lifestyle Blogger',
    rating: 5,
    text: 'From the gold-accented interior to the last sip of my flat white, Le Nordet delivers a genuinely luxurious experience. The macarons are worth the visit alone.',
    image: 'https://images.pexels.com/photos/6497112/pexels-photo-6497112.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Julian Beaumont',
    role: 'Coffee Enthusiast',
    rating: 5,
    text: 'Their single-origin program is serious. The baristas understand extraction, and they are happy to talk through the beans. A café for people who truly care.',
    image: 'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Amélie Dubois',
    role: 'Pastry Lover',
    rating: 5,
    text: 'The pâtisserie case is a jewel box. I have never been disappointed by a single item, and the seasonal creations keep me coming back every week.',
    image: 'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const contactInfo = {
  address: 'N° 478, Quartier Moulay Rachid, Avenue Al Oualae Dakhla 73000, Morocco',
  phone: '+212 6 66 66 66 66',
  email: 'bonjour@lenordet.com',
  hours: [
    { day: 'Monday — Friday', time: '7:00 AM — 9:00 PM' },
    { day: 'Saturday — Sunday', time: '8:00 AM — 10:00 PM' },
  ],
};
