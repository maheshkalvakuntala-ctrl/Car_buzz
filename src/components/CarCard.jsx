import React from "react";
import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <div className="card">
      <img src={car.image} alt={car.model} className="car-image" />
      <h3 style={{marginTop:8}}>{car.brand} {car.model}</h3>
      <div className="small">₹{car.pricePerDay} / day</div>
      <div style={{marginTop:10, display:"flex", gap:8}}>
        <Link to={`/car/${car.id}`}><button className="btn">View</button></Link>
      </div>
    </div>
  );
}
