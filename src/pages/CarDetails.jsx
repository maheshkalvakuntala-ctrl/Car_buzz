import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import cars from "../data/cars";
import { useCart } from "../contexts/CartContext";
import dayjs from "dayjs";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find(c => c.id === id);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [color, setColor] = useState(car?.colors?.[0] || "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [extras, setExtras] = useState({ driver: false, insurance: false });

  if (!car) return <div className="container"><h2>Car not found</h2></div>;

  const diffDays = () => {
    if (!startDate || !endDate) return 0;
    const s = dayjs(startDate);
    const e = dayjs(endDate);
    const d = e.diff(s, "day") + 1;
    return d > 0 ? d : 0;
  };

  const calculate = () => {
    const days = diffDays() || 1;
    let total = car.pricePerDay * days;
    if (extras.driver) total += 800 * days;
    if (extras.insurance) total += 300 * days;
    return total;
  };

  function handleAddToCart() {
    if (!startDate || !endDate) { alert("Choose booking dates"); return; }
    const booking = { startDate, endDate, color, extras, total: calculate() };
    addToCart(car, booking);
    navigate("/cart");
  }

  return (
    <div className="container" style={{display:"flex", gap:20}}>
      <div style={{flex:1}} className="card">
        <img src={car.image} alt={car.model} className="car-image" />
        <h2>{car.brand} {car.model}</h2>
        <div className="small">Seats: {car.seats}</div>
        <div style={{marginTop:10}}>
          <div><strong>Colors</strong></div>
          <div style={{display:"flex", gap:8, marginTop:8}}>
            {car.colors.map(c => (
              <button key={c} onClick={()=>setColor(c)} style={{padding:8, borderRadius:6, border: color===c ? "2px solid var(--accent)" : "1px solid #ccc"}}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{marginTop:12}}>
          <div><strong>Select Dates</strong></div>
          <div style={{display:"flex", gap:8, marginTop:8}}>
            <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} />
            <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} />
          </div>
        </div>

        <div style={{marginTop:12}}>
          <div><strong>Extras</strong></div>
          <label className="small"><input type="checkbox" checked={extras.driver} onChange={e=>setExtras(s=>({...s, driver:e.target.checked}))} /> Add Driver (₹800/day)</label><br/>
          <label className="small"><input type="checkbox" checked={extras.insurance} onChange={e=>setExtras(s=>({...s, insurance:e.target.checked}))} /> Add Insurance (₹300/day)</label>
        </div>

        <div style={{marginTop:12}}>
          <div><strong>Cost meter</strong></div>
          <div className="card small" style={{marginTop:8}}>
            <div>Days: {diffDays() || 1}</div>
            <div>Base: ₹{car.pricePerDay} / day</div>
            <div>Extras: ₹{(extras.driver ? 800 : 0) + (extras.insurance ? 300 : 0)} / day</div>
            <h3>Total: ₹{calculate()}</h3>
          </div>
        </div>

        <div style={{marginTop:12, display:"flex", gap:8}}>
          <button className="btn" onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>

      <div style={{width:320}}>
        <div className="card">
          <h4>Quick Summary</h4>
          <div>{car.brand} {car.model}</div>
          <div>From: {startDate || "-"}</div>
          <div>To: {endDate || "-"}</div>
          <div>Color: {color}</div>
          <div style={{marginTop:8}}><button onClick={()=>window.scrollTo(0,0)} className="btn">Book Now</button></div>
        </div>
      </div>
    </div>
  );
}

