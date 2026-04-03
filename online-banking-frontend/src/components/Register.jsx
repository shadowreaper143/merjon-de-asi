// src/components/Register.jsx
import { useState } from "react";
import { registerUser } from "../api";
import "./Login.css";

export default function Register({ goLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await registerUser({ name, email, password });
      if (res.user) {
        alert("Registered successfully!");
        goLogin(); // switch to login view
      } else {
        alert(res.error || "Registration failed");
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="center-container">
  <div className="card">
    <h2>Register</h2>
    <input
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />
    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
    <button onClick={handleRegister}>Register</button>
    <p className="link" onClick={goLogin}>
      Back to Login
    </p>
  </div>
</div>
  );
}