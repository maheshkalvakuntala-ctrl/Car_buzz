import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Profile(){
  const { user } = useAuth();
  return (
    <div className="container">
      <h2>Profile</h2>
      <div className="card">
        <div><strong>Name:</strong> {user.name}</div>
        <div><strong>Email:</strong> {user.email}</div>
      </div>
    </div>
  );
}
