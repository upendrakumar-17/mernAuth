import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/navbar.css";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const {  isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // redirect to landing page after logout
    toast.success("Logout successfull");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">MERN Auth</Link>
      </div>
      <ul className="navbar-links">
        {isAuthenticated ? (
          <>
            <li className="navbar-item">
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li className="navbar-item">
              <Link to="/login">Login</Link>
            </li>
            <li className="navbar-item">
              <Link to="/register">Register</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
