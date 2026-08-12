import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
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

  return "◉";
};

export default function StudyMaterial() {
  const { slug } = useParams();

  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadMaterial = async () => {
      try {
        const response = await api.get(
          `/study-materials/${slug}`
        );

        if (cancelled) {
          return;
        }

        setMaterial(response.data?.data || null);
        setError("");
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Study material load error:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Unable to load this study material."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadMaterial();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const sections = useMemo(() => {
    return [...(material?.sections || [])].sort(
      (a, b) =>
        Number(a.order || 0) -
        Number(b.order || 0)
    );
  }, [material]);

  const totalStudyMinutes = material?.estimatedMinutes || 0;

  if (loading) {
    return (
      <div className="study-material-page">
        <section className="study-material-loading">
          <div className="study-material-loading-core">
            <div className="study-material-loading-ring ring-a" />
            <div className="study-material-loading-ring ring-b" />
            <div className="study-material-loading-ring ring-c" />

            <strong>CV</strong>
          </div>

          <div className="hud-label">
            HACKSTRATUM / KNOWLEDGE CORE
          </div>

          <h1>LOADING MATERIAL</h1>

          <p>
            Decrypting educational knowledge channel...
          </p>
        </section>
      </div>
    );
  }

  if (error || !material) {
    return (
      <div className="study-material-page">
        <section className="study-material-error">
          <div className="study-material-error-icon">
            !
          </div>

          <div className="hud-label">
            KNOWLEDGE DATABASE
          </div>

          <h1>MATERIAL NOT FOUND</h1>

          <p>
            {error ||
              "The requested study material could not be located."}
          </p>

          <Link
            to="/study-zone"
            className="study-material-back-button"
          >
            ← RETURN TO STUDY ZONE
          </Link>
        </section>
      </div>
    );
  }

  const difficulty = difficultyClass(
    material.difficulty
  );

  return (
    <div className="study-material-page">
      <div className="study-material-background-grid" />
      <div className="study-material-background-glow" />
      <div className="study-material-scanline" />

      <main className="study-material-container">
        {/* =====================================================
            TOP BAR
        ===================================================== */}

        <header className="study-material-topbar">
          <Link
            to="/study-zone"
            className="study-material-back"
          >
            ← STUDY ZONE
          </Link>

          <div className="study-material-live">
            <span />
            KNOWLEDGE CORE ONLINE
          </div>
        </header>

        {/* =====================================================
            ARTICLE HERO
        ===================================================== */}

        <section className="study-material-hero">
          <div className="study-material-hero-content">
            <div className="study-material-kicker">
              {String(
                material.category ||
                  "CYBERSECURITY"
              )
                .replace(/-/g, " ")
                .toUpperCase()}
            </div>

            <div className="study-material-title-row">
              <div className="study-material-icon">
                {categoryIcon(material.category)}
              </div>

              <h1>{material.title}</h1>
            </div>

            <p className="study-material-description">
              {material.description ||
                material.overview ||
                "Cybersecurity study material."}
            </p>

            {/* FIXED METADATA LAYOUT */}
            <div className="study-material-meta">
              <div className="study-material-meta-item">
                <span>DIFFICULTY</span>

                <strong
                  className={`study-material-difficulty ${difficulty}`}
                >
                  {String(
                    material.difficulty ||
                      "beginner"
                  ).toUpperCase()}
                </strong>
              </div>

              <div className="study-material-meta-item">
                <span>STUDY TIME</span>

                <strong>
                  {totalStudyMinutes} MIN
                </strong>
              </div>

              <div className="study-material-meta-item">
                <span>SECTIONS</span>

                <strong>
                  {sections.length}
                </strong>
              </div>

              <div className="study-material-meta-item">
                <span>STATUS</span>

                <strong className="ready">
                  READY
                </strong>
              </div>
            </div>
          </div>

          <div className="study-material-hero-core">
            <div className="study-material-orbit orbit-a" />
            <div className="study-material-orbit orbit-b" />
            <div className="study-material-orbit orbit-c" />

            <div className="study-material-core-center">
              <strong>
                {String(
                  sections.length
                ).padStart(2, "0")}
              </strong>

              <span>SECTIONS</span>
            </div>
          </div>
        </section>

        {/* =====================================================
            MAIN ARTICLE LAYOUT
        ===================================================== */}

        <div className="study-material-layout">
          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="study-material-sidebar">
            <div className="study-material-sidebar-head">
              <span>01</span>
              <strong>CONTENT MAP</strong>
            </div>

            <nav className="study-material-toc">
              {sections.map(
                (section, index) => (
                  <a
                    key={
                      section._id ||
                      `${section.title}-${index}`
                    }
                    href={`#study-section-${index}`}
                  >
                    <span>
                      {String(
                        index + 1
                      ).padStart(2, "0")}
                    </span>

                    <strong>
                      {section.title}
                    </strong>
                  </a>
                )
              )}
            </nav>

            <div className="study-material-sidebar-status">
              <span className="study-material-status-dot" />

              <div>
                <strong>KNOWLEDGE CORE</strong>
                <small>ACTIVE</small>
              </div>
            </div>
          </aside>

          {/* =================================================
              ARTICLE
          ================================================= */}

          <article className="study-material-article">
            {/* OVERVIEW */}

            {material.overview && (
              <section className="study-material-section intro-section">
                <div className="study-material-section-label">
                  OVERVIEW
                </div>

                <h2>
                  Mission Briefing
                </h2>

                <p>
                  {material.overview}
                </p>
              </section>
            )}

            {/* OBJECTIVES */}

            {material.objectives?.length > 0 && (
              <section className="study-material-section">
                <div className="study-material-section-label">
                  LEARNING OBJECTIVES
                </div>

                <h2>
                  What You Will Learn
                </h2>

                <div className="study-material-objectives">
                  {material.objectives.map(
                    (
                      objective,
                      index
                    ) => (
                      <div
                        key={index}
                        className="study-material-objective"
                      >
                        <span>
                          {String(
                            index + 1
                          ).padStart(
                            2,
                            "0"
                          )}
                        </span>

                        <p>
                          {objective}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* SECTIONS */}

            {sections.map(
              (
                section,
                index
              ) => (
                <section
                  key={
                    section._id ||
                    index
                  }
                  id={`study-section-${index}`}
                  className="study-material-lesson"
                >
                  <div className="study-material-lesson-header">
                    <div className="study-material-lesson-number">
                      SECTION{" "}
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </div>

                    <div className="study-material-lesson-time">
                      {section.estimatedMinutes ||
                        10}{" "}
                      MIN
                    </div>
                  </div>

                  <h2>
                    {section.title}
                  </h2>

                  <div className="study-material-divider" />

                  <p className="study-material-lesson-content">
                    {section.content}
                  </p>
                </section>
              )
            )}

            {/* KEY POINTS */}

            {material.keyPoints?.length > 0 && (
              <section className="study-material-section">
                <div className="study-material-section-label">
                  KEY KNOWLEDGE
                </div>

                <h2>
                  Key Points
                </h2>

                <div className="study-material-keypoints">
                  {material.keyPoints.map(
                    (
                      point,
                      index
                    ) => (
                      <div
                        key={index}
                        className="study-material-keypoint"
                      >
                        <span>✓</span>

                        <p>
                          {point}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* EXAMPLES */}

            {material.examples?.length > 0 && (
              <section className="study-material-section">
                <div className="study-material-section-label">
                  REAL WORLD EXAMPLES
                </div>

                <h2>
                  Examples
                </h2>

                <div className="study-material-example-stack">
                  {material.examples.map(
                    (
                      example,
                      index
                    ) => (
                      <div
                        key={index}
                        className="study-material-example"
                      >
                        <div className="study-material-example-number">
                          EXAMPLE{" "}
                          {String(
                            index + 1
                          ).padStart(
                            2,
                            "0"
                          )}
                        </div>

                        <p>
                          {example}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* COMMANDS */}

            {material.commands?.length > 0 && (
              <section className="study-material-section">
                <div className="study-material-section-label">
                  FIELD COMMANDS
                </div>

                <h2>
                  Essential Commands
                </h2>

                <div className="study-material-terminal">
                  <div className="study-material-terminal-bar">
                    <span />
                    <span />
                    <span />

                    <strong>
                      HACKSTRATUM / TERMINAL
                    </strong>
                  </div>

                  <div className="study-material-command-list">
                    {material.commands.map(
                      (
                        command,
                        index
                      ) => (
                        <div
                          key={index}
                          className="study-material-command"
                        >
                          <span>
                            $
                          </span>

                          <code>
                            {command}
                          </code>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* COMMON MISTAKES */}

            {material.commonMistakes?.length >
              0 && (
              <section className="study-material-section warning-section">
                <div className="study-material-section-label">
                  SECURITY ALERT
                </div>

                <h2>
                  Common Mistakes
                </h2>

                <div className="study-material-mistakes">
                  {material.commonMistakes.map(
                    (
                      mistake,
                      index
                    ) => (
                      <div
                        key={index}
                        className="study-material-mistake"
                      >
                        <span>!</span>

                        <p>
                          {mistake}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* SUMMARY */}

            {material.summary && (
              <section className="study-material-summary">
                <div className="study-material-section-label">
                  FINAL BRIEFING
                </div>

                <h2>
                  Mission Summary
                </h2>

                <p>
                  {material.summary}
                </p>
              </section>
            )}

            {/* FINISH */}

            <section className="study-material-complete">
              <div className="study-material-complete-icon">
                ✓
              </div>

              <div>
                <span>
                  KNOWLEDGE TRANSFER COMPLETE
                </span>

                <strong>
                  MATERIAL COMPLETE
                </strong>
              </div>

              <Link
                to="/study-zone"
                className="study-material-finish-button"
              >
                RETURN TO STUDY ZONE
                <span>→</span>
              </Link>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}