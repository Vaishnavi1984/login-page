import { useState } from "react";
import "./LoginPage.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      // Open the Node.js welcome page in new tab
      window.location.href = data.redirectUrl;
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong!");
  }
};


  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="icon">
            <span role="img" aria-label="lock"></span>
          </div>
        </div>

        <h2 className="login-title">Login</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Email *</label>
          <input
            type="text"
            placeholder="Enter your Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password *</label>
          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="remember-me">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </div>

          <button type="submit" className="login-btn">LOGIN</button>
        </form>

        <div className="links">
  <a href="/register">Don’t have an account?</a>
  <a href="/forgot-password">Forgot password?</a>
</div>


        
      </div>
    </div>
  );
}