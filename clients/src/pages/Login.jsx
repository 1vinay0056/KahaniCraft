// src/pages/Login.jsx
import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login`, {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        alert("Login successful!");
        window.location.href = "/"; // home / generator page
      } else {
        alert(res.data.msg || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kc-auth-page">
      <div className="kc-auth-card">
        <h2 className="kc-auth-title">Welcome back</h2>
        <p className="kc-auth-subtitle">
          Log in to continue generating scripts with KahaniCraft.
        </p>

        <form onSubmit={handleLogin} className="kc-auth-form">
          <div className="kc-auth-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="kc-auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="kc-auth-btn" disabled={loading}>
            {loading ? "Signing in..." : "Log in"}
          </button>
        </form>

        <p className="kc-auth-bottom">
          New to KahaniCraft?
          <a href="/signup" className="kc-auth-link">
            {" "}Create account
          </a>
        </p>
      </div>
    </div>
  );
}
