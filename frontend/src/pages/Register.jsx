// import React, {useContext} from "react";
// import Navbar from "../components/navbar";
// import RegisterForm from "../components/registerForm";
// import { useNavigate } from "react-router-dom";
// import "../css/register.css";
// import { AuthContext } from "../context/authContext";

// const Register = () => {
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const handleRegister = async ({ name, email, password }) => {
//     try {
//       const res = await fetch("http://localhost:5000/api/users/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, email, password }),
//       });
//       const data = await res.json();
//       alert(data.message);
//       login(data.user);
//       navigate('/dashboard');
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <>
//     <Navbar />
//     <div className="register-container">
      
//       <div className="register-card">
//         <h2>Create an Account</h2>
//         <p>Fill in your details to get started.</p>
//         <RegisterForm onSubmit={handleRegister} submitText="Register" />
//       </div>
//     </div>
//     </>
//   );
// };

// export default Register;
import React, { useContext, useState } from "react";
import Navbar from "../components/navbar";
import RegisterForm from "../components/registerForm";
import { useNavigate } from "react-router-dom";
import "../css/register.css";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // OTP-related states
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const [tempUserData, setTempUserData] = useState(null);

  // STEP 1️⃣ Generate OTP
  const handleGenerateOTP = async ({ name, email, password }) => {
    try {
      const res = await fetch("http://localhost:5000/api/otp/generate-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("OTP generated! Check backend console.");
        setTempUserData({ name, email, password }); // temporarily store user info
        setOtpSent(true);
      } else {
        toast.error(data.error || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // STEP 2️⃣ Verify OTP
  const handleVerifyOTP = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/otp/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: tempUserData.email, enteredOTP: otp }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("OTP verified successfully!");
        setOtpVerified(true);
      } else {
        toast.error(data.error || "Invalid OTP");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // STEP 3️⃣ Register user after OTP verification
  const handleRegister = async () => {
    if (!otpVerified) {
      return alert("Please verify OTP first!");
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tempUserData),
      });

      const data = await res.json();
      toast.success(data.message);
      if (res.ok) {
        login(data.user);
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="register-container">
        <div className="register-card">
          <h2>Create an Account</h2>
          <p>Fill in your details to get started.</p>

          {/* STEP 1: Show form to collect details */}
          {!otpSent && <RegisterForm onSubmit={handleGenerateOTP} submitText="Send OTP" />}

          {/* STEP 2: Show OTP input */}
          {otpSent && !otpVerified && (
            <div style={{ marginTop: "20px" }}>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="form-input"
              />
              <button onClick={handleVerifyOTP} className="form-button">
                Verify OTP
              </button>
            </div>
          )}

          {/* STEP 3: Show Register button after OTP verified */}
          {otpVerified && (
            <button onClick={handleRegister} className="form-button">
              Register
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Register;
