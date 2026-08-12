import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (busy) return;

    setError("");
    setBusy(true);

    try {
      await login({ email, password });
      // No manual navigate() here — PublicRoute in App.jsx
      // redirects to /dashboard automatically once `user` updates.
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Unable to authenticate.";

      setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="cv-login-page">

      <div className="cv-grid" />
      <div className="cv-glow cv-glow-one" />
      <div className="cv-glow cv-glow-two" />

      <header className="cv-login-header">
        <Link to="/" className="cv-logo">
          <span className="cv-logo-mark">H</span>
          <span>
            <strong>HACK</strong>
            STRATUM
          </span>
        </Link>

        <div className="cv-status">
          <span className="cv-status-dot" />
          SYSTEM ONLINE
        </div>
      </header>

      <section className="cv-login-wrapper">

        <div className="cv-login-card">

          <div className="cv-card-line" />

          <div className="cv-login-intro">
            <div className="cv-terminal-label">
              ACCESS TERMINAL
            </div>

            <h1>
              Welcome <span>Back</span>
            </h1>

            <p>
              Authenticate your operative session
              to continue your cybersecurity training.
            </p>
          </div>

          <form
            className="cv-login-form"
            onSubmit={handleSubmit}
          >

            <div className="cv-field">
              <label htmlFor="email">
                OPERATIVE EMAIL
              </label>

              <div className="cv-input-wrapper">
                <span className="cv-input-icon">@</span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  placeholder="operative@hackstratum.io"
                  autoComplete="email"
                  disabled={busy}
                  required
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="cv-field">
              <div className="cv-password-label">
                <label htmlFor="password">
                  ACCESS PASSWORD
                </label>
                <span>ENCRYPTED</span>
              </div>

              <div className="cv-input-wrapper">
                <span className="cv-input-icon">*</span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  placeholder="Enter secure password"
                  autoComplete="current-password"
                  disabled={busy}
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="cv-login-error">
                <span>!</span>
                <div>
                  <strong>ACCESS DENIED</strong>
                  <p>{error}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="cv-login-button"
              disabled={busy}
            >
              <span>
                {busy ? "AUTHENTICATING..." : "INITIALIZE SESSION"}
              </span>
              <span className="cv-button-arrow">→</span>
            </button>

          </form>

          <div className="cv-register">
            <span>NEW OPERATIVE?</span>
            <Link to="/register">
              CREATE ACCOUNT
              <span> →</span>
            </Link>
          </div>

        </div>

        <div className="cv-security-info">
          <div>
            <span className="cv-security-icon">◈</span>
            <div>
              <strong>SECURE CONNECTION</strong>
              <small>JWT AUTHENTICATION</small>
            </div>
          </div>

          <div>
            <span className="cv-security-icon">◉</span>
            <div>
              <strong>ENCRYPTED ACCESS</strong>
              <small>PROTECTED SESSION</small>
            </div>
          </div>
        </div>

      </section>

      <footer className="cv-login-footer">
        <span>HACKSTRATUM</span>
        <span>///</span>
        <span>CYBERSECURITY TRAINING PLATFORM</span>
        <span>///</span>
        <span>v1.0.0</span>
      </footer>

    </main>
  );
}