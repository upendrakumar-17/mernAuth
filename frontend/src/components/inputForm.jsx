import React, { useState } from "react";
import '../css/inputForm.css';

const InputForm = ({ onSubmit, submitText='Login' }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{submitText}</h2>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
          className="form-input"
        />
      </div>

      <button type="submit" className="form-button">{submitText}</button>
    </form>
  );
};

export default InputForm;
