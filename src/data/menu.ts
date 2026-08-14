import type { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with cheddar cheese, lettuce, tomato, and our special sauce.',
    price: 12.99,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    tags: ['Non-Veg', "Chef's Pick"]
  },
  {
    id: 'm2',
    name: 'Spicy Chicken Sandwich',
    description: 'Crispy fried chicken breast with spicy mayo, pickles, and slaw.',
    price: 11.49,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    tags: ['Non-Veg', 'Spicy']
  },
  {
    id: 'm3',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil on a thin crust.',
    price: 14.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
    tags: ['Veg']
  },
  {
    id: 'm4',
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and mozzarella cheese.',
    price: 16.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
    tags: ['Non-Veg']
  },
  {
    id: 'm5',
    name: 'Truffle Fries',
    description: 'Crispy french fries tossed in truffle oil and parmesan cheese.',
    price: 6.99,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    tags: ['Veg', "Chef's Pick"]
  },
  {
    id: 'm6',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce, croutons, parmesan cheese, and Caesar dressing.',
    price: 9.99,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800',
    tags: ['Veg']
  },
  {
    id: 'm7',
    name: 'Spicy Mango Lemonade',
    description: 'Refreshing lemonade with a spicy mango twist.',
    price: 4.99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    tags: ['Veg', 'Spicy']
  }
];

export const categories = Array.from(new Set(menuItems.map(item => item.category)));
