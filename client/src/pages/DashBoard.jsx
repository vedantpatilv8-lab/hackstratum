import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/useAuth";

const difficultyData = [
  { key: "easy", label: "EASY", color: "green" },
  { key: "medium", label: "MEDIUM", color: "gold" },
  { key: "hard", label: "HARD", color: "red" },
  { key: "insane", label: "INSANE", color: "purple" },
];

const shellStyle = {
  minHeight: "100vh",
  display: "flex",
  background: "#03070c",
  color: "#d8faff",
};

const sidebarStyle = {
  width: 250,
  flex: "0 0 250px",
  minHeight: "100vh",
  position: "sticky",
  top: 0,
  alignSelf: "flex-start",
  padding: 18,
  boxSizing: "border-box",
  borderRight: "1px solid rgba(0,234,255,.18)",
  background:
    "linear-gradient(180deg, rgba(4,12,20,.98), rgba(2,7,12,.98))",
  zIndex: 5,
};

const navButtonStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  width: "100%",
  padding: "11px 12px",
  marginBottom: 6,
  border: "1px solid transparent",
  background: "transparent",
  color: "#8ca9b7",
  textDecoration: "none",
  boxSizing: "border-box",
  fontSize: 12,
  letterSpacing: ".08em",
  textTransform: "uppercase",
};

export default function DashBoard() {
  const { user, logout } = useAuth();
  const [labs, setLabs] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const results = await Promise.allSettled([
        api.get("/labs"),
        api.get("/challenges"),
        api.get("/quizzes"),
        api.get("/modules"),
      ]);

      if (cancelled) return;

      const labData = results[0]?.status === "fulfilled" ? results[0].value.data : null;
      const challengeData =
        results[1]?.status === "fulfilled" ? results[1].value.data : null;
      const quizData =
        results[2]?.status === "fulfilled" ? results[2].value.data : null;
      const moduleData =
        results[3]?.status === "fulfilled" ? results[3].value.data : null;

      setLabs(
        Array.isArray(labData?.labs)
          ? labData.labs
          : Array.isArray(labData)
            ? labData
            : []
      );
      setChallenges(
        Array.isArray(challengeData?.challenges)
          ? challengeData.challenges
          : Array.isArray(challengeData)
            ? challengeData
            : []
      );
      setQuizzes(
        Array.isArray(quizData?.quizzes)
          ? quizData.quizzes
          : Array.isArray(quizData)
            ? quizData
            : []
      );
      setModules(
        Array.isArray(moduleData?.modules)
          ? moduleData.modules
          : Array.isArray(moduleData)
            ? moduleData
            : []
      );
      setLoading(false);
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(
    () => ({
      labs: labs.length,
      challenges: challenges.length,
      quizzes: quizzes.length,
      modules: modules.length,
      xp: Number(user?.xp ?? user?.points ?? 0),
      level: Number(user?.level ?? 1),
    }),
    [labs, challenges, quizzes, modules, user]
  );

  const counts = useMemo(
    () =>
      difficultyData.map((item) => ({
        ...item,
        value: labs.filter(
          (lab) =>
            String(lab.difficulty || "").toLowerCase() === item.key
        ).length,
      })),
    [labs]
  );

  const rank =
    stats.level >= 50
      ? "GOD"
      : stats.level >= 30
        ? "DIAMOND"
        : stats.level >= 20
          ? "PLATINUM"
          : stats.level >= 10
            ? "GOLD"
            : "SILVER";

  if (loading) {
    return (
      <div className="cv-dashboard cv-dashboard-loading">
        <div className="cv-dashboard-core">CV</div>
        <h2>COMMAND CENTER ONLINE</h2>
        <span>SYNCING HACKSTRATUM NETWORK...</span>
      </div>
    );
  }

  return (
    <div style={shellStyle}>
      <aside style={sidebarStyle}>
        <Link
          to="/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#00eaff",
            textDecoration: "none",
            marginBottom: 22,
          }}
        >
          <span
            style={{
              width: 42,
              height: 42,
              display: "grid",
              placeItems: "center",
              border: "1px solid #00eaff",
              boxShadow: "0 0 22px rgba(0,234,255,.25)",
              fontWeight: 900,
            }}
          >
            CV
          </span>
          <span>
            <b style={{ display: "block", letterSpacing: ".12em" }}>HACKSTRATUM</b>
            <small style={{ color: "#5e7785", letterSpacing: ".12em" }}>
              SECURITY NETWORK
            </small>
          </span>
        </Link>

        <div
          style={{
            padding: 12,
            marginBottom: 20,
            border: "1px solid rgba(0,234,255,.12)",
            background: "rgba(0,234,255,.035)",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              border: "1px solid #00eaff",
              color: "#00eaff",
              marginBottom: 9,
              fontWeight: 900,
            }}
          >
            {String(user?.username || user?.name || "O").charAt(0).toUpperCase()}
          </div>
          <b style={{ display: "block" }}>
            {user?.username || user?.name || "OPERATIVE"}
          </b>
          <small style={{ color: "#4ade80", letterSpacing: ".1em" }}>
            ● ONLINE
          </small>
        </div>

        <small
          style={{
            color: "#4f6a79",
            letterSpacing: ".16em",
            display: "block",
            margin: "0 0 8px 8px",
          }}
        >
          COMMAND
        </small>

        <Link to="/dashboard" style={{ ...navButtonStyle, color: "#00eaff", borderColor: "rgba(0,234,255,.18)", background: "rgba(0,234,255,.05)" }}>
          ◈ COMMAND CENTER
        </Link>
        <Link to="/labs" style={navButtonStyle}>◉ DIGITAL LABS</Link>
        <Link to="/challenges" style={navButtonStyle}>⚔ CHALLENGES</Link>
        <Link to="/quizzes" style={navButtonStyle}>? QUIZZES</Link>
        <Link to="/modules" style={navButtonStyle}>▣ TRAINING MODULES</Link>
        
        
        <Link
  to="/study-zone"
  className="your-existing-nav-class"
