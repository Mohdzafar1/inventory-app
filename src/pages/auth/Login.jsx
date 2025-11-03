import React from "react";
import { Link } from "react-router-dom";
import "../auth/authStyle/login.css"

const Login = () => {
  return (
    <div className="login-container">
      <form className="login-box">
        <h2>Welcome Back 👋</h2>
        <p>Please login to your account</p>

        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />

        <button type="submit" className="login-btn">Login</button>

        <p className="dont-have">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
