import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Account.css";

const Account = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5173/auth/user")
      .then(res => setUser(res.data))
      .catch(err => console.error("Failed to fetch user", err));
  }, []);

  if (!user) return <div className="account-container">Loading...</div>;

  return (
    <div className="account-container">
      <h2>My Account</h2>
      <div className="account-info">
        <p><strong>Name:</strong> {user.userName}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Address:</strong> {user.address || "No address provided"}</p>
        <p><strong>Phone:</strong> {user.phone || "Not available"}</p>
      </div>
    </div>
  );
};

export default Account;
