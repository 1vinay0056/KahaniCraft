import { useState } from "react";
import axios from "axios";
import "./App.css"; // IMPORTANT: custom styles
const API_BASE = "http://localhost:5000";

function App() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("friendly");
  const [duration, setDuration] = useState(1);
  const [loading, setLoading] = useState(false); // fixed line
  const [result, setResult] = useState(null);

  const API_BASE = "http://localhost:5000"; // backend URL (fixed)

  const generateScript = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const resp = await axios.post(
        `${API_BASE}/api/scripts/generate`,
        { topic, tone, duration: Number(duration) },
        { timeout: 120000 }
      );
      if (resp.data?.success) {
        setResult(resp.data.data || resp.data.script || resp.data);
      } else {
        alert("API error: " + (resp.data?.error || "Unknown"));
      }
    } catch (err) {
      console.error(err);
      alert("Request failed: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kc-page">
      {/* 🔹 Top Navbar */}
      <header className="kc-navbar">
        <div className="kc-logo">KahaniCraft</div>
        <nav className="kc-nav-links">
          <a href="/">Home</a>
          <a href="/signup">Sign up</a>
          <a href="/login">login</a>
        </nav>
      </header>

      {/* 🔹 Main Card */}
      <div className="kc-card">
        <h1 className="kc-title">KahaniCraft — AI Script Generator</h1>
        <p className="kc-subtitle">
          Give a topic & tone, we’ll create a scene-by-scene YouTube script for you.
        </p>

        {/* Form */}
        <div className="kc-form">
          <div className="kc-field">
            <label>Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. 5 study hacks for college students"
            />
          </div>

          <div className="kc-row">
            <div className="kc-field">
              <label>Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                <option value="friendly">Friendly</option>
                <option value="professional">Professional</option>
                <option value="funny">Funny</option>
                <option value="dramatic">Dramatic</option>
              </select>
            </div>

            <div className="kc-field">
              <label>Duration (minutes)</label>
              <input
                type="number"
                value={duration}
                min={1}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={generateScript}
            disabled={loading}
            className="kc-button"
          >
            {loading ? "Generating..." : "Generate Script"}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="kc-result">
            <div className="kc-result-header">
              <h3>{result.title || "Generated Script"}</h3>
              <span className="kc-chip">{tone} tone</span>
            </div>

            {result.description && (
              <p className="kc-description">
                <strong>Description:</strong> {result.description}
              </p>
            )}

            <h4 className="kc-section-title">Scenes</h4>
            <div className="kc-scenes">
              {Array.isArray(result.scenes) ? (
                result.scenes.map((s, i) => (
                  <div key={i} className="kc-scene">
                    <div className="kc-scene-header">
                      <span className="kc-time">
                        {s.time || s.startTime || `Scene ${i + 1}`}
                      </span>
                    </div>
                    <p className="kc-scene-text">
                      {s.text || s.sceneText || s}
                    </p>
                    {(s.broll || s.shotNotes) && (
                      <p className="kc-notes">
                        {s.broll && <>B-roll: {s.broll}{"  "}</>}
                        {s.shotNotes && <>Shot: {s.shotNotes}</>}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <pre>{JSON.stringify(result, null, 2)}</pre>
              )}
            </div>
          </div>
        )}
      </div>

      <footer className="kc-footer">
        © {new Date().getFullYear()} KahaniCraft — Made with <span>❤</span>
      </footer>
    </div>
  );
}

export default App;
