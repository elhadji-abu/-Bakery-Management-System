export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  CUSTOMER = 'CUSTOMER',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  location?: string;
  password?: string; // Mock auth
  shift?: string; // For staff
}

export interface Product {
  id: string;
  name: string;
  category: 'Cakes' | 'Bread' | 'Pastries' | 'Snacks' | 'Beverages';
  price: number;
  image: string;
  description: string;
  available: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  date: string;
  paymentStatus: 'Paid' | 'Unpaid';
  type: 'Delivery' | 'Collection';
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  threshold: number;
}