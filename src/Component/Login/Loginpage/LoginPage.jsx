import React, { useEffect, useRef, useState } from "react";
import './LoginPage.css';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loginUser, registerUser, logout, clearError } from "../../../Features/authSlice";
import Logo1 from "../../../Assets/Logo/Logo_1.jpg";
import {
  FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle, FiArrowRight,
  FiLogOut, FiShoppingBag, FiShoppingCart, FiSmartphone, FiShield
} from "react-icons/fi";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const strengthOf = (password) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score++;
  return score;
};
const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];

// Input with floating label, icon, show/hide password and caps lock hint
function Field({ icon, label, type = "text", value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const isPassword = type === "password";
  const checkCaps = (e) => isPassword && setCapsOn(e.getModifierState("CapsLock"));

  return (
    <div className="authField">
      <span className="authFieldIcon">{icon}</span>
      <input
        type={isPassword && show ? "text" : type}
        placeholder=" "
        value={value}
        onChange={onChange}
        onKeyUp={checkCaps}
        onBlur={() => setCapsOn(false)}
        autoComplete={autoComplete}
      />
      <label>{label}</label>
      {isPassword && (
        <button
          type="button"
          className="authEye"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      )}
      {capsOn && <span className="authCaps">Caps Lock is on</span>}
    </div>
  );
}

const LoginSignUp = () => {
  const [activeTab, setActiveTab] = useState("tabButton1");
  const [loginForm, setLoginForm] = useState({ email: "", password: "", remember: false });
  const [registerForm, setRegisterForm] = useState({ username: "", email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [attempt, setAttempt] = useState(0);
  const { currentUser, error, status } = useSelector((state) => state.auth);
  const loading = status === "loading";
  const cartCount = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const submitted = useRef(false);

  // clear any old auth error when leaving the page
  useEffect(() => () => dispatch(clearError()), [dispatch]);

  // after a successful login, go to the page they came from (or home)
  useEffect(() => {
    if (currentUser && submitted.current) {
      submitted.current = false;
      navigate(location.state?.from || "/", { replace: true });
    }
  }, [currentUser, navigate, location.state]);

  const handleTab = (tab) => {
    setActiveTab(tab);
    setFormError("");
    setSuccess("");
    dispatch(clearError());
  };

  const fail = (msg) => {
    setFormError(msg);
    setSuccess("");
    setAttempt((n) => n + 1);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loading) return;
    if (!emailPattern.test(loginForm.email)) return fail("Please enter a valid email address");
    if (!loginForm.password) return fail("Please enter your password");
    setFormError("");
    setSuccess("");
    submitted.current = true;
    // re-key the error box so it shakes on each failure
    dispatch(loginUser(loginForm)).finally(() => setAttempt((n) => n + 1));
  };

  // one-click login with a demo account (see App/api.js)
  const demoLogin = (email, password) => {
    if (loading) return;
    setFormError("");
    setSuccess("");
    submitted.current = true;
    setLoginForm({ email, password, remember: false });
    dispatch(loginUser({ email, password, remember: false })).finally(() => setAttempt((n) => n + 1));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (loading) return;
    if (registerForm.username.trim().length < 3) return fail("Username must be at least 3 characters");
    if (!emailPattern.test(registerForm.email)) return fail("Please enter a valid email address");
    if (registerForm.password.length < 6) return fail("Password must be at least 6 characters");
    setFormError("");
    dispatch(registerUser({ ...registerForm, username: registerForm.username.trim() }))
      .unwrap()
      .then((user) => {
        // account saved → switch to Login with the email filled in
        setActiveTab("tabButton1");
        setLoginForm({ email: user.email, password: "", remember: false });
        setRegisterForm({ username: "", email: "", password: "" });
        setSuccess(`Account created for ${user.username}! Please log in.`);
      })
      .catch(() => setAttempt((n) => n + 1));
  };

  const message = formError || error;
  const strength = strengthOf(registerForm.password);
  const isLogin = activeTab === "tabButton1";

  const background = (
    <div className="authBg" aria-hidden="true">
      <span className="authBlob authBlob1"></span>
      <span className="authBlob authBlob2"></span>
      <span className="authBlob authBlob3"></span>
      <FiSmartphone className="authFloat authFloat1" />
      <FiShoppingCart className="authFloat authFloat2" />
      <FiSmartphone className="authFloat authFloat3" />
      <FiShoppingBag className="authFloat authFloat4" />
    </div>
  );

  // logged in → account view
  if (currentUser) {
    return (
      <div className="authPage">
        {background}
        <div className="authCard">
          <img src={Logo1} alt="MobStore" className="authLogo" />
          <div className="authAvatar">{currentUser.username.charAt(0).toUpperCase()}</div>
          <h2 className="authTitle">Hello, {currentUser.username}</h2>
          <p className="authSubtitle">{currentUser.email}</p>
          <div className="authStat">
            <FiShoppingCart /> {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
          </div>
          <div className="authActions">
            <button className="authBtn" onClick={() => navigate("/Shop")}>
              <FiShoppingBag /> Continue Shopping
            </button>
            <button className="authBtn authBtnGhost" onClick={() => navigate("/Cart")}>
              <FiShoppingCart /> View Cart
            </button>
            <button className="authBtn authBtnGhost authBtnDanger" onClick={() => dispatch(logout())}>
              <FiLogOut /> Log Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="authPage">
      {background}
      <div className="authCard">
        <img src={Logo1} alt="MobStore" className="authLogo" />
        <h2 className="authTitle">{isLogin ? "Welcome back" : "Create your account"}</h2>
        <p className="authSubtitle">
          {isLogin ? "Log in to explore the latest smartphones" : "Join MobStore in a few seconds"}
        </p>

        <div className="authTabs">
          <span className={`authTabIndicator ${isLogin ? "" : "right"}`}></span>
          <button type="button" className={isLogin ? "active" : ""} onClick={() => handleTab("tabButton1")}>
            Login
          </button>
          <button type="button" className={!isLogin ? "active" : ""} onClick={() => handleTab("tabButton2")}>
            Register
          </button>
        </div>

        {message && (
          <p className="authError" key={attempt} role="alert">
            <FiAlertCircle /> {message}
          </p>
        )}
        {!message && success && (
          <p className="authSuccess" role="status">
            <FiCheckCircle /> {success}
          </p>
        )}

        {/* tab1 */}
        {isLogin && (
          <form className="authForm" onSubmit={handleLogin} noValidate key="login">
            <Field
              icon={<FiMail />}
              label="Email address"
              type="email"
              autoComplete="email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
            />
            <Field
              icon={<FiLock />}
              label="Password"
              type="password"
              autoComplete="current-password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            />
            <div className="authRow">
              <label className="authCheck">
                <input
                  type="checkbox"
                  checked={loginForm.remember}
                  onChange={(e) => setLoginForm({ ...loginForm, remember: e.target.checked })}
                />
                <span className="authCheckBox"></span>
                Remember me
              </label>
              <Link to="/ResetPage" className="authLink">Lost password?</Link>
            </div>
            <button type="submit" className="authBtn" disabled={loading}>
              {loading ? <span className="authSpinner"></span> : <>Log In <FiArrowRight /></>}
            </button>
            <p className="authSwitch">
              No account yet?{" "}
              <span onClick={() => handleTab("tabButton2")}>Create Account</span>
            </p>
            <div className="authDemo">
              <p className="authDivider"><span>or try the demo</span></p>
              <div className="authDemoBtns">
                <button type="button" className="authBtn authBtnGhost" disabled={loading} onClick={() => demoLogin("demo@mobstore.com", "demo123")}>
                  <FiUser /> Customer
                </button>
                <button type="button" className="authBtn authBtnGhost" disabled={loading} onClick={() => demoLogin("admin@mobstore.com", "admin123")}>
                  <FiShield /> Admin
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab2 */}
        {!isLogin && (
          <form className="authForm" onSubmit={handleRegister} noValidate key="register">
            <Field
              icon={<FiUser />}
              label="Username"
              autoComplete="username"
              value={registerForm.username}
              onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
            />
            <Field
              icon={<FiMail />}
              label="Email address"
              type="email"
              autoComplete="email"
              value={registerForm.email}
              onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
            />
            <Field
              icon={<FiLock />}
              label="Password (min 6 characters)"
              type="password"
              autoComplete="new-password"
              value={registerForm.password}
              onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
            />
            {registerForm.password && (
              <div className={`authStrength level${strength}`}>
                <div className="authStrengthBars">
                  <span></span><span></span><span></span><span></span>
                </div>
                <small>{strengthLabels[strength]}</small>
              </div>
            )}
            <p className="authNote">
              Your personal data will be used to support your experience throughout this
              website, to manage access to your account, and for other purposes described
              in our <Link to="/Privacy" className="authLink">privacy policy</Link>.
            </p>
            <button type="submit" className="authBtn" disabled={loading}>
              {loading ? <span className="authSpinner"></span> : <>Register <FiArrowRight /></>}
            </button>
            <p className="authSwitch">
              Already have an account?{" "}
              <span onClick={() => handleTab("tabButton1")}>Log In</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginSignUp;
