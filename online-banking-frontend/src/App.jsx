import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";


export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login"); // controls login/register switch

  return (
    <div>
      <header>🏦 Online Banking</header>

      {!user && page === "login" && (
        <Login setUser={setUser} goRegister={() => setPage("register")} />
      )}

      {!user && page === "register" && (
        <Register goLogin={() => setPage("login")} />
      )}

      {user && <Dashboard user={user} setUser={setUser} />}
    </div>
  );
}