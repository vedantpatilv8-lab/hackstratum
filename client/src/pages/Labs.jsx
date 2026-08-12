import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const difficultyClass = (value) => {
  const key = String(value || "easy").toLowerCase();
  if (key === "beginner") return "easy";
  if (key === "intermediate") return "medium";
  if (key === "advanced") return "hard";
  return ["easy", "medium", "hard", "insane"].includes(key) ? key : "easy";
};

const iconFor = (category) => {
  const value = String(category || "").toLowerCase();
  if (value.includes("linux")) return "🐧";
  if (value.includes("network")) return "🌐";
  if (value.includes("web")) return "◉";
  if (value.includes("crypto")) return "🔐";
  if (value.includes("security")) return "🛡";
  return "⌁";
};

const pageStyle = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at 15% 10%, rgba(0,234,255,.10), transparent 30%), radial-gradient(circle at 85% 30%, rgba(145,70,255,.08), transparent 32%), #03070c",
  color: "#d9faff",
  padding: "34px 3.5vw 80px",
  boxSizing: "border-box",
};

const cardStyle = {
  position: "relative",
  overflow: "hidden",
  border: "1px solid rgba(0,234,255,.16)",
  background:
    "linear-gradient(145deg, rgba(10,25,35,.9), rgba(3,9,15,.96))",
  boxShadow: "0 0 30px rgba(0,234,255,.035)",
};

const labInputStyle = {
  width: "100%",
  height: 50,
  boxSizing: "border-box",
  padding: "0 18px",
  border: "1px solid rgba(0,234,255,.28)",
  borderRadius: 0,
  outline: "none",
  background:
    "linear-gradient(135deg, rgba(7,22,33,.98), rgba(2,9,17,.98))",
  color: "#eaffff",
  fontFamily: '"JetBrains Mono", "Courier New", monospace',
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: ".025em",
  boxShadow:
    "inset 0 0 22px rgba(0,234,255,.035), 0 0 14px rgba(0,234,255,.035)",
  transition: "all .25s ease",
};

const labSelectStyle = {
  width: "100%",
  height: 50,
  boxSizing: "border-box",
  padding: "0 42px 0 16px",
  border: "1px solid rgba(0,234,255,.28)",
  borderRadius: 0,
  outline: "none",
  appearance: "none",
  WebkitAppearance: "none",
  backgroundColor: "#06121d",
  backgroundImage:
    "linear-gradient(45deg, transparent 50%, #00eaff 50%), linear-gradient(135deg, #00eaff 50%, transparent 50%)",
  backgroundPosition: "calc(100% - 19px) 21px, calc(100% - 14px) 21px",
  backgroundSize: "6px 6px, 6px 6px",
  backgroundRepeat: "no-repeat",
  color: "#dffcff",
  fontFamily: '"JetBrains Mono", "Courier New", monospace',
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: ".06em",
  cursor: "pointer",
  boxShadow:
    "inset 0 0 22px rgba(0,234,255,.035), 0 0 14px rgba(0,234,255,.035)",
  transition: "all .25s ease",
};

const labToolbarStyle = {
  position: "relative",
  padding: 22,
  marginBottom: 28,
  border: "1px solid rgba(0,234,255,.25)",
  background:
    "linear-gradient(135deg, rgba(6,25,37,.96), rgba(2,9,17,.98))",
  boxShadow:
    "0 0 35px rgba(0,234,255,.06), inset 0 0 35px rgba(0,234,255,.025)",
  overflow: "hidden",
};

const labToolbarGridStyle = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 260px 260px",
  gap: 12,
  alignItems: "center",
};

