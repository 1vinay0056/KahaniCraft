// src/pages/Signup.jsx
import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/api/auth/signup`, {
        name,
        email,
        password,
      });

      if (res.data.success) {
        alert("Account created! Please log in.");
        window.location.href = "/login";
      } else {
        alert(res.data.msg || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "Signup error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kc-auth-page">
      <div className="kc-auth-card">
        <h2 className="kc-auth-title">Create your account</h2>
        <p className="kc-auth-subtitle">
          Start generating cinematic scripts with KahaniCraft.
        </p>

        <form onSubmit={handleSignup} className="kc-auth-form">
          <div className="kc-auth-field">
            <label>Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="kc-auth-bottom">
          Have an account?{" "}
          <a href="/login" className="kc-auth-link">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
