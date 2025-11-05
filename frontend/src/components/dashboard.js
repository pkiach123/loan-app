import React, { useEffect, useState } from "react";
import { getLoans } from "../api/api";
import LoanForm from "./LoanForm";

export default function Dashboard({ token, user, onLogout }) {
  const [loans, setLoans] = useState([]);

  const fetchLoans = async () => {
    const res = await getLoans(token);
    setLoans(res.data);
  };

  useEffect(() => {
    fetchLoans();
    // eslint-disable-next-line
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}</p>
      <button onClick={onLogout}>Logout</button>
      <LoanForm token={token} onApplied={fetchLoans} />
      <h3>Your Loans</h3>
      <ul>
        {loans.map((loan) => (
          <li key={loan.id}>
            Amount: {loan.amount}, Status: {loan.status}
          </li>
        ))}
      </ul>
    </div>
  );
}