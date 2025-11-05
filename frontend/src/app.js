import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("register");

  const onRegistered = () => setPage("login");
  const onLoggedIn = (jwt, userObj) => {
    setToken(jwt);
    setUser(userObj);
    setPage("dashboard");
  };
  const onLogout = () => {
    setToken("");
    setUser(null);
    setPage("login");
  };

  return (
    <div>
      <h1>Loan Application</h1>
      {page === "register" && <Register onRegistered={onRegistered} />}
      {page === "login" && <Login onLoggedIn={onLoggedIn} />}
      {page === "dashboard" && token && user && (
        <Dashboard token={token} user={user} onLogout={onLogout} />
      )}
      {page !== "register" && (
        <button onClick={() => setPage("register")}>Go to Register</button>
      )}
      {page !== "login" && (
        <button onClick={() => setPage("login")}>Go to Login</button>
      )}
    </div>
  );
}

export default App;