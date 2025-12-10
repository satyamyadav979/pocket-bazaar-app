import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Product } from '../types';

const CART_KEY = 'pb_cart';

type CartContextShape = {
  cart: CartItem[];
  loading: boolean;
  addToCart: (product: Product) => Promise<void>;
  updateQuantity: (productId: number, delta: 1 | -1) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
};

const CartContext = createContext<CartContextShape | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await AsyncStorage.getItem(CART_KEY);
        if (data) setCart(JSON.parse(data));
      } catch (error) {
        console.warn('Failed to load cart', error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const persist = async (nextCart: CartItem[]) => {
    setCart(nextCart);
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(nextCart));
  };

  const addToCart = async (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    const nextCart = [...cart];

    if (existingIndex !== -1) {
      nextCart[existingIndex].quantity += 1;
    } else {
      nextCart.push({ product, quantity: 1 });
    }

    await persist(nextCart);
  };

  const updateQuantity = async (productId: number, delta: 1 | -1) => {
    const nextCart = cart
      .map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      )
      .filter((item) => item.quantity > 0);

    await persist(nextCart);
  };

  const removeFromCart = async (productId: number) => {
    const nextCart = cart.filter((item) => item.product.id !== productId);
    await persist(nextCart);
  };

  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem(CART_KEY);
  };

  const total = useMemo(
    () =>
      cart.reduce((sum, item) => {
        return sum + item.product.price * item.quantity;
      }, 0),
    [cart],
  );

  const itemCount = useMemo(
    () => cart.reduce((count, item) => count + item.quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      cart,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      total,
      itemCount,
    }),
    [cart, loading, total, itemCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

