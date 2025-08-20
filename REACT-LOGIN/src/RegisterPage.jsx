import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./LoginPage.css";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, email }),
      });

      // if backend returned HTML or an error status, throw (prevents .json() crash)
      if (!res.ok) throw new Error('HTTP ${res.status}');

      const data = await res.json();
      if (data.success) {
        alert("Registration successful! Please login.");
        navigate("/"); // back to Login
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong while registering.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Create Account</h2>
        <form onSubmit={handleRegister} className="login-form">
          <label>Email *</label>
          <input type="email" value={email} placeholder="Enter your Email"
                 onChange={(e) => setEmail(e.target.value)} required />
          <label>Username *</label>
          <input type="text" value={username} placeholder="Choose a Username"
                 onChange={(e) => setUsername(e.target.value)} required />
          <label>Password *</label>
          <input type="password" value={password} placeholder="Create a Password"
                 onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Please wait…" : "REGISTER"}
          </button>
        </form>

        <div className="links">
          <Link to="/">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}