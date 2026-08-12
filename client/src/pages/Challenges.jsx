import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const getDifficultyClass = (value) => {
  const key = String(value || "easy").toLowerCase();
  if (key === "beginner") return "easy";
  if (key === "intermediate") return "medium";
  if (key === "advanced") return "hard";
  if (key === "insane") return "hard";
  return ["easy", "medium", "hard"].includes(key) ? key : "easy";
};

export default function Challenges() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [category, setCategory] = useState("all");

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/challenges");
      const data = response.data;

      setChallenges(
        Array.isArray(data?.challenges)
          ? data.challenges
          : Array.isArray(data)
            ? data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load challenge database."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const categories = useMemo(
    () => [
      "all",
      ...new Set(challenges.map((item) => item.category).filter(Boolean)),
    ],
    [challenges]
  );

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return challenges.filter((challenge) => {
      const title = String(challenge.title || "").toLowerCase();
      const cat = String(challenge.category || "").toLowerCase();
      const diff = String(challenge.difficulty || "").toLowerCase();

      return (
        (!query || title.includes(query) || cat.includes(query)) &&
        (difficulty === "all" || diff === difficulty) &&
        (category === "all" || challenge.category === category)
      );
    });
  }, [challenges, search, difficulty, category]);

  const stats = useMemo(
    () => ({
      total: challenges.length,
      easy: challenges.filter((c) => String(c.difficulty).toLowerCase() === "easy").length,
      medium: challenges.filter((c) => String(c.difficulty).toLowerCase() === "medium").length,
      hard: challenges.filter((c) => String(c.difficulty).toLowerCase() === "hard").length,
      insane: challenges.filter((c) => String(c.difficulty).toLowerCase() === "insane").length,
      xp: challenges.reduce((sum, c) => sum + Number(c.points || 0), 0),
    }),
    [challenges]
  );

  if (loading) {
    return (
      <div className="challenge-network-page">
        <div className="challenge-loading">
          <div className="cyber-loader" />
          <div className="hud-label">LOADING MISSION DATABASE</div>
          <p>Establishing secure connection...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="challenge-network-page">
        <div className="challenge-error">
          <div className="challenge-error-icon">!</div>
          <div className="hud-label">SYSTEM ERROR</div>
          <h1>MISSION DATABASE OFFLINE</h1>
          <p>{error}</p>
          <button type="button" onClick={load}>RETRY CONNECTION</button>
          <div style={{ marginTop: 16 }}>
            <Link to="/dashboard">← COMMAND CENTER</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="challenge-network-page">
      <header className="challenge-topbar">
        <div>
          <div className="hud-label">HACKSTRATUM / MISSION NETWORK</div>
          <div className="challenge-status">OPERATIONS CHANNEL // ONLINE</div>
        </div>
        <Link to="/dashboard" className="challenge-back-button">
          ← COMMAND CENTER
        </Link>
      </header>

      <section className="challenge-hero">
        <div className="challenge-hero-content">
          <div className="hud-label">CYBER OPERATIONS SYSTEM</div>
          <h1>MISSION <span>DATABASE</span></h1>
          <p>
            Deploy into cybersecurity operations, solve objectives and
            capture flags to earn experience.
          </p>
        </div>
        <div className="challenge-core">
          <div className="challenge-core-ring"><span>⚔</span></div>
          <div className="challenge-core-label">OPERATIONS<br />NETWORK</div>
        </div>
      </section>

      <section className="challenge-stats">
        <div className="challenge-stat"><span>◈</span><div><small>TOTAL MISSIONS</small><strong>{stats.total}</strong></div></div>
        <div className="challenge-stat"><span>01</span><div><small>EASY</small><strong>{stats.easy}</strong></div></div>
        <div className="challenge-stat"><span>02</span><div><small>MEDIUM</small><strong>{stats.medium}</strong></div></div>
        <div className="challenge-stat"><span>03</span><div><small>HARD</small><strong>{stats.hard}</strong></div></div>
        <div className="challenge-stat"><span>⚡</span><div><small>AVAILABLE XP</small><strong>{stats.xp.toLocaleString()}</strong></div></div>
      </section>

      <section className="challenge-filter-panel">
        <div className="hud-label">MISSION FILTERS</div>
        <div className="challenge-filter-grid">
          <input
            type="text"
            placeholder="Search missions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">ALL DIFFICULTIES</option>
            <option value="easy">EASY</option>
            <option value="medium">MEDIUM</option>
            <option value="hard">HARD</option>
            <option value="insane">INSANE</option>
          </select>

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "ALL CATEGORIES" : String(item).replace(/-/g, " ").toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="challenge-results-header">
        <div>
          <div className="hud-label">AVAILABLE TARGETS</div>
          <h2>{filtered.length} MISSIONS</h2>
        </div>
        <div className="challenge-live-status"><span className="status-dot" /> LIVE DATABASE</div>
      </section>

      {filtered.length === 0 ? (
        <section className="challenge-empty">
          <div className="challenge-empty-icon">∅</div>
          <div className="hud-label">DATABASE RESPONSE</div>
          <h2>NO MISSIONS FOUND</h2>
          <p>Try changing your search or mission filters.</p>
        </section>
      ) : (
        <section className="challenge-grid">
          {filtered.map((challenge, index) => {
            const difficulty = getDifficultyClass(challenge.difficulty);
            const challengeCategory =
              String(challenge.category || "GENERAL")
                .replace(/-/g, " ")
                .toUpperCase();

            return (
              <Link
                key={challenge._id}
                to={`/challenges/${challenge._id}`}
                className="challenge-card"
              >
                <div className="challenge-card-top">
                  <span>TARGET / {String(index + 1).padStart(2, "0")}</span>
                  <span className={`badge badge-${difficulty}`}>
                    {challenge.difficulty || "EASY"}
                  </span>
                </div>

                <div className="challenge-card-icon">⚔</div>
                <div className="challenge-category">{challengeCategory}</div>
                <h3>{challenge.title}</h3>
                <p>
                  {challenge.description
                    ? String(challenge.description).slice(0, 150)
                    : "Mission briefing unavailable."}
                </p>

                <div className="challenge-card-divider" />

                <div className="challenge-card-footer">
                  <div>
                    <small>REWARD</small>
                    <strong>+{challenge.points || 0} XP</strong>
                  </div>
                  <span>ACCESS →</span>
                </div>
              </Link>
            );
          })}
        </section>
      )}

      <footer className="challenge-footer">
        <span>HACKSTRATUM SECURITY NETWORK</span>
        <span>MISSION CHANNEL: SECURE</span>
        <span>STATUS: OPERATIONAL</span>
      </footer>
    </div>
  );
}