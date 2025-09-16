import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import axios from 'axios'

const Signup = () => {
  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()

  const handleSubmit = (e) =>
  {
    e.preventDefault()
    axios.post('http://localhost:3001/register',{name,email,password})
    .then(result => {console.log(result)
     navigate('/login')
    })
    .catch(err=>console.log(err))
  }


  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required onChange={(e) => setName(e.target.value)}/>
        <input type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" required  onChange={(e) => setPassword(e.target.value)}/>
        <button type="submit">Create Account</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Signup;
