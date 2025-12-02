import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
  });
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (car, booking) => {
    
    setItems(prev => [...prev, { id: car.id, car, booking }]);
  };

  const removeFromCart = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => { setItems([]); setCoupon(null); };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, coupon, setCoupon }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(){ return useContext(CartContext); }
export default CartContext;
