import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/challenge-detail-fix.css"; // adjust path to wherever you save it

const getCategoryIcon = (category) => {
  const icons = {
  "sql-injection": "💉",
  xss: "⚡",
  "auth-flaws": "🔐",
  linux: "🐧",
  networking: "🌐",
  cryptography: "🔒",
};
  return icons[String(category || "").toLowerCase()] || "🛡️";
};

const getDifficultyClass = (difficulty) => {
  switch (String(difficulty || "").toLowerCase()) {
    case "easy":
      return "difficulty-easy";
    case "medium":
      return "difficulty-medium";
    case "hard":
      return "difficulty-hard";
    case "insane":
    case "nightmare":
      return "difficulty-nightmare";
    default:
      return "difficulty-medium";
  }
};

const normalizeOutput = (value) => {
  if (Array.isArray(value)) {
    return value.join("\n");
  }

  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
};

function ChallengeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [flag, setFlag] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "info") => {
    setToast({
      message,
      type,
      id: Date.now(),
    });
  }, []);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3200);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toast]);

  const fetchChallenge = useCallback(async () => {
    if (!id) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/challenges/${id}`);

      const data = response?.data;

      if (data?.challenge) {
        setChallenge(data.challenge);
      } else if (data?.data) {
        setChallenge(data.data);
      } else if (data) {
        setChallenge(data);
      } else {
        setError("Challenge was not found.");
      }
    } catch (err) {
      console.error("Failed to load challenge:", err);

      const status = err?.response?.status;

      if (status === 401) {
        setError("Your session has expired. Please log in again.");
      } else if (status === 404) {
        setError("Challenge not found.");
      } else {
        setError(
          err?.response?.data?.message ||
            "Unable to load this challenge."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!id) {
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/challenges/${id}`);

        if (cancelled) {
          return;
        }

        const data = response?.data;

        if (data?.challenge) {
          setChallenge(data.challenge);
        } else if (data?.data) {
          setChallenge(data.data);
        } else if (data) {
          setChallenge(data);
        } else {
          setError("Challenge was not found.");
        }
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load challenge:", err);

        const status = err?.response?.status;

        if (status === 401) {
          setError("Your session has expired. Please log in again.");
        } else if (status === 404) {
          setError("Challenge not found.");
        } else {
          setError(
            err?.response?.data?.message ||
              "Unable to load this challenge."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const submitFlag = async () => {
    if (!flag.trim()) {
      showToast("Enter a flag first.", "warning");
      return;
    }

    if (!challenge?._id && !challenge?.id) {
      showToast("Challenge information is unavailable.", "error");
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const challengeId = challenge._id || challenge.id;

      const response = await api.post(
        `/challenges/${challengeId}/submit`,
        {
          flag: flag.trim(),
        }
      );

      const data = response?.data || {};

      const isCorrect = Boolean(data.correct);
const pointsEarned = Number(data.pointsEarned || 0);

setResult({
  success: isCorrect,
  message:
    data.message ||
    (isCorrect
      ? "Correct flag!"
      : "Incorrect flag."),
  points: pointsEarned,
  totalXp: data.totalXp,
  level: data.level,
  streak: data.streak,
});

if (isCorrect) {
  showToast(
    `Challenge solved! +${pointsEarned} XP`,
    "success"
  );
  setFlag("");
} else {
  showToast(
    data.message || "Incorrect flag.",
    "error"
  );
}
    } catch (err) {
      console.error("Flag submission failed:", err);

      const message =
        err?.response?.data?.message ||
        "Unable to submit flag.";

      setResult({
        success: false,
        message,
        points: 0,
      });

      showToast(message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const revealHint = (index) => {
    if (revealedHints.includes(index)) {
      return;
    }

    setRevealedHints((previous) => [
      ...previous,
      index,
    ]);

    showToast("Hint unlocked.", "info");
  };

  const retry = () => {
    setResult(null);
    setFlag("");
    void fetchChallenge();
  };

  if (loading) {
    return (
      <div className="challenge-detail-page">
        <div className="cyber-loading-screen">
          <div className="rank-core diamond">
            <span>◈</span>
          </div>

          <div className="loading-title">
            LOADING MISSION
          </div>

          <div className="loading-bar">
            <div className="loading-bar-fill" />
          </div>

          <div className="loading-text">
            Establishing secure connection...
          </div>
        </div>
      </div>
    );
  }

  if (error || !challenge) {
    return (
      <div className="challenge-detail-page">
        <div className="cyber-error-panel">
          <div className="error-icon">⚠</div>

          <h1>MISSION UNAVAILABLE</h1>

          <p>{error || "Challenge not found."}</p>

          <div className="error-actions">
            <button
              type="button"
              className="cyber-btn"
              onClick={() => navigate("/challenges")}
            >
              ← BACK TO CHALLENGES
            </button>

            <button
              type="button"
              className="cyber-btn"
              onClick={retry}
            >
              ↻ RETRY
            </button>
          </div>
        </div>
      </div>
    );
  }

  const hints = Array.isArray(challenge.hints)
    ? challenge.hints
    : [];

  const terminalLines = Array.isArray(challenge.terminal)
    ? challenge.terminal
    : challenge.terminal
      ? [challenge.terminal]
      : [];

  const difficulty =
    String(challenge.difficulty || "medium").toLowerCase();

  const difficultyClass =
    getDifficultyClass(difficulty);

  const category =
    challenge.category || "cybersecurity";

  const categoryIcon =
    getCategoryIcon(category);

  const points =
    Number(challenge.points || challenge.xp || 0);

  return (
    <div
      className={`challenge-detail-page ${difficultyClass}`}
    >
      {toast && (
        <div
          className={`cyber-toast cyber-toast-${toast.type}`}
        >
          <span className="toast-indicator">
            {toast.type === "success"
              ? "✓"
              : toast.type === "error"
                ? "!"
                : "◆"}
          </span>

          <span>{toast.message}</span>
        </div>
      )}

      <div className="challenge-background-grid" />
      <div className="challenge-scanlines" />

      <header className="challenge-topbar">
        <button
          type="button"
          className="cyber-back-btn"
          onClick={() => navigate("/challenges")}
        >
          ← CHALLENGES
        </button>

        <div className="mission-status">
          <span className="status-dot" />
          MISSION DATABASE ONLINE
        </div>
      </header>

      <main className="challenge-container">
        <section className="challenge-hero">
          <div className="challenge-icon-core">
            <span>{challenge.icon || categoryIcon}</span>
          </div>

          <div className="challenge-heading">
            <div className="challenge-category">
              {categoryIcon}{" "}
              {String(category).toUpperCase()}
            </div>

            <h1>{challenge.title}</h1>

            <p>
              {challenge.description ||
                "Complete this cybersecurity mission."}
            </p>

            <div className="challenge-meta">
              <span
                className={`difficulty-badge ${difficultyClass}`}
              >
                {difficulty.toUpperCase()}
              </span>

              <span className="points-badge">
                ⚡ {points} XP
              </span>

              {challenge.isPro && (
                <span className="pro-badge">
                  ◆ PRO
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="challenge-grid">
          <div className="challenge-main-column">
            <article className="mission-panel">
              <div className="panel-header">
                <span>MISSION BRIEFING</span>
                <span className="panel-code">
                  CV-{String(challenge._id || "").slice(-6)}
                </span>
              </div>

              <div className="mission-content">
                <h2>
                  <span>◇</span> OBJECTIVE
                </h2>

                <p>
                  {challenge.objective ||
                    "Analyze the provided information and determine the correct security answer."}
                </p>
              </div>
            </article>

            {terminalLines.length > 0 && (
              <article className="terminal-panel">
                <div className="terminal-header">
                  <div className="terminal-controls">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="terminal-title">
                    HACKSTRATUM TERMINAL
                  </div>

                  <div className="terminal-status">
                    LIVE
                  </div>
                </div>

                <div className="terminal-body scan">
                  <div className="terminal-prompt">
                    root@hackstratum:~$
                  </div>

                  {terminalLines.map((line, index) => (
                    <div
                      className="terminal-line"
                      key={`${index}-${line}`}
                    >
                      {normalizeOutput(line)}
                    </div>
                  ))}

                  <div className="terminal-cursor">
                    ▌
                  </div>
                </div>
              </article>
            )}

            <article className="submission-panel">
              <div className="panel-header">
                <span>FLAG SUBMISSION</span>
                <span>SECURE CHANNEL</span>
              </div>

              <div className="submission-content">
                <label htmlFor="challenge-flag">
                  ENTER CAPTURED FLAG
                </label>

                <div className="flag-input-row">
                  <input
                    id="challenge-flag"
                    type="text"
                    value={flag}
                    onChange={(event) =>
                      setFlag(event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        void submitFlag();
                      }
                    }}
                    placeholder="CTF{...}"
                    autoComplete="off"
                    spellCheck="false"
                    disabled={submitting}
                  />

                  <button
                    type="button"
                    className="submit-flag-btn"
                    onClick={submitFlag}
                    disabled={submitting}
                  >
                    {submitting
                      ? "VERIFYING..."
                      : "SUBMIT FLAG"}
                  </button>
                </div>

                {result && (
                  <div
                    className={`submission-result ${
                      result.success
                        ? "result-success"
                        : "result-failure"
                    }`}
                  >
                    <div className="result-icon">
                      {result.success ? "✓" : "✕"}
                    </div>

                    <div>
                      <strong>
                        {result.success
                          ? "MISSION COMPLETE"
                          : "SUBMISSION REJECTED"}
                      </strong>

                      <p>{result.message}</p>

                      {result.success &&
                        result.points > 0 && (
                          <span>
                            +{result.points} XP
                          </span>
                        )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </div>

          <aside className="challenge-side-column">
            <article className="objective-card">
              <div className="side-card-header">
                <span>MISSION DATA</span>
              </div>

              <div className="mission-stat">
                <span>CLASS</span>
                <strong>
                  {difficulty.toUpperCase()}
                </strong>
              </div>

              <div className="mission-stat">
                <span>CATEGORY</span>
                <strong>
                  {String(category).toUpperCase()}
                </strong>
              </div>

              <div className="mission-stat">
                <span>REWARD</span>
                <strong>{points} XP</strong>
              </div>

              <div className="mission-stat">
                <span>STATUS</span>
                <strong>ACTIVE</strong>
              </div>
            </article>

            {hints.length > 0 && (
              <article className="hints-card">
                <div className="side-card-header">
                  <span>INTELLIGENCE HINTS</span>

                  <button
                    type="button"
                    onClick={() =>
                      setShowHints((value) => !value)
                    }
                  >
                    {showHints ? "HIDE" : "SHOW"}
                  </button>
                </div>

                {showHints && (
                  <div className="hints-list">
                    {hints.map((hint, index) => {
                      const unlocked =
                        revealedHints.includes(index);

                      const text =
                        typeof hint === "string"
                          ? hint
                          : hint?.text ||
                            "No hint information.";

                      const cost =
                        typeof hint === "object"
                          ? Number(hint?.cost || 0)
                          : 0;

                      return (
                        <div
                          className={`hint-item ${
                            unlocked
                              ? "hint-unlocked"
                              : ""
                          }`}
                          key={index}
                        >
                          <div className="hint-number">
                            {index + 1}
                          </div>

                          {!unlocked ? (
                            <button
                              type="button"
                              className="hint-unlock-btn"
                              onClick={() =>
                                revealHint(index)
                              }
                            >
                              🔒 UNLOCK
                              {cost > 0
                                ? ` · ${cost} XP`
                                : ""}
                            </button>
                          ) : (
                            <div className="hint-text">
                              {text}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            )}

            <article className="protocol-card">
              <div className="side-card-header">
                <span>OPERATIVE PROTOCOL</span>
              </div>

              <ol>
                <li>Analyze the mission briefing.</li>
                <li>Inspect terminal intelligence.</li>
                <li>Use hints only when required.</li>
                <li>Submit the captured flag.</li>
                <li>Secure your XP reward.</li>
              </ol>
            </article>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default ChallengeDetail;