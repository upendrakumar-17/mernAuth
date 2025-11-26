import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import "../css/landingPage.css"; 

const LandingPage = () => {
  return (
    <div className="landing-container">
      <Navbar />
      <div className="landing-content">
        <h1>Welcome to the MERN Auth Project</h1>
        <p>Create an account or log in to get started.</p>
        <div className="landing-buttons">
          <Link to="/login">
            <button className="btn login-btn">Login</button>
          </Link>
          <Link to="/register">
            <button className="btn register-btn">Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
