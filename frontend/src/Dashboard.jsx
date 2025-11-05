import React from "react";
import "./App.css";

const Dashboard = () => {
  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Loan App</h2>
        <a href="#">Dashboard</a>
        <a href="#">Loan Applications</a>
        <a href="#">Approved Loans</a>
        <a href="#">Clients</a>
        <a href="#">Settings</a>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        <div className="header">
          <h3>Dashboard</h3>
          <p>Welcome, Admin</p>
        </div>

        <div className="main-content">
          {/* Cards Section */}
          <div className="cards">
            <div className="card">
              <h3>Total Loans</h3>
              <p>120</p>
            </div>
            <div className="card">
              <h3>Pending Loans</h3>
              <p>15</p>
            </div>
            <div className="card">
              <h3>Approved Loans</h3>
              <p>85</p>
            </div>
            <div className="card">
              <h3>Rejected Loans</h3>
              <p>20</p>
            </div>
          </div>

          {/* Loan Table */}
          <div className="table-container">
            <h3>Recent Loan Applications</h3>
            <table>
              <thead>
                <tr>
                  <th>Client Name</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Kiachi isaac</td>
                  <td>Ksh5000</td>
                  <td>Pending</td>
                  <td>
                    <button className="approve">Approve</button>
                    <button className="reject">Reject</button>
                  </td>
                </tr>
                <tr>
                  <td>Mary Jane</td>
                  <td>Ksh5000</td>
                  <td>Approved</td>
                  <td>
                    <button disabled>✔</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
