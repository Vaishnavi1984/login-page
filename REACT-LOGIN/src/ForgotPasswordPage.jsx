import { useState } from "react";
import "./LoginPage.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    alert('Password reset link sent to ${email}');
    // later connect to backend
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Forgot Password</h2>
        <form onSubmit={handleReset} className="login-form">
          <label>Email *</label>
          <input
            type="email"
            placeholder="Enter your registered Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">RESET PASSWORD</button>
        </form>

        <div className="links">
          <a href="/">Back to Login</a>
        </div>
      </div>
    </div>
  );
}