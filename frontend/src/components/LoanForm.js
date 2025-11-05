import React, { useState } from "react";
import { applyLoan } from "../api/api";

export default function LoanForm({ token, onApplied }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await applyLoan({ amount }, token);
    alert("Loan applied!");
    setAmount("");
    onApplied();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Apply for Loan</h2>
      <input
        placeholder="Loan Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button type="submit">Apply</button>
    </form>
  );
}