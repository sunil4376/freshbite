import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("fb_cart_v1");
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem("fb_cart_v1", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const copy = { ...prev };
      if (copy[product.id]) copy[product.id].qty += qty;
      else copy[product.id] = { ...product, qty };
      return copy;
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const updateQty = (id, qty) => {
    setCart(prev => {
      const copy = { ...prev };
      if (!copy[id]) return prev;
      if (qty <= 0) { delete copy[id]; return copy; }
      copy[id].qty = qty;
      return copy;
    });
  };

  const clearCart = () => setCart({});

  const items = Object.values(cart);
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const tax = +(subtotal * 0.05).toFixed(2);
  const delivery = subtotal === 0 ? 0 : (subtotal >= 499 ? 0 : 49);
  const total = +(subtotal + tax + delivery).toFixed(2);

  return (
    <CartContext.Provider value={{ cart, items, subtotal, tax, delivery, total, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
