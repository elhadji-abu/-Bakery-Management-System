import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, User, Order, InventoryItem, UserRole, CartItem } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_INVENTORY, INITIAL_ORDERS } from '../constants';
import { getStorage, setStorage } from '../services/storage';

interface StoreContextType {
  // Auth
  currentUser: User | null;
  login: (email: string, password: string) => User | null;
  logout: () => void;
  register: (user: User) => void;
  
  // Data Arrays
  products: Product[];
  users: User[];
  orders: Order[];
  inventory: InventoryItem[];
  
  // Data Actions
  addProduct: (item: Product) => void;
  deleteProduct: (id: string) => void;
  updateProduct: (item: Product) => void;
  
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  deleteOrder: (id: string) => void;
  
  addInventory: (item: InventoryItem) => void;
  updateInventory: (item: InventoryItem) => void;
  deleteInventory: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  // Data State
  const [products, setProducts] = useState<Product[]>(() => getStorage('products', INITIAL_PRODUCTS));
  const [users, setUsers] = useState<User[]>(() => getStorage('users', INITIAL_USERS));
  const [orders, setOrders] = useState<Order[]>(() => getStorage('orders', INITIAL_ORDERS));
  const [inventory, setInventory] = useState<InventoryItem[]>(() => getStorage('inventory', INITIAL_INVENTORY));
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStorage('currentUser', null));
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => getStorage('cart', []));

  // Persistence Effects
  useEffect(() => setStorage('products', products), [products]);
  useEffect(() => setStorage('users', users), [users]);
  useEffect(() => setStorage('orders', orders), [orders]);
  useEffect(() => setStorage('inventory', inventory), [inventory]);
  useEffect(() => setStorage('currentUser', currentUser), [currentUser]);
  useEffect(() => setStorage('cart', cart), [cart]);

  // --- Auth Actions ---
  const login = (email: string, password: string): User | null => {
    const normalizedEmail = email.toLowerCase().trim();
    const user = users.find(u => u.email.toLowerCase().trim() === normalizedEmail && u.password === password);
    if (user) {
      setCurrentUser(user);
      return user;
    }
    return null;
  };

  const logout = () => setCurrentUser(null);

  const register = (user: User) => {
    // Prevent duplicates: Remove any existing user with the same email (case-insensitive)
    const existingFiltered = users.filter(u => u.email.toLowerCase().trim() !== user.email.toLowerCase().trim());
    setUsers([...existingFiltered, user]);
    setCurrentUser(user);
  };

  // --- CRUD Helpers ---
  const addProduct = (item: Product) => setProducts([...products, item]);
  const updateProduct = (item: Product) => setProducts(products.map(p => p.id === item.id ? item : p));
  const deleteProduct = (id: string) => setProducts(products.filter(p => p.id !== id));

  const addUser = (user: User) => setUsers([...users, user]);
  const updateUser = (user: User) => setUsers(users.map(u => u.id === user.id ? user : u));
  const deleteUser = (id: string) => setUsers(users.filter(u => u.id !== id));

  const addOrder = (order: Order) => setOrders([order, ...orders]); // Newest first
  const updateOrder = (order: Order) => setOrders(orders.map(o => o.id === order.id ? order : o));
  const deleteOrder = (id: string) => setOrders(orders.filter(o => o.id !== id));

  const addInventory = (item: InventoryItem) => setInventory([...inventory, item]);
  const updateInventory = (item: InventoryItem) => setInventory(inventory.map(i => i.id === item.id ? item : i));
  const deleteInventory = (id: string) => setInventory(inventory.filter(i => i.id !== id));

  // --- Cart Actions ---
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(productId);
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <StoreContext.Provider value={{
      currentUser, login, logout, register,
      products, addProduct, deleteProduct, updateProduct,
      users, addUser, updateUser, deleteUser,
      orders, addOrder, updateOrder, deleteOrder,
      inventory, addInventory, updateInventory, deleteInventory,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};