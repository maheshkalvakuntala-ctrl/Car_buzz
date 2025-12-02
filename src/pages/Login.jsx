import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login(){
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || "/";

  async function handle(e){
    e.preventDefault();
    try {
      login({ email, password });
      navigate(from, { replace: true });
    } catch (err) { alert(err.message || "Login error"); }
  }

  return (
    <div className="container">
      <div style={{maxWidth:480, margin:"40px auto"}} className="card">
        <h2>Login</h2>
        <form onSubmit={handle} style={{display:"flex", flexDirection:"column", gap:8}}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password"/>
          <div style={{display:"flex", gap:8, justifyContent:"flex-end"}}>
            <button className="btn" type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
