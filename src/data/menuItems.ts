import type { ImageSourcePropType } from 'react-native';

export const FOOD_CATEGORIES = ['Beef', 'Kazy', 'Pastries', 'Milk drinks'] as const;
export type FoodCategory = (typeof FOOD_CATEGORIES)[number];

export const MENU_CATEGORIES = ['Popular', ...FOOD_CATEGORIES] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type MenuItem = {
  name: string;
  category: FoodCategory;
  photo: ImageSourcePropType;
  description: string;
  price: number;
  prepTime: number;
};

const placeholderPhoto: ImageSourcePropType = require('@/assets/images/menu-dish-placeholder.jpg');

export const menuItems: MenuItem[] = [
  {
    name: 'Beshbarmak',
    category: 'Beef',
    photo: placeholderPhoto,
    description: 'Tender beef served with handmade noodles and onion broth.',
    price: 68000,
    prepTime: 50,
  },
  {
    name: 'Kuyrdak',
    category: 'Beef',
    photo: placeholderPhoto,
    description: 'A hearty pan-fried beef dish with potatoes and onions.',
    price: 52000,
    prepTime: 40,
  },
  {
    name: 'Kazy Platter',
    category: 'Kazy',
    photo: placeholderPhoto,
    description: 'Traditional horse-meat sausage sliced and served warm.',
    price: 58000,
    prepTime: 25,
  },
  {
    name: 'Kazy Beshbarmak',
    category: 'Kazy',
    photo: placeholderPhoto,
    description: 'Handmade noodles topped with kazy and onion broth.',
    price: 76000,
    prepTime: 55,
  },
  {
    name: 'Baursak Basket',
    category: 'Pastries',
    photo: placeholderPhoto,
    description: 'Soft golden fried dough pieces, served warm.',
    price: 18000,
    prepTime: 20,
  },
  {
    name: 'Samsa',
    category: 'Pastries',
    photo: placeholderPhoto,
    description: 'Flaky baked pastry filled with seasoned beef.',
    price: 16000,
    prepTime: 30,
  },
  {
    name: 'Kumis',
    category: 'Milk drinks',
    photo: placeholderPhoto,
    description: 'A chilled traditional fermented mare’s milk drink.',
    price: 14000,
    prepTime: 5,
  },
  {
    name: 'Shubat',
    category: 'Milk drinks',
    photo: placeholderPhoto,
    description: 'A chilled traditional fermented camel’s milk drink.',
    price: 14000,
    prepTime: 5,
  },
];

export const popularDishNames = [
  'Beshbarmak',
  'Kuyrdak',
  'Kazy Platter',
  'Kazy Beshbarmak',
  'Baursak Basket',
  'Samsa',
  'Kumis',
  'Shubat',
] as const;
