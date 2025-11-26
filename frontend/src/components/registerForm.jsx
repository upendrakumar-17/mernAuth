import React, { useState } from "react";
import '../css/registerForm.css';


const RegisterForm = ({ onSubmit, submitText = "Register" }) => {
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleRegister = (e) => {
    e.preventDefault();
    onSubmit(registerData);
  };

  return (
    <form className="register-form" onSubmit={handleRegister}>
      <h2 className="form-title">{submitText}</h2>

      <div className="form-group">
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          name="name"
          value={registerData.name}
          onChange={handleChange}
          required
          placeholder="Enter your name"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          name="email"
          value={registerData.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          name="password"
          value={registerData.password}
          onChange={handleChange}
          required
          placeholder="Enter your password"
          className="form-input"
        />
      </div>

      <button type="submit" className="form-button">{submitText}</button>
    </form>
  );
};

export default RegisterForm;
