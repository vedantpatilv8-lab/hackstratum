
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const loadLeaderboard = async () => {
      try {
        const response = await api.get("/challenges/leaderboard/top");

        if (!mounted) return;

        setUsers(Array.isArray(response.data) ? response.data : []);
        setError("");
      } catch (err) {
        console.error("Failed to load leaderboard:", err);

        if (!mounted) return;

        setError(
          err.response?.data?.message ||
            "Unable to establish leaderboard connection."
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadLeaderboard();

    return () => {
      mounted = false;
    };
  }, []);

  const totalXP = users.reduce(
    (sum, user) => sum + Number(user.xp || 0),
    0
  );

  const getRankIcon = (index) => {
    if (index === 0) return "♛";
    if (index === 1) return "◆";
    if (index === 2) return "◈";

    return String(index + 1).padStart(2, "0");
  };

  const getRankClass = (index) => {
    if (index === 0) return "rank-1";
    if (index === 1) return "rank-2";
    if (index === 2) return "rank-3";

    return "";
  };

  if (loading) {
    return (
      <div className="leaderboard-page">
        <header className="leaderboard-topbar">
          <div>
            <div className="hud-label">
              HACKSTRATUM / RANKING NETWORK
            </div>

            <div className="leaderboard-status">
              INITIALIZING RANKING CHANNEL...
            </div>
          </div>

          <Link to="/dashboard" className="leaderboard-back">
            ← COMMAND CENTER
          </Link>
        </header>

        <main className="leaderboard-container">
          <section className="leaderboard-panel">
            <div className="leaderboard-empty">
              <div className="cyber-loader" />

              <div className="hud-label">
                HACKSTRATUM DATABASE
              </div>

              <h2>LOADING OPERATIVE RANKINGS</h2>

              <p>
                Establishing secure connection to the global
                ranking network...
              </p>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard-page">
        <header className="leaderboard-topbar">
          <div>
            <div className="hud-label">
              HACKSTRATUM / RANKING NETWORK
            </div>

            <div className="leaderboard-status">
              RANKING CHANNEL // OFFLINE
            </div>
          </div>

          <Link to="/dashboard" className="leaderboard-back">
            ← COMMAND CENTER
          </Link>
        </header>

        <main className="leaderboard-container">
          <section className="leaderboard-panel">
            <div className="leaderboard-empty">
              <div>!</div>

              <div className="hud-label">
                SYSTEM ERROR
              </div>

              <h2>LEADERBOARD OFFLINE</h2>

              <p>{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
              >
                RETRY CONNECTION
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="leaderboard-page">
      {/* =====================================================
          TOP BAR
          ===================================================== */}

      <header className="leaderboard-topbar">
        <div>
          <div className="hud-label">
            HACKSTRATUM / RANKING NETWORK
          </div>

          <div className="leaderboard-status">
            GLOBAL OPERATIVE RANKINGS // ONLINE
          </div>
        </div>

        <Link to="/dashboard" className="leaderboard-back">
          ← COMMAND CENTER
        </Link>
      </header>

      <main className="leaderboard-container">
        {/* ===================================================
            HERO
            =================================================== */}

        <section className="leaderboard-hero">
          <div className="leaderboard-hero-content">
            <div className="hud-label">
              CYBER OPERATIVE PERFORMANCE SYSTEM
            </div>

            <h1>
              GLOBAL
              <span>LEADERBOARD</span>
            </h1>

            <p>
              Compete with other operatives, complete missions,
              earn experience and climb the HackStratum ranking
              system.
            </p>
          </div>

          <div className="leaderboard-core">
            <div className="leaderboard-core-ring">
              <span>♛</span>
            </div>

            <small>
              RANKING
              <br />
              CORE
            </small>
          </div>
        </section>

        {/* ===================================================
            STATS
            =================================================== */}

        <section className="leaderboard-stats">
          <div className="leaderboard-stat">
            <span>♛</span>

            <div>
              <small>OPERATIVES</small>
              <strong>{users.length}</strong>
            </div>
          </div>

          <div className="leaderboard-stat">
            <span>⚡</span>

            <div>
              <small>TOTAL XP</small>
              <strong>{totalXP.toLocaleString()}</strong>
            </div>
          </div>

          <div className="leaderboard-stat">
            <span>◈</span>

            <div>
              <small>TOP RANK</small>
              <strong>{users.length > 0 ? "01" : "--"}</strong>
            </div>
          </div>

          <div className="leaderboard-stat">
            <span>●</span>

            <div>
              <small>NETWORK</small>
              <strong className="leaderboard-online">
                ONLINE
              </strong>
            </div>
          </div>
        </section>

        {/* ===================================================
            RANKING PANEL
            =================================================== */}

        <section className="leaderboard-panel">
          <div className="leaderboard-panel-header">
            <div>
              <div className="hud-label">
                OPERATIVE DATABASE
              </div>

              <h2>TOP OPERATIVES</h2>
            </div>

            <div className="leaderboard-live">
              <span />
              LIVE RANKINGS
            </div>
          </div>

          {/* =================================================
              EMPTY STATE
              ================================================= */}

          {users.length === 0 ? (
            <div className="leaderboard-empty">
              <div>∅</div>

              <div className="hud-label">
                DATABASE RESPONSE
              </div>

              <h2>NO OPERATIVES FOUND</h2>

              <p>
                Complete missions and training to appear on the
                HackStratum leaderboard.
              </p>
            </div>
          ) : (
            /* ===============================================
               LEADERBOARD LIST
               =============================================== */

            <div className="leaderboard-list">
              {users.map((user, index) => {
                const username =
                  user.username || "Unknown Operative";

                const avatar = username
                  .charAt(0)
                  .toUpperCase();

                return (
                  <article
                    key={user._id || `${username}-${index}`}
                    className={`leaderboard-row ${getRankClass(
                      index
                    )}`}
                    style={{
                      animationDelay: `${index * 90}ms`,
                    }}
                  >
                    {/* RANK */}

                    <div className="leaderboard-rank">
                      <span className="leaderboard-rank-icon">
                        {getRankIcon(index)}
                      </span>

                      <small>RANK</small>
                    </div>

                    {/* USER */}

                    <div className="leaderboard-user">
                      <div className="leaderboard-avatar">
                        {avatar}
                      </div>

                      <div>
                        <strong>{username}</strong>

                        <span>CYBER OPERATIVE</span>
                      </div>
                    </div>

                    {/* LEVEL */}

                    <div className="leaderboard-level">
                      <small>LEVEL</small>

                      <strong>
                        {Number(user.level || 1)}
                      </strong>
                    </div>

                    {/* XP */}

                    <div className="leaderboard-xp">
                      <small>EXPERIENCE</small>

                      <strong>
                        +{Number(user.xp || 0).toLocaleString()} XP
                      </strong>
                    </div>

                    {/* STATUS */}

                    <div className="leaderboard-player-status">
                      <span className="status-dot" />
                      ACTIVE
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="leaderboard-footer">
        <span>HACKSTRATUM SECURITY NETWORK</span>

        <span>RANKING CHANNEL: SECURE</span>

        <span>STATUS: OPERATIONAL</span>
      </footer>
    </div>
  );
};

export default Leaderboard;