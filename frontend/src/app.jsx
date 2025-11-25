import React, { useState } from "react";
import api from "./api";
import "./App.css";

const App = () => {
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus({ message: "", type: "" });

    try {
      const response = await api.post('/loans/apply', {
        full_name: formData.name,
        id_number: formData.idNumber,
        phone_number: formData.phoneNumber,
        amount: parseFloat(formData.amount),
        loan_type: formData.loanType,
        interest_rate: parseFloat(formData.interestRate),
        duration_months: parseInt(formData.duration)
      });

      console.log("Backend Response:", response.data);
      
      setSubmitStatus({
        message: `✓ Loan application submitted successfully! 
                  Application ID: ${response.data.loan_id}
                  Monthly Payment: KSh ${response.data.monthly_payment}`,
        type: "success"
      });

      // Reset form
      setFormData({
        name: "",
        idNumber: "",
        phoneNumber: "",
        amount: "",
        loanType: "",
        interestRate: "5",
        duration: "",
      });

    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus({
        message: error.response?.data?.error || "Error submitting loan application. Please try again.",
        type: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Loan Application Form</h2>
      
      {submitStatus.message && (
        <div className={`status-message ${submitStatus.type}`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="loan-form">
        <div className="form-group">
          <label>Applicant Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>ID Number</label>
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
          <label>Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Enter phone number (e.g. 0712345678)"
            pattern="[0-9]{10}"
            title="Phone number must be 10 digits"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Loan Amount</label>
          <select name="amount" value={formData.amount} onChange={handleChange} required>
            <option value="">-- Select Loan Amount --</option>
            <option value="100">100</option>
            <option value="200">200</option>
            <option value="500">500</option>
            <option value="1000">1,000</option>
            <option value="5000">5,000</option>
            <option value="10000">10,000</option>
            <option value="50000">50,000</option>
            <option value="100000">100,000</option>
            <option value="1000000">1,000,000</option>
          </select>
        </div>

        <div className="form-group">
          <label>Loan Type</label>
          <select name="loanType" value={formData.loanType} onChange={handleChange} required>
            <option value="">-- Select Loan Type --</option>
            <option value="personal">Personal Loan</option>
            <option value="business">Business Loan</option>
            <option value="education">Education Loan</option>
            <option value="mortgage">Mortgage Loan</option>
          </select>
        </div>

        <div className="form-group">
          <label>Interest Rate (%)</label>
          <input
            type="text"
            name="interestRate"
            value="5"
            readOnly
            className="disabled-input"
          />
        </div>

        <div className="form-group">
          <label>Duration (Months)</label>
          <input
            type="number"
            name="duration"
            placeholder="Enter duration (e.g. 12 months)"
            value={formData.duration}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default App;