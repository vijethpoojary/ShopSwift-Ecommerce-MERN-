import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.withCredentials = true;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    axios.post("http://localhost:3001/login", { email, password })
      .then(result => {
        if (result.status === 200) {
          navigate("/");
          window.location.reload(); 
        }
      })
      .catch(error => {
        if (error.response) {
          setError(error.response.data.message);
        } else {
          setError("Something went wrong. Please try again.");
        }
      });
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <Link to="/signup">Create an account</Link></p>
    </div>
  );
};

export default Login;
