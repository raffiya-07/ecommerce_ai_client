import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="landing-container">
      <motion.div
        className="landing-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1>Welcome Home!</h1>
        <p>You are successfully logged in.</p>
        <button onClick={handleLogout}>Logout</button>
      </motion.div>
    </div>
  );
};

export default LandingPage;
