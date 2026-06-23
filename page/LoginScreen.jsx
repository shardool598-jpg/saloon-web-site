import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./LoginScreen.css";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      alert("Please enter both email and password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/users");

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const users = await response.json();

      const matchedUser = users.find(
        (user) =>
          user.email?.toLowerCase() === trimmedEmail &&
          user.password === trimmedPassword
      );

      if (matchedUser) {
        // Session Storage
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("userId", matchedUser.id);
        sessionStorage.setItem("email", matchedUser.email);

        // Cookie (expires in 1 day)
        Cookies.set("isLoggedIn", "true", { expires: 1 });
        Cookies.set("email", matchedUser.email, { expires: 1 });

        navigate("/Hero");
      } else {
        alert("Invalid Email or Password");
      }
    } catch (error) {
      console.error(error);
      alert("Unable to login. Please check your connection and try again.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h1 className="login-title">Login to your Account</h1>

        <div className="input-group">
          <label className="input-label">Email Address</label>
          <div className="input-box">
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <div className="input-box">
            <input
              type={showPassword ? "text" : "password"}
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}