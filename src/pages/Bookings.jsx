import React, { useMemo } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Bookings(){
  const { user } = useAuth();
  const bookings = useMemo(() => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    return all.filter(b => b.user === user.email);
  }, [user]);

  return (
    <div className="container">
      <h2>Your Bookings</h2>
      {bookings.length === 0 ? <div>No bookings yet</div> : bookings.map(b => (
        <div key={b.id} className="card" style={{marginBottom:8}}>
          <div><strong>Booking ID:</strong> {b.id}</div>
          <div><strong>Date:</strong> {new Date(b.date).toLocaleString()}</div>
          <div><strong>Total:</strong> ₹{Math.round(b.total)}</div>
          <div style={{marginTop:8}}>
            {b.items.map((it, i) => (
              <div key={i} style={{borderTop:"1px dashed #eee", paddingTop:8}}>
                <div>{it.car.brand} {it.car.model}</div>
                <div className="small">Dates: {it.booking.startDate} → {it.booking.endDate}</div>
                <div className="small">Color: {it.booking.color}</div>
                <div>Item total: ₹{it.booking.total}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
