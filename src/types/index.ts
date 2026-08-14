export type DietaryTag = 'Veg' | 'Non-Veg' | 'Spicy' | "Chef's Pick";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags: DietaryTag[];
}

export interface OrderItem {
  id: string; // unique id for the cart item
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  specialInstructions?: string;
}

export type OrderStatus = 'Received' | 'Preparing' | 'Served';

export interface Order {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  timestamp: number;
}
