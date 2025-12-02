import React from "react";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Checkout(){
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = items.reduce((s,i) => s + (i.booking.total || 0), 0);

  function placeOrder() {
   
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const newBooking = { id: Date.now(), user: user.email, items, total, date: new Date().toISOString() };
    all.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(all));
    clearCart();
    navigate("/bookings");
  }

  return (
    <div className="container">
      <h2>Checkout</h2>
      <div className="card">
        <div>User: {user.email}</div>
        <div>Items: {items.length}</div>
        <div>Total: ₹{Math.round(total)}</div>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={placeOrder}>Place Booking</button>
        </div>
      </div>
    </div>
  );
}
