import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

export default function Navbar(){
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="container" style={{display:"flex",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <Link to="/" className="brand"> <span style={{color: "black"}}>Car</span>  <span style={{color:"blue"}}>Buzz</span> </Link>
          <div className="nav-links small" style={{gap:8}}>
            <Link to="/">Home</Link>
            <Link to="/bookings">Bookings</Link>
            <Link to="/profile">Profile</Link> <br></br>
          </div>
        </div> 

        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <div style={{marginRight:8}}><Link to="/cart">Cart ({items.length})</Link></div>
          {user ? (
            <>
              <span className="small">Hi, {user.name}</span>
              <button className="btn" onClick={() => { logout(); navigate("/"); }}>Logout</button>
            </>
          ) : (
            <Link to="/login"><button className="btn-login">Login</button></Link>
          )}
        </div>
      </div>
    </div>
  );
}
