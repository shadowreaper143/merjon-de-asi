import { useEffect, useState } from "react";
import { getBalance, getHistory, deposit, withdraw, transfer } from "../api";
import "./Dashboard.css";

export default function Dashboard({ user, setUser }) {
  const [balance, setBalance] = useState(0);
  const [history, setHistory] = useState([]);

  const load = async () => {
    const b = await getBalance(user.id);
    const h = await getHistory(user.id);
    setBalance(b.balance || 0);
    setHistory(Array.isArray(h) ? h : []);
  };

  useEffect(() => { load(); }, []);

  return (
    <>
      <div className="dashboard">
        {/* Left Card: Actions */}
        <div className="card action-card">
          <h2>Balance: ₱{balance}</h2>

          <input id="dep" placeholder="Deposit" />
          <button onClick={async () => {
            await deposit(user.id, document.getElementById("dep").value);
            load();
          }}>Deposit</button>

          <input id="with" placeholder="Withdraw" />
          <button onClick={async () => {
            await withdraw(user.id, document.getElementById("with").value);
            load();
          }}>Withdraw</button>

          <input id="to" placeholder="Recipient ID" />
          <input id="amt" placeholder="Amount" />
          <button onClick={async () => {
            await transfer(
              user.id,
              document.getElementById("to").value,
              document.getElementById("amt").value
            );
            load();
          }}>Transfer</button>

          {/* Logout button at the bottom */}
          <button className="logout-btn" onClick={() => setUser(null)}>
            Logout
          </button>
        </div>

        {/* Right Card: Transaction History */}
        <div className="card">
          <h3>Transaction History</h3>
          <ul>
            {history.length > 0 ? (
              history.map((t, i) => (
                <li key={i}>{t.type} - ₱{t.amount}</li>
              ))
            ) : (
              <li>No transactions</li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}