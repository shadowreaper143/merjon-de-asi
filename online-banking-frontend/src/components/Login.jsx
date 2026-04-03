// src/components/Login.jsx
import { useState } from "react";
import { loginUser } from "../api";
import "./Login.css";

export default function Login({ setUser, goRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await loginUser({ email, password });
      if (res.user) {
        setUser(res.user); // store logged-in user in parent state
      } else {
        alert(res.error || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong");
    }
  };

  return (
  <div className="center-container">
  <div className="card">
    <h2>Login</h2>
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
    <button onClick={handleLogin}>Login</button>
    <p className="link" onClick={goRegister}>
      Create account
    </p>
  </div>
</div>
    
  );
}