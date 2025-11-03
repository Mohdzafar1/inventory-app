import React from "react";
import { Link } from "react-router-dom";
import "../auth/authStyle/register.css"

const Register = () => {
  return (
    <div className="register-container">
      <form className="register-box">
        <h2>Create Account ✨</h2>

        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Create Password" required />
        <input type="password" placeholder="Confirm Password" required />

        <button type="submit" className="register-btn">Register</button>

        <p className="have-account">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
