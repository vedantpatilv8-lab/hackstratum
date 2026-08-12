import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import api from "../services/api";


const ModuleDetail = () => {

  const { id } = useParams();

  const [module, setModule] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  /* =========================================================
     LOAD MODULE
     ========================================================= */

  useEffect(() => {

    const fetchModule = async () => {

      try {

        setLoading(true);

        setError("");

        if (!id) {

          setError(
            "Module identifier is missing."
          );

          return;

        }


        const res = await api.get(
          `/modules/${encodeURIComponent(id)}`
        );


        console.log(
          "MODULE DETAIL API:",
          res.data
        );


        setModule(
          res.data?.module || null
        );

      } catch (err) {

        console.error(
          "Failed to load module:",
          err
        );


        setError(
          err?.response?.data?.message ||
          "Failed to load module."
        );

      } finally {

        setLoading(false);

      }

    };


    fetchModule();

  }, [id]);


  /* =========================================================
     TOPICS
     ========================================================= */

  const topics = useMemo(() => {

    if (
      !module ||
      !Array.isArray(module.topics)
    ) {
      return [];
    }

    return module.topics;

  }, [module]);


  /* =========================================================
     TOTAL LEVELS
     ========================================================= */

  const totalLevels = useMemo(() => {

    return topics.reduce(
      (total, topic) => {

        const levels = Array.isArray(
          topic?.levels
        )
          ? topic.levels
          : [];

        return total + levels.length;

      },
      0
    );

  }, [topics]);


  /* =========================================================
     TOTAL XP
     ========================================================= */

  const totalXP = useMemo(() => {

    return topics.reduce(
      (total, topic) => {

        const levels = Array.isArray(
          topic?.levels
        )
          ? topic.levels
          : [];


        return (
          total +
          levels.reduce(
            (
              levelTotal,
              level
            ) => {

              return (
                levelTotal +
                Number(
                  level?.xp ??
                  level?.points ??
                  0
                )
              );

            },
            0
          )
        );

      },
      0
    );

  }, [topics]);


  /* =========================================================
     LOADING
     ========================================================= */

  if (loading) {

    return (

      <div className="training-page">

        <section className="training-loading">

          <div className="cyber-loader" />

          <div className="hud-label">
            INITIALIZING MODULE
          </div>

          <p>
            Establishing secure connection...
          </p>

        </section>

      </div>

    );

  }


  /* =========================================================
     ERROR
     ========================================================= */

  if (error) {

    return (

      <div className="training-page">

        <section className="training-error">

          <div className="hud-label">
            SYSTEM ERROR
          </div>

          <h2>
            MODULE OFFLINE
          </h2>

          <p>
            {error}
          </p>

          <Link
            to="/modules"
            className="training-back-button"
          >
            ← RETURN TO TRAINING
          </Link>

        </section>

      </div>

    );

  }


  /* =========================================================
     MODULE NOT FOUND
     ========================================================= */

  if (!module) {

    return (

      <div className="training-page">

        <section className="training-empty">

          <div className="empty-icon">
            ∅
          </div>

          <div className="hud-label">
            DATABASE RESPONSE
          </div>

          <h2>
            MODULE NOT FOUND
          </h2>

          <p>
            The requested training module
            does not exist.
          </p>

          <Link
            to="/modules"
            className="training-back-button"
          >
            ← ALL TRAINING PATHS
          </Link>

        </section>

      </div>

    );

  }


  /* =========================================================
     DIFFICULTY
     ========================================================= */

  const difficulty =
    String(
      module?.difficulty ||
      "beginner"
    ).toLowerCase();


  /* =========================================================
     MODULE IDENTIFIER
     ========================================================= */

  const moduleId =
    module?._id ||
    module?.id ||
    id;


  /* =========================================================
     PAGE
     ========================================================= */

  return (

    <div className="training-page">

      {/* =====================================================
          TOP BAR
      ===================================================== */}

      <header className="training-topbar">

        <div>

          <div className="hud-label">
            HACKSTRATUM / TRAINING NETWORK
          </div>

          <div className="training-status">
            MODULE CHANNEL // SECURE
          </div>

        </div>


        <Link
          to="/modules"
          className="training-back-button"
        >
          ← ALL MODULES
        </Link>

      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="training-hero">

        <div className="training-hero-content">

          <div className="hud-label">
            TRAINING PATH
          </div>


          <div
            className="training-module-icon"
            style={{
              fontSize: "42px",
              marginBottom: "14px",
            }}
          >
            {module.icon || "🛡️"}
          </div>


          <div className="training-module-meta">

            <span className="training-category">

              {module.category
                ?.replace(/-/g, " ")
                .toUpperCase() ||
                "CYBERSECURITY"}

            </span>


            <span
              className={`badge badge-${
                difficulty === "beginner"
                  ? "easy"
                  : difficulty
              }`}
            >
              {module.difficulty ||
                "BEGINNER"}
            </span>

          </div>


          <h1>
            {module.title}
          </h1>


          <p>
            {module.description ||
              "Training path description unavailable."}
          </p>

        </div>


        <div className="training-core">

          <div className="training-core-ring">

            <span>
              {String(
                topics.length
              ).padStart(2, "0")}
            </span>

          </div>


          <div className="training-core-label">

            TOPICS
            <br />
            ONLINE

          </div>

        </div>

      </section>


      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="training-overview">

        <div className="training-stat">

          <span className="training-stat-icon">
            ◈
          </span>

          <div>

            <div className="training-stat-label">
              TOPICS
            </div>

            <strong>
              {topics.length}
            </strong>

          </div>

        </div>


        <div className="training-stat">

          <span className="training-stat-icon">
            ▣
          </span>

          <div>

            <div className="training-stat-label">
              LEVELS
            </div>

            <strong>
              {totalLevels}
            </strong>

          </div>

        </div>


        <div className="training-stat">

          <span className="training-stat-icon">
            ⚡
          </span>

          <div>

            <div className="training-stat-label">
              AVAILABLE XP
            </div>

            <strong>
              {totalXP.toLocaleString()}
            </strong>

          </div>

        </div>


        <div className="training-stat">

          <span className="training-stat-icon">
            ⚔
          </span>

          <div>

            <div className="training-stat-label">
              STATUS
            </div>

            <strong className="training-online">
              READY
            </strong>

          </div>

        </div>

      </section>


      {/* =====================================================
          TOPICS HEADER
      ===================================================== */}

      <section className="training-filter-section">

        <div>

          <div className="hud-label">
            TRAINING CURRICULUM
          </div>

          <h2>
            OPERATIONS
          </h2>

        </div>


        <div className="hud-label">
          {topics.length} TOPICS
        </div>

      </section>


      {/* =====================================================
          NO TOPICS
      ===================================================== */}

      {topics.length === 0 && (

        <section className="training-empty">

          <div className="empty-icon">
            ∅
          </div>

          <div className="hud-label">
            CURRICULUM DATABASE
          </div>

          <h2>
            NO TOPICS AVAILABLE
          </h2>

          <p>
            Training content has not been
            deployed for this module yet.
          </p>

        </section>

      )}


      {/* =====================================================
          TOPIC GRID
      ===================================================== */}

      {topics.length > 0 && (

        <section className="training-grid">

          {topics.map(
            (
              topic,
              topicIndex
            ) => {

              /* =================================================
                 LEVELS
                 ================================================= */

              const levels =
                Array.isArray(
                  topic?.levels
                )
                  ? topic.levels
                  : [];


              /* =================================================
                 TOPIC XP
                 ================================================= */

              const topicXP =
                levels.reduce(
                  (
                    sum,
                    level
                  ) => {

                    return (
                      sum +
                      Number(
                        level?.xp ??
                        level?.points ??
                        0
                      )
                    );

                  },
                  0
                );


              /* =================================================
                 ⭐ CRITICAL TOPIC ROUTE ID

                 Your old code only checked:

                 topic._id
                 topic.slug

                 That could result in:

                 /topics/undefined/levels/2

                 We now check several possible
                 identifiers safely.
                 ================================================= */

             const topicRouteId =
  topic.slug ||
  topic._id ||
  topicIndex;

              /* =================================================
                 DISPLAY KEY
                 ================================================= */

              const topicKey =
                topic?._id ??
                topic?.id ??
                topic?.slug ??
                `topic-${topicIndex}`;


              /* =================================================
                 LEVEL ROUTE FUNCTION
                 ================================================= */

              const getLevelRoute = (
                level
              ) => {

                if (
                  !moduleId ||
                  !topicRouteId ||
                  level?.levelNumber ===
                    undefined ||
                  level?.levelNumber ===
                    null
                ) {

                  return null;

                }


                return (
                  `/modules/${encodeURIComponent(
                    String(moduleId)
                  )}` +
                  `/topics/${encodeURIComponent(
                    String(topicRouteId)
                  )}` +
                  `/levels/${encodeURIComponent(
                    String(level.levelNumber)
                  )}`
                );

              };


              return (

                <article
                  key={topicKey}
                  className="training-module-card"
                >

                  {/* =================================================
                      TOPIC NUMBER
                  ================================================= */}

                  <div className="training-card-number">

                    TOPIC{" "}

                    {String(
                      topicIndex + 1
                    ).padStart(2, "0")}

                  </div>


                  {/* =================================================
                      ICON
                  ================================================= */}

                  <div
                    className="training-module-icon"
                    style={{
                      fontSize: "32px",
                    }}
                  >
                    {topic?.icon || "◈"}
                  </div>


                  {/* =================================================
                      TITLE
                  ================================================= */}

                  <h3>
                    {topic?.title ||
                      `Training Topic ${
                        topicIndex + 1
                      }`}
                  </h3>


                  {/* =================================================
                      DESCRIPTION
                  ================================================= */}

                  <p className="training-module-description">

                    {topic?.description ||
                      "Topic briefing unavailable."}

                  </p>


                  {/* =================================================
                      TOPIC INFO
                  ================================================= */}

                  <div className="training-module-progress">

                    <div className="training-progress-header">

                      <span>
                        TRAINING LEVELS
                      </span>

                      <strong>
                        {levels.length}
                      </strong>

                    </div>


                    <div className="training-progress-bar">

                      <div
                        style={{
                          width:
                            levels.length > 0
                              ? "100%"
                              : "0%",
                        }}
                      />

                    </div>


                    <div className="training-progress-note">

                      {topicXP > 0
                        ? `${topicXP.toLocaleString()} XP AVAILABLE`
                        : "PROGRESS WILL BE TRACKED DURING TRAINING"}

                    </div>

                  </div>


                  {/* =================================================
                      LEVELS
                  ================================================= */}

                  <div
                    style={{
                      marginTop: "18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >

                    {levels.length === 0 ? (

                      <div
                        style={{
                          color:
                            "var(--cv-muted)",
                          fontSize: "11px",
                        }}
                      >
                        NO LEVELS DEPLOYED
                      </div>

                    ) : (

                      levels.map(
                        (
                          level,
                          levelIndex
                        ) => {

                          const levelRoute =
                            getLevelRoute(
                              level
                            );


                          /*
                           * If the topic has no
                           * usable identifier,
                           * DO NOT create an
                           * undefined URL.
                           */

                          if (!levelRoute) {

                            return (

                              <div
                                key={
                                  level?._id ||
                                  level?.id ||
                                  `${topicKey}-level-${levelIndex}`
                                }
                                className="cv-level-link-disabled"
                                title="This training topic has no valid route identifier."
                                style={{
                                  display:
                                    "flex",
                                  justifyContent:
                                    "space-between",
                                  alignItems:
                                    "center",
                                  gap: "12px",
                                  padding:
                                    "10px 12px",
                                  border:
                                    "1px solid rgba(255,90,120,0.18)",
                                  borderRadius:
                                    "5px",
                                  color:
                                    "var(--cv-muted)",
                                  background:
                                    "rgba(255,80,100,0.03)",
                                }}
                              >

                                <span>

                                  <strong>
                                    LEVEL{" "}
                                    {
                                      level?.levelNumber ??
                                      levelIndex + 1
                                    }
                                  </strong>

                                  {level?.title && (

                                    <span
                                      style={{
                                        marginLeft:
                                          "8px",
                                        color:
                                          "var(--cv-muted)",
                                      }}
                                    >
                                      {
                                        level.title
                                      }
                                    </span>

                                  )}

                                </span>


                                <span
                                  style={{
                                    color:
                                      "#ff6688",
                                    fontSize:
                                      "10px",
                                    fontFamily:
                                      "Orbitron, monospace",
                                  }}
                                >
                                  UNAVAILABLE
                                </span>

                              </div>

                            );

                          }


                          return (

                            <Link
                              key={
                                level?._id ||
                                level?.id ||
                                `${topicKey}-${level.levelNumber}`
                              }
                              to={levelRoute}
                              className="cv-module-level-link"
                            >

                              <span>

                                <strong>
                                  LEVEL{" "}
                                  {
                                    level.levelNumber
                                  }
                                </strong>


                                {level.title && (

                                  <span className="cv-module-level-title">

                                    {
                                      level.title
                                    }

                                  </span>

                                )}

                              </span>


                              <span className="cv-module-level-enter">

                                ENTER →

                              </span>

                            </Link>

                          );

                        }
                      )

                    )}

                  </div>


                  {/* =================================================
                      FOOTER
                  ================================================= */}

                  <div className="training-module-footer">

                    <div>

                      <span className="training-xp">
                        +{topicXP} XP
                      </span>

                      <span className="training-reward">
                        AVAILABLE
                      </span>

                    </div>


                    <span className="training-enter">

                      {levels.length > 0
                        ? "ACCESS LEVELS"
                        : "LOCKED"}

                    </span>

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

      <footer className="training-footer">

        <span>
          HACKSTRATUM SECURITY NETWORK
        </span>

        <span>
          MODULE: {module.title}
        </span>

        <span>
          STATUS: OPERATIONAL
        </span>

      </footer>

    </div>

  );

};


export default ModuleDetail;