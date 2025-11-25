import React, { useState } from "react";
import "./App.css";

const LoanForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    idNumber: "",
    phoneNumber: "",
    amount: "",
    loanType: "",
    interestRate: "5",
    duration: "",
  });

  const [submitStatus, setSubmitStatus] = useState({ message: "", type: "" });
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://127.0.0.1:5000/api';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus({ message: "", type: "" });

    const payload = {
      full_name: formData.name,
      id_number: formData.idNumber,
      phone_number: formData.phoneNumber,
      amount: parseFloat(formData.amount),
      loan_type: formData.loanType,
      interest_rate: 5,
      duration_months: parseInt(formData.duration)
    };

    try {
      const response = await fetch(`${API_URL}/loans/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          message: `✓ Loan application submitted successfully! Application ID: ${data.loan_id} | Monthly Payment: KSh ${data.monthly_payment}`,
          type: "success"
        });
        setFormData({
          name: "",
          idNumber: "",
          phoneNumber: "",
          amount: "",
          loanType: "",
          interestRate: "5",
          duration: "",
        });
      } else {
        throw new Error(data.error || 'Submission failed');
      }

    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus({
        message: error.message || "Error submitting loan application. Please try again.",
        type: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="info-panel">
        <div className="logo-icon">💎</div>
        <h1>Premium Loans</h1>
        <p>Experience the future of lending with our instant approval system. Get the funds you need with flexible terms and best rates.</p>
        
        <div className="features-list">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Get approved and funded within 24 hours</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Bank-Level Security</h3>
            <p>Your data is protected with 256-bit encryption</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Rates</h3>
            <p>Competitive 5% fixed interest rate</p>
          </div>
        </div>
      </div>

      <div className="form-container">
        <div className="form-header">
          <h2>Apply Now</h2>
          <p className="form-subtitle">Complete the form below to get started</p>
        </div>
        
        {submitStatus.message && (
          <div className={`status-message ${submitStatus.type}`}>
            {submitStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="loan-form">
          <div className="form-group full-width">
            <label>
              <span className="label-icon">👤</span>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">🆔</span>
              ID Number
            </label>
            <input
              type="text"
              name="idNumber"
              placeholder="Enter ID number"
              value={formData.idNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">📱</span>
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="0712345678"
              pattern="[0-9]{10}"
              title="Phone number must be 10 digits"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">💵</span>
              Loan Amount
            </label>
            <select name="amount" value={formData.amount} onChange={handleChange} required>
              <option value="">Select Amount</option>
              <option value="100">KSh 100</option>
              <option value="500">KSh 500</option>
              <option value="1000">KSh 1,000</option>
              <option value="5000">KSh 5,000</option>
              <option value="10000">KSh 10,000</option>
              <option value="50000">KSh 50,000</option>
              <option value="100000">KSh 100,000</option>
              <option value="500000">KSh 500,000</option>
              <option value="1000000">KSh 1,000,000</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">💼</span>
              Loan Purpose
            </label>
            <select name="loanType" value={formData.loanType} onChange={handleChange} required>
              <option value="">Select Purpose</option>
              <option value="personal">Personal Loan</option>
              <option value="business">Business Loan</option>
              <option value="education">Education Loan</option>
              <option value="mortgage">Mortgage Loan</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">📊</span>
              Interest Rate
            </label>
            <input
              type="text"
              name="interestRate"
              value="5% Fixed"
              readOnly
              className="disabled-input"
            />
          </div>

          <div className="form-group">
            <label>
              <span className="label-icon">📅</span>
              Duration (Months)
            </label>
            <input
              type="number"
              name="duration"
              placeholder="e.g., 12"
              min="1"
              max="360"
              value={formData.duration}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            <span className="btn-icon">📤</span>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoanForm;