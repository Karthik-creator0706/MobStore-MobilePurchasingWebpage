import React, { useState } from "react";

import "../Loginpage/LoginPage.css";
import { Link } from "react-router-dom";
import Logo1 from "../../../Assets/Logo/Logo_1.jpg";
import { FiMail, FiAlertCircle, FiArrowLeft, FiCheckCircle, FiSmartphone, FiShoppingCart } from "react-icons/fi";

const ResetPass = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    // no backend yet — nothing is actually emailed
    setError("");
    setSent(true);
  };

  return (
    <div className="authPage">
      <div className="authBg" aria-hidden="true">
        <span className="authBlob authBlob1"></span>
        <span className="authBlob authBlob2"></span>
        <span className="authBlob authBlob3"></span>
        <FiSmartphone className="authFloat authFloat1" />
        <FiShoppingCart className="authFloat authFloat4" />
      </div>
      <div className="authCard">
        <img src={Logo1} alt="MobStore" className="authLogo" />
        <h2 className="authTitle">Reset your password</h2>

        {sent ? (
          <>
            <div className="authAvatar"><FiCheckCircle /></div>
            <p className="authSubtitle">
              If an account exists for <strong>{email}</strong>, a reset link will be sent to it.
            </p>
          </>
        ) : (
          <>
            <p className="authSubtitle">We will send you an email to reset your password</p>
            {error && <p className="authError" role="alert"><FiAlertCircle /> {error}</p>}
            <form className="authForm" onSubmit={handleSubmit} noValidate>
              <div className="authField">
                <span className="authFieldIcon"><FiMail /></span>
                <input
                  type="email"
                  placeholder=" "
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label>Email address</label>
              </div>
              <button type="submit" className="authBtn">Send reset link</button>
            </form>
          </>
        )}

        <Link to="/Login" className="authLink authBack"><FiArrowLeft /> Back to Login</Link>
      </div>
    </div>
  );
};

export default ResetPass;
