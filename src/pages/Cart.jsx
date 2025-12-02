import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";

const coupons = {
  "SAVE10": 0.10,
  "WELCOME15": 0.15
};

export default function Cart(){
  const { items, removeFromCart, clearCart, setCoupon, coupon } = useCart();
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const subtotal = items.reduce((s,i) => s + (i.booking.total || 0), 0);
  const discount = coupon ? subtotal * coupon : 0;
  const total = Math.max(0, subtotal - discount);

  function applyCoupon(){
    const c = input.trim().toUpperCase();
    if (coupons[c]) {
      setCoupon(coupons[c]);
      alert("Coupon applied");
    } else {
      alert("Invalid coupon");
      setCoupon(null);
    }
  }

  if (!items.length) return (
    <div className="container">
      <h2>Your cart is empty</h2>
     <button style={{backgroundColor: "pink", border: "none", padding: "10px", borderRadius: "4px"}}><Link to="/"> Go to Home</Link></button> 
    </div>
  );

  return (
    <div className="container">
      <h2>Your Cart</h2>
      <div style={{display:"flex", gap:16}}>
        <div style={{flex:1}}>
          {items.map((it, idx) => (
            <div key={idx} className="card" style={{marginBottom:8}}>
              <div style={{display:"flex", gap:12}}>
                <img src={it.car.image} alt="" style={{width:120, height:80, objectFit:"contain"}}/>
                <div>
                  <h4 style={{margin:0}}>{it.car.brand} {it.car.model}</h4>
                  <div className="small">Dates: {it.booking.startDate} → {it.booking.endDate}</div>
                  <div className="small">Color: {it.booking.color}</div>
                  <div style={{marginTop:6}}>Total: ₹{it.booking.total}</div>
                </div>
                <div style={{marginLeft:"auto"}}>
                  <button onClick={()=>removeFromCart(idx)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside style={{width:320}}>
          <div className="card">
            <h3>Summary</h3>
            <div>Subtotal: ₹{subtotal}</div>
            <div style={{marginTop:8}}>
              <input placeholder="Coupon code" value={input} onChange={e=>setInput(e.target.value)}/>
              <button onClick={applyCoupon}>Apply</button>
            </div>
            <div style={{marginTop:8}}>Discount: ₹{Math.round(discount)}</div>
            <h3>Total: ₹{Math.round(total)}</h3>
            <div style={{marginTop:12, display:"flex", gap:8}}>
              <button className="btn" onClick={()=>navigate("/checkout")}>Proceed to Checkout</button>
              <button onClick={()=>{ clearCart(); }}>Clear</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
