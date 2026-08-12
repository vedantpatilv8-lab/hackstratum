import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Register() {
  const { register } = useAuth();

  const [username, setUsername] = useState("");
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
      await register({ username, email, password });
      // No manual navigate() here — PublicRoute in App.jsx
      // redirects to /dashboard automatically once `user` updates.
    } catch (err) {
      console.error("REGISTER ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Unable to create your account.";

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
              OPERATIVE REGISTRATION
            </div>

            <h1>
              Join <span>HackStratum</span>
            </h1>

            <p>
              Create your operative profile and begin
              your cybersecurity training journey.
            </p>
          </div>

          <form
            className="cv-login-form"
            onSubmit={handleSubmit}
          >

            <div className="cv-field">
              <label htmlFor="username">
                OPERATIVE IDENTIFIER
              </label>

              <div className="cv-input-wrapper">
                <span className="cv-input-icon">◈</span>
                <input
                  id="username"
                  type="text"
                  value={username}
                  placeholder="Choose your username (min 3 characters)"
                  autoComplete="username"
                  disabled={busy}
                  required
                  minLength={3}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </div>
            </div>

            <div className="cv-field">
              <label htmlFor="register-email">
                OPERATIVE EMAIL
              </label>

              <div className="cv-input-wrapper">
                <span className="cv-input-icon">@</span>
                <input
                  id="register-email"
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
                <label htmlFor="register-password">
                  CREATE ACCESS PASSWORD
                </label>
                <span>ENCRYPTED</span>
              </div>

              <div className="cv-input-wrapper">
                <span className="cv-input-icon">*</span>
                <input
                  id="register-password"
                  type="password"
                  value={password}
                  placeholder="Create secure password"
                  autoComplete="new-password"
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
                  <strong>REGISTRATION FAILED</strong>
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
                {busy ? "CREATING PROFILE..." : "CREATE OPERATIVE ACCOUNT"}
              </span>
              <span className="cv-button-arrow">→</span>
            </button>

          </form>

          <div className="cv-register">
            <span>ALREADY REGISTERED?</span>
            <Link to="/login">
              RETURN TO LOGIN
              <span> →</span>
            </Link>
          </div>

        </div>

        <div className="cv-security-info">
          <div>
            <span className="cv-security-icon">◈</span>
            <div>
              <strong>PROFILE PROTECTION</strong>
              <small>SECURE USER STORAGE</small>
            </div>
          </div>

          <div>
            <span className="cv-security-icon">◉</span>
            <div>
              <strong>TRAINING ACCESS</strong>
              <small>GAMIFIED CYBER ACADEMY</small>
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