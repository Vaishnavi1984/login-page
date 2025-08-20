const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// allow your React dev ports
app.use(cors({ origin: ["http://localhost:5173", "http://localhost:3000"] }));
app.use(express.json());

// in-memory users (demo only)
const users = [];

// REGISTER
app.post("/register", (req, res) => {
  const { username, password, email } = req.body;

  if (!username || !password || !email) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }
  const exists = users.some(u => u.username === username);
  if (exists) {
    return res.status(409).json({ success: false, message: "User already exists" });
  }
  users.push({ username, password, email });
  return res.json({ success: true, message: "Registration successful" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const ok = users.some(u => u.username === username && u.password === password)
            || (username === "admin@123" && password === "1234"); // demo fallback
  if (ok) return res.json({ success: true, redirectUrl: "http://localhost:5000/welcome" });
  return res.json({ success: false, message: "Invalid credentials" });
});

// WELCOME (auto redirect back to React)
app.get("/welcome", (req, res) => {
  res.send(`
    <html>
      <head>
        <meta http-equiv="refresh" content="3;url=http://localhost:5173" />
        <style>body{display:flex;justify-content:center;align-items:center;height:100vh;font-family:Arial;background:#f4f4f4}</style>
      </head>
      <body><div><h1>✅ Welcome to Node.js!</h1><p>Redirecting to login in 3 seconds…</p></div></body>
    </html>
  `);
});

// optional root
app.get("/", (_req, res) => res.send("Backend OK. Use /register or /login."));

app.listen(PORT, () => console.log('🚀 Server running on http://localhost:5000'));