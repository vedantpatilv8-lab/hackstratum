import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const difficultyClass = (difficulty) => {
  const value = String(difficulty || "beginner").toLowerCase();

  switch (value) {
    case "beginner":
      return "easy";

    case "intermediate":
      return "medium";

    case "advanced":
      return "hard";

    case "expert":
      return "expert";

    default:
      return "easy";
  }
};

const categoryIcon = (category) => {
  const value = String(category || "").toLowerCase();

  if (value.includes("network")) return "⌁";
  if (value.includes("web")) return "◈";
  if (value.includes("linux")) return "▣";
  if (value.includes("crypto")) return "◇";
  if (value.includes("security")) return "⬢";

  return "◉";
};

export default function StudyZone() {
  const [materials, setMaterials] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/study-materials");

      const data = response.data;

      const items = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
          ? data
          : [];

      setMaterials(items);
    } catch (err) {
      console.error("Study Zone error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to establish the Study Zone connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const response = await api.get("/study-materials");

        if (cancelled) {
          return;
        }

        const data = response.data;

        const items = Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data)
            ? data
            : [];

        setMaterials(items);
        setError("");
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error("Study Zone error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to establish the Study Zone connection."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const values = materials
      .map((material) => material.category)
      .filter(Boolean);

    return ["all", ...new Set(values)];
  }, [materials]);

  const filteredMaterials = useMemo(() => {
    if (filter === "all") {
      return materials;
    }

    return materials.filter(
      (material) => material.category === filter
    );
  }, [materials, filter]);

  const totalSections = useMemo(() => {
    return materials.reduce(
      (total, material) =>
        total +
        (Array.isArray(material.sections)
          ? material.sections.length
          : 0),
      0
    );
  }, [materials]);

  const totalMinutes = useMemo(() => {
    return materials.reduce(
      (total, material) =>
        total + Number(material.estimatedMinutes || 0),
      0
    );
  }, [materials]);

  if (loading) {
    return (
      <div className="training-page study-zone-page">
        <section className="training-loading study-zone-loading">
          <div className="study-zone-loading-core">
            <div className="study-zone-loading-ring ring-a" />
            <div className="study-zone-loading-ring ring-b" />
            <div className="study-zone-loading-ring ring-c" />

            <div className="study-zone-loading-center">
              CV
            </div>
          </div>

          <div className="hud-label">
            HACKSTRATUM / KNOWLEDGE CORE
          </div>

          <h1>INITIALIZING STUDY ZONE</h1>

          <p>
            Establishing secure educational channel...
          </p>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="training-page study-zone-page">
        <section className="training-error study-zone-error">
          <div className="study-zone-error-icon">
            !
          </div>

          <div className="hud-label">
            KNOWLEDGE CORE / CONNECTION FAILURE
          </div>

          <h1>STUDY ZONE OFFLINE</h1>

          <p>{error}</p>

          <button
            type="button"
            className="training-back-button"
            onClick={fetchMaterials}
          >
            RETRY CONNECTION
          </button>

          <Link
            to="/dashboard"
            className="study-zone-dashboard-link"
          >
            ← COMMAND CENTER
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="training-page study-zone-page">
      {/* Background atmosphere */}
      <div className="study-zone-field" />
      <div className="study-zone-scanline" />

      <main className="study-zone-container">
        {/* =====================================================
            TOP BAR
        ===================================================== */}
        <header className="training-topbar study-zone-topbar">
          <div>
            <div className="hud-label">
              HACKSTRATUM / KNOWLEDGE NETWORK
            </div>

            <div className="training-status">
              SECURE LEARNING CHANNEL // ONLINE
            </div>
          </div>

          <div className="study-zone-header-actions">
            <div className="study-zone-online-state">
              <span />
              KNOWLEDGE CORE ONLINE
            </div>

            <Link
              to="/dashboard"
              className="study-zone-dashboard-link"
              aria-label="Return to Command Center"
            >
              <span className="study-zone-dashboard-arrow">←</span>
              <span>COMMAND CENTER</span>
            </Link>
          </div>
        </header>

        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="study-zone-hero-new">
          <div className="study-zone-hero-copy">
            <div className="hud-label">
              INTELLIGENCE ACADEMY / STUDY OPERATIONS
            </div>

            <h1>
              STUDY
              <span> ZONE</span>
            </h1>

            <p>
              Master cybersecurity through structured
              knowledge modules, deep technical lessons,
              practical examples, commands and security
              concepts built for HackStratum operatives.
            </p>

            <div className="study-zone-hero-stats">
              <div>
                <span>MATERIALS</span>
                <strong>{materials.length}</strong>
              </div>

              <div>
                <span>SECTIONS</span>
                <strong>{totalSections}</strong>
              </div>

              <div>
                <span>LEARNING TIME</span>
                <strong>{totalMinutes}m</strong>
              </div>
            </div>
          </div>

          {/* Knowledge Core */}
          <div className="study-zone-knowledge-core">
            <div className="study-zone-core-orbit orbit-a" />
            <div className="study-zone-core-orbit orbit-b" />
            <div className="study-zone-core-orbit orbit-c" />

            <div className="study-zone-core-points point-a" />
            <div className="study-zone-core-points point-b" />
            <div className="study-zone-core-points point-c" />

            <div className="study-zone-core-center">
              <strong>CV</strong>
              <span>KNOWLEDGE</span>
            </div>
          </div>
        </section>

        {/* =====================================================
            FILTER BAR
        ===================================================== */}
        <section className="study-zone-controls">
          <div>
            <div className="hud-label">
              CURRICULUM DATABASE
            </div>

            <h2>LEARNING MATERIAL</h2>
          </div>

          <div className="study-zone-filters">
            {categories.map((item) => {
              const active = filter === item;

              return (
                <button
                  key={item}
                  type="button"
                  className={
                    active
                      ? "study-zone-filter active"
                      : "study-zone-filter"
                  }
                  onClick={() => setFilter(item)}
                >
                  {item === "all"
                    ? "ALL"
                    : String(item)
                        .replace(/-/g, " ")
                        .toUpperCase()}
                </button>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            DATABASE STATUS
        ===================================================== */}
        <section className="study-zone-database-bar">
          <div>
            <span className="study-zone-status-light" />
            DATABASE OPERATIONAL
          </div>

          <div>
            {filteredMaterials.length} MATERIAL
            {filteredMaterials.length === 1 ? "" : "S"}
          </div>
        </section>

        {/* =====================================================
            MATERIAL GRID
        ===================================================== */}
        {filteredMaterials.length === 0 ? (
          <section className="study-zone-empty">
            <div className="study-zone-empty-symbol">
              ∅
            </div>

            <div className="hud-label">
              CURRICULUM DATABASE
            </div>

            <h2>NO MATERIAL DEPLOYED</h2>

            <p>
              There is currently no published Study Zone
              material in this category.
            </p>

            <button
              type="button"
              className="study-zone-filter active"
              onClick={() => setFilter("all")}
            >
              VIEW ALL MATERIAL
            </button>
          </section>
        ) : (
          <section className="study-zone-grid">
            {filteredMaterials.map(
              (material, index) => {
                const difficulty =
                  difficultyClass(
                    material.difficulty
                  );

                const sections = Array.isArray(
                  material.sections
                )
                  ? material.sections.length
                  : 0;

                return (
                  <article
                    key={
                      material._id ||
                      material.slug ||
                      index
                    }
                    className="study-zone-material-card"
                    style={{
                      "--study-delay": `${
                        index * 80
                      }ms`,
                    }}
                  >
                    <div className="study-zone-card-topline" />

                    <div className="study-zone-material-header">
                      <div className="study-zone-material-number">
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </div>

                      <div
                        className={`study-zone-level badge-${difficulty}`}
                      >
                        {String(
                          material.difficulty ||
                            "beginner"
                        ).toUpperCase()}
                      </div>
                    </div>

                    <div className="study-zone-material-icon">
                      {categoryIcon(
                        material.category
                      )}
                    </div>

                    <div className="study-zone-material-category">
                      {String(
                        material.category ||
                          "cybersecurity"
                      )
                        .replace(/-/g, " ")
                        .toUpperCase()}
                    </div>

                    <h3>{material.title}</h3>

                    <p className="study-zone-material-description">
                      {material.description ||
                        material.overview ||
                        "Cybersecurity learning material."}
                    </p>

                    <div className="study-zone-material-stats">
                      <div>
                        <span>SECTIONS</span>
                        <strong>{sections}</strong>
                      </div>

                      <div>
                        <span>TIME</span>
                        <strong>
                          {material.estimatedMinutes ||
                            20}
                          m
                        </strong>
                      </div>
                    </div>

                    <div className="study-zone-material-footer">
                      <div>
                        <span>STATUS</span>

                        <strong>
                          READY
                        </strong>
                      </div>

                      <Link
                        to={`/study-zone/${material.slug}`}
                        className="study-zone-enter"
                      >
                        OPEN MATERIAL
                        <span>→</span>
                      </Link>
                    </div>
                  </article>
                );
              }
            )}
          </section>
        )}

        {/* =====================================================
            FOOTER
        ===================================================== */}
        <footer className="study-zone-footer-new">
          <span>
            HACKSTRATUM SECURITY NETWORK
          </span>

          <span>
            KNOWLEDGE CHANNEL: SECURE
          </span>

          <span>
            STATUS: OPERATIONAL
          </span>
        </footer>
      </main>
    </div>
  );
}