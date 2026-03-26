import React, { useState } from "react";
import "./SignupPage.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SignupPage = () => {
  const navigate = useNavigate();
  const [signup, setSignup] = useState({ email: "", password: "", confirmPassword: "" });

  const handleChange = (e) => {
    setSignup({ ...signup, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (signup.password !== signup.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email: signup.email, password: signup.password }));
    alert("Signup successful!");
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <motion.form
        className="signupData-form"
        onSubmit={handleSubmit}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <h2>Sign Up</h2>

        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />

        <button type="submit">Sign Up</button>
      </motion.form>
    </div>
  );
};

export default SignupPage;
