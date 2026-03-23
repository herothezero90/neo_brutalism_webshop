"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import mockData from '../mock-data.json';

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [products, setProducts] = useLocalStorage('shop_products', []);
  const [cart, setCart] = useLocalStorage('shop_cart', []);
  const [favorites, setFavorites] = useLocalStorage('shop_favorites', []);
  const [orders, setOrders] = useLocalStorage('shop_orders', []);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (products.length === 0) {
      setProducts(mockData);
    }
    setIsReady(true);
  }, [products.length, setProducts]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      if (prev.find(item => item.id === product.id)) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const checkout = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    alert("Kupnja uspješna! Ovo je simulacija. Tvoja narudžba je spremljena.");
  };

  const addProduct = (product) => setProducts(prev => [...prev, product]);
  const deleteProduct = (productId) => setProducts(prev => prev.filter(p => p.id !== productId));

  const value = {
    products, setProducts, addProduct, deleteProduct,
    cart, addToCart, removeFromCart, updateCartQuantity, clearCart, checkout,
    favorites, toggleFavorite,
    orders
  };

  return (
    <ShopContext.Provider value={value}>
      {isReady ? children : null}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
