import { React,  useContext } from "react";
import InputForm from "../components/inputForm";
import Navbar from "../components/navbar";
import { useNavigate } from "react-router-dom";
import "../css/login.css";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogin = async ({ email, password }) => {
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      console.log(data);
      toast.success(data.message);
      login(data.user);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="login-container">
      
      <div className="login-card">
        <h2>Login to Your Account</h2>
        <p>Enter your email and password to continue.</p>
        <InputForm onSubmit={handleLogin} submitText="Login" />
      </div>
    </div>
    </>
  );
};

export default Login;
