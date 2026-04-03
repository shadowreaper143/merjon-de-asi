// src/api.js
const API = "http://localhost:3001/api";

export const loginUser = async (data) => {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const registerUser = async (data) => {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getBalance = async (user_id) => {
  const res = await fetch(`${API}/balance/${user_id}`);
  return res.json();
};

export const getHistory = async (user_id) => {
  const res = await fetch(`${API}/history/${user_id}`);
  return res.json();
};

export const deposit = async (user_id, amount) => {
  const res = await fetch(`${API}/deposit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, amount }),
  });
  return res.json();
};

export const withdraw = async (user_id, amount) => {
  const res = await fetch(`${API}/withdraw`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, amount }),
  });
  return res.json();
};

export const transfer = async (from_id, to_id, amount) => {
  const res = await fetch(`${API}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from_id, to_id, amount }),
  });
  return res.json();
};

export const loan = async (user_id, amount) => {
  const res = await fetch(`${API}/loan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, amount }),
  });
  return res.json();
};

export const repay = async (user_id, amount) => {
  const res = await fetch(`${API}/repay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, amount }),
  });
  return res.json();
};

// Alias for deposit
export const addBalance = async (user_id, amount) => deposit(user_id, amount);