export default function Labs() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [category, setCategory] = useState("all");

  const loadLabs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/labs");
      const data = response.data;

      setLabs(
        Array.isArray(data?.labs)
          ? data.labs
          : Array.isArray(data)
            ? data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to establish laboratory database."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/labs");
        const data = response.data;

        if (!mounted) return;

        setLabs(
          Array.isArray(data?.labs)
            ? data.labs
            : Array.isArray(data)
              ? data
              : []
        );
      } catch (err) {
        if (mounted) {
          setError(
            err.response?.data?.message ||
              "Unable to establish laboratory database."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    run();

    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    return [
      "all",
      ...new Set(
        labs
          .map((lab) => lab.category)
          .filter(Boolean)
          .map((item) => String(item))
      ),
    ];
  }, [labs]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return labs.filter((lab) => {
      const title = String(lab.title || "").toLowerCase();
      const description = String(lab.description || "").toLowerCase();
      const labCategory = String(lab.category || "").toLowerCase();
      const labDifficulty = difficultyClass(lab.difficulty);

      const matchesSearch =
        !query ||
        title.includes(query) ||
        description.includes(query) ||
        labCategory.includes(query);

      const matchesDifficulty =
        difficulty === "all" || labDifficulty === difficulty;

      const matchesCategory =
        category === "all" || String(lab.category || "") === category;

      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [labs, search, difficulty, category]);

  const totalXp = labs.reduce(
    (sum, lab) => sum + Number(lab.points || 0),
    0
  );

  const categoryCount = new Set(
    labs.map((lab) => String(lab.category || "").toLowerCase()).filter(Boolean)
  ).size;

  if (loading) {
    return (
      <div style={pageStyle}>
        <div
          style={{
            ...cardStyle,
            minHeight: "70vh",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
          }}
        >
          <div>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                margin: "0 auto 22px",
                border: "1px solid #00eaff",
                boxShadow:
                  "0 0 20px rgba(0,234,255,.35), inset 0 0 25px rgba(0,234,255,.15)",
                display: "grid",
                placeItems: "center",
                color: "#00eaff",
                fontWeight: 900,
                fontSize: 24,
              }}
            >
              CV
            </div>
            <b style={{ color: "#00eaff", letterSpacing: ".18em" }}>
              INITIALIZING LAB MATRIX
            </b>
            <p style={{ color: "#6f8996" }}>
              Establishing secure training database...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={pageStyle}>
        <div
          style={{
            ...cardStyle,
            maxWidth: 850,
            margin: "8vh auto",
            padding: 40,
            textAlign: "center",
          }}
        >
          <div style={{ color: "#ff5c76", letterSpacing: ".16em" }}>
            SYSTEM ERROR
          </div>
          <h1 style={{ color: "#ff5c76" }}>LAB DATABASE OFFLINE</h1>
          <p style={{ color: "#8da6b2" }}>{error}</p>
          <button
            type="button"
            onClick={loadLabs}
            style={{
              padding: "12px 20px",
              border: "1px solid #00eaff",
              background: "rgba(0,234,255,.07)",
              color: "#00eaff",
              cursor: "pointer",
            }}
          >
            RETRY CONNECTION
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <header
        style={{
          maxWidth: 1500,
          margin: "0 auto 28px",
          display: "flex",
          justifyContent: "space-between",
          gap: 20,
          alignItems: "flex-end",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              color: "#00eaff",
              fontSize: 11,
              letterSpacing: ".18em",
            }}
          >
            HACKSTRATUM / DIGITAL LABORATORY
          </div>
          <h1
            style={{
              margin: "8px 0",
              fontSize: "clamp(34px,5vw,66px)",
              letterSpacing: ".03em",
            }}
          >
            SECURITY LABS
          </h1>
          <p style={{ color: "#8198a5", maxWidth: 720 }}>
            Enter controlled cybersecurity environments, investigate targets
            and complete practical security operations.
          </p>
        </div>

        <Link
          to="/dashboard"
          style={{
            color: "#00eaff",
            textDecoration: "none",
            letterSpacing: ".08em",
            fontSize: 12,
          }}
        >
          ← COMMAND CENTER
        </Link>
      </header>

      <main style={{ maxWidth: 1500, margin: "0 auto" }}>
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: 12,
            marginBottom: 28,
          }}
        >
          {[
            ["AVAILABLE LABS", labs.length],
            ["AVAILABLE XP", totalXp.toLocaleString()],
            ["CATEGORIES", categoryCount],
            ["NETWORK STATUS", "ONLINE"],
          ].map(([label, value]) => (
            <div key={label} style={{ ...cardStyle, padding: 20 }}>
              <small style={{ color: "#55707f", letterSpacing: ".14em" }}>
                {label}
              </small>
              <strong
                style={{
                  display: "block",
                  marginTop: 9,
                  color: "#00eaff",
                  fontSize: 25,
                }}
              >
                {value}
              </strong>
            </div>
          ))}
        </section>

        <section style={labToolbarStyle}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background:
                "linear-gradient(90deg, transparent, #00eaff, #8b5cff, transparent)",
              boxShadow: "0 0 14px rgba(0,234,255,.65)",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              marginBottom: 14,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  color: "#00eaff",
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  textShadow: "0 0 10px rgba(0,234,255,.45)",
                }}
              >
                LAB DATABASE
              </div>

              <div
                style={{
                  marginTop: 5,
                  color: "#607b88",
                  fontSize: 9,
                  letterSpacing: ".13em",
                  textTransform: "uppercase",
                }}
              >
                SECURE LABORATORY DISCOVERY CHANNEL
              </div>
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 10px",
                border: "1px solid rgba(74,222,128,.18)",
                background: "rgba(74,222,128,.045)",
                color: "#4ade80",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: ".12em",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#4ade80",
                  boxShadow: "0 0 10px rgba(74,222,128,.9)",
                }}
              />
              DATABASE ONLINE
            </div>
          </div>

          <div style={labToolbarGridStyle}>
            <div style={{ position: "relative" }}>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-52%)",
                  color: "#00eaff",
                  fontSize: 21,
                  lineHeight: 1,
                  zIndex: 2,
                  textShadow: "0 0 10px rgba(0,234,255,.65)",
                  pointerEvents: "none",
                }}
              >
                ⌕
              </span>

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="SEARCH LABORATORIES..."
                aria-label="Search laboratories"
                style={{
                  ...labInputStyle,
                  paddingLeft: 43,
                }}
              />
            </div>

            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              aria-label="Filter by difficulty"
              style={labSelectStyle}
            >
              <option value="all">ALL DIFFICULTIES</option>
              <option value="easy">EASY</option>
              <option value="medium">MEDIUM</option>
              <option value="hard">HARD</option>
              <option value="insane">INSANE</option>
            </select>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
              style={labSelectStyle}
            >
              {categories.map((item) => (
                <option value={item} key={item}>
                  {item === "all"
                    ? "ALL CATEGORIES"
                    : item.replace(/-/g, " ").toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              marginTop: 12,
              color: "#49636f",
              fontSize: 8,
              letterSpacing: ".14em",
              textTransform: "uppercase",
            }}
          >
            <span>QUERY ENGINE // READY</span>
            <span>{filtered.length} MATCHES</span>
          </div>
        </section>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 15,
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <div>
            <small style={{ color: "#55707f", letterSpacing: ".16em" }}>
              AVAILABLE OPERATIONS
            </small>
            <h2 style={{ margin: "6px 0" }}>{filtered.length} LABS</h2>
          </div>
          <span style={{ color: "#4ade80", fontSize: 11 }}>
            ● LIVE DATABASE
          </span>
        </div>

        {!filtered.length ? (
          <section style={{ ...cardStyle, padding: 50, textAlign: "center" }}>
            <div style={{ fontSize: 42, color: "#00eaff" }}>∅</div>
            <h2>NO LABS FOUND</h2>
            <p style={{ color: "#718894" }}>
              Try changing your search or filters.
            </p>
          </section>
        ) : (
          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 16,
            }}
          >
            {filtered.map((lab, index) => {
              const diff = difficultyClass(lab.difficulty);

              return (
                <Link
                  key={lab._id}
                  to={`/labs/${lab._id}`}
                  style={{
                    ...cardStyle,
                    padding: 22,
                    textDecoration: "none",
                    color: "inherit",
                    minHeight: 285,
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform .25s ease, border-color .25s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 10,
                      color: "#617987",
                      fontSize: 10,
                      letterSpacing: ".13em",
                    }}
                  >
                    <span>
                      LAB / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: "#00eaff" }}>
                      {String(lab.difficulty || "EASY").toUpperCase()}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginTop: 25,
                    }}
                  >
                    <div
                      style={{
                        width: 55,
                        height: 55,
                        display: "grid",
                        placeItems: "center",
                        border: "1px solid rgba(0,234,255,.35)",
                        color: "#00eaff",
                        fontSize: 24,
                      }}
                    >
                      {lab.icon || iconFor(lab.category)}
                    </div>

                    <div>
                      <small style={{ color: "#667f8d", letterSpacing: ".1em" }}>
                        {String(lab.category || "GENERAL").toUpperCase()}
                      </small>
                      <h3 style={{ margin: "5px 0 0", color: "#e9fcff" }}>
                        {lab.title}
                      </h3>
                    </div>
                  </div>

                  <p
                    style={{
                      color: "#8299a5",
                      fontSize: 13,
                      lineHeight: 1.65,
                      marginTop: 20,
                    }}
                  >
                    {lab.description || "Laboratory briefing unavailable."}
                  </p>

                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: 16,
                      borderTop: "1px solid rgba(0,234,255,.1)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        color:
                          diff === "hard" || diff === "insane"
                            ? "#ff607d"
                            : "#00eaff",
                        fontSize: 11,
                        letterSpacing: ".1em",
                      }}
                    >
                      {String(lab.difficulty || "EASY").toUpperCase()}
                    </span>

                    <strong style={{ color: "#ffd84a" }}>
                      +{lab.points || 0} XP →
                    </strong>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}