>
  <span className="your-existing-icon-class">
    ◇
  </span>

  <span>
    STUDY ZONE
  </span>
</Link>



        <small
          style={{
            color: "#4f6a79",
            letterSpacing: ".16em",
            display: "block",
            margin: "20px 0 8px 8px",
          }}
        >
          OPERATIVE
        </small>

        <Link to="/notes" style={navButtonStyle}>✎ NOTES</Link>
        <Link to="/leaderboard" style={navButtonStyle}>★ LEADERBOARD</Link>
        <Link to="/upgrade" style={navButtonStyle}>◇ HACKSTRATUM PRO</Link>

        {user?.role === "admin" && (
          <>
            <small
              style={{
                color: "#4f6a79",
                letterSpacing: ".16em",
                display: "block",
                margin: "20px 0 8px 8px",
              }}
            >
              ADMIN
            </small>
            <Link to="/admin" style={navButtonStyle}>⚙ ADMIN CONTROL</Link>
          </>
        )}

        <button
          type="button"
          onClick={logout}
          style={{
            ...navButtonStyle,
            marginTop: 20,
            cursor: "pointer",
            color: "#ff607d",
            borderColor: "rgba(255,96,125,.15)",
          }}
        >
          ⏻ TERMINATE SESSION
        </button>
      </aside>

      <div style={{ minWidth: 0, flex: 1 }}>
        <div className="cv-dashboard">
          <div className="cv-dashboard-grid" />
          <div className="cv-dashboard-scan" />

          <main className="cv-dashboard-shell">
            <header className="cv-dashboard-nav">
              <div>
                <div className="cv-dashboard-kicker">HACKSTRATUM // COMMAND CENTER</div>
                <h1>OPERATIVE CONTROL</h1>
              </div>
              <div className="cv-dashboard-rank">
                <span>{rank}</span>
                <b>LEVEL {stats.level}</b>
              </div>
            </header>

            <section className="cv-command-hero">
              <div className="cv-command-copy">
                <div className="cv-dashboard-kicker">SYSTEM STATUS // NOMINAL</div>
                <h2>
                  {user?.name || user?.username || "OPERATIVE"}
                  <br />
                  <span>READY FOR DEPLOYMENT</span>
                </h2>
                <p>
                  Train, investigate and complete simulated cybersecurity
                  missions inside the HackStratum digital range.
                </p>

                <div className="cv-dashboard-actions">
                  <Link to="/labs" className="cv-dashboard-btn primary">
                    ENTER DIGITAL LABS
                  </Link>
                  <Link to="/challenges" className="cv-dashboard-btn">
                    MISSION DATABASE
                  </Link>
                  <Link to="/quizzes" className="cv-dashboard-btn">
                    KNOWLEDGE CORE
                  </Link>
                  <Link to="/modules" className="cv-dashboard-btn">
                    TRAINING PATH
                  </Link>
                </div>
              </div>

              <div className="cv-command-core">
                <div className="cv-command-orbit orbit-a" />
                <div className="cv-command-orbit orbit-b" />
                <div className="cv-command-orbit orbit-c" />
                <div className="cv-command-core-inner">
                  <strong>{stats.xp}</strong>
                  <small>XP</small>
                </div>
              </div>
            </section>

            <section className="cv-dashboard-stats">
              <div><span>LABS</span><b>{stats.labs}</b><small>SIMULATIONS</small></div>
              <div><span>CHALLENGES</span><b>{stats.challenges}</b><small>MISSIONS</small></div>
              <div><span>QUIZZES</span><b>{stats.quizzes}</b><small>KNOWLEDGE</small></div>
              <div><span>MODULES</span><b>{stats.modules}</b><small>TRAINING</small></div>
            </section>

            <section className="cv-dashboard-grid-two">
              <article className="cv-dashboard-panel">
                <div className="cv-dashboard-panel-head">
                  <div>
                    <span>01 // THREAT MATRIX</span>
                    <h2>LAB DIFFICULTY</h2>
                  </div>
                  <b>{labs.length} TARGETS</b>
                </div>

                <div className="cv-difficulty-list">
                  {counts.map((item) => (
                    <div className={`cv-difficulty-row ${item.color}`} key={item.key}>
                      <span>{item.label}</span>
                      <div>
                        <i
                          style={{
                            width: `${labs.length ? Math.max(4, (item.value / labs.length) * 100) : 4}%`,
                          }}
                        />
                      </div>
                      <b>{item.value}</b>
                    </div>
                  ))}
                </div>
              </article>

              <article className="cv-dashboard-panel cv-diamond-panel">
                <div className="cv-dashboard-panel-head">
                  <div>
                    <span>02 // OPERATIVE CORE</span>
                    <h2>RANK SYNCHRONIZATION</h2>
                  </div>
                </div>

                <div className="cv-diamond">
                  <div className="cv-diamond-ring" />
                  <strong>{rank}</strong>
                  <small>LEVEL {stats.level}</small>
                </div>

                <div className="cv-xp-bar">
                  <span style={{ width: `${Math.min(100, stats.xp % 100)}%` }} />
                </div>
                <p>{100 - (stats.xp % 100)} XP until next rank threshold</p>
              </article>
            </section>

            <section className="cv-dashboard-panel cv-featured">
              <div className="cv-dashboard-panel-head">
                <div>
                  <span>03 // ACTIVE RANGE</span>
                  <h2>RECENT DIGITAL LABS</h2>
                </div>
                <Link to="/labs">VIEW ALL →</Link>
              </div>

              <div className="cv-lab-preview-grid">
                {labs.slice(0, 6).map((lab) => (
                  <Link
                    to={`/labs/${lab._id}`}
                    className={`cv-lab-preview difficulty-${String(lab.difficulty || "easy").toLowerCase()}`}
                    key={lab._id}
                  >
                    <span className="cv-preview-icon">{lab.icon || "🧪"}</span>
                    <div>
                      <b>{lab.title}</b>
                      <small>{String(lab.category || "GENERAL").toUpperCase()}</small>
                    </div>
                    <strong>+{lab.points || 0}</strong>
                  </Link>
                ))}

                {!labs.length && (
                  <p className="cv-empty">No published labs detected.</p>
                )}
              </div>
            </section>

            <section
              className="cv-dashboard-panel"
              style={{ marginTop: 16 }}
            >
              <div className="cv-dashboard-panel-head">
                <div>
                  <span>04 // QUICK ACCESS</span>
                  <h2>OPERATIVE SYSTEMS</h2>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                  gap: 12,
                }}
              >
                {[
                  ["/modules", "TRAINING", "Continue your learning path."],
                  ["/challenges", "MISSIONS", "Attack-path challenges and flags."],
                  ["/quizzes", "KNOWLEDGE", "Security knowledge checks."],
                  ["/notes", "INTELLIGENCE", "Bug bounty notes and evidence."],
                  ["/leaderboard", "RANKINGS", "Compare operative XP."],
                  ["/upgrade", "PROTOCOL", "Unlock HackStratum Pro."],
                ].map(([href, title, description]) => (
                  <Link
                    key={href}
                    to={href}
                    style={{
                      padding: 16,
                      textDecoration: "none",
                      color: "inherit",
                      border: "1px solid rgba(0,234,255,.13)",
                      background: "rgba(0,234,255,.025)",
                    }}
                  >
                    <b style={{ color: "#00eaff", letterSpacing: ".1em" }}>{title}</b>
                    <p style={{ color: "#78909c", fontSize: 12, lineHeight: 1.5 }}>
                      {description}
                    </p>
                    <span style={{ color: "#00eaff", fontSize: 11 }}>OPEN →</span>
                  </Link>
                ))}
              </div>
            </section>

            <footer className="cv-dashboard-footer">
              <span>HACKSTRATUM COMMAND NETWORK</span>
              <span>SECURE TRAINING MODE</span>
              <span>STATUS // ONLINE</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
