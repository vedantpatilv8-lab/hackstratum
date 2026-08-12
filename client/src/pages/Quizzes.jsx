import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

/* ============================================================
   HELPERS
============================================================ */

const difficultyClass = (value) => {
  const key = String(value || "beginner").toLowerCase();

  if (key === "beginner" || key === "easy") return "easy";
  if (key === "intermediate" || key === "medium") return "medium";
  if (key === "advanced" || key === "hard") return "hard";

  return "easy";
};

const difficultyLabel = (value) => {
  const key = String(value || "beginner").toLowerCase();

  if (key === "beginner" || key === "easy") return "BEGINNER";
  if (key === "intermediate" || key === "medium") {
    return "INTERMEDIATE";
  }
  if (key === "advanced" || key === "hard") return "ADVANCED";

  return key.toUpperCase();
};

const getQuizArray = (data) => {
  if (Array.isArray(data?.quizzes)) {
    return data.quizzes;
  }

  if (Array.isArray(data?.data?.quizzes)) {
    return data.data.quizzes;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  if (Array.isArray(data)) {
    return data;
  }

  return [];
};

/*
  Different backend versions may call the question collection
  "questions", "items", or "quiz.questions".
*/
const getQuestionsFromQuiz = (quiz) => {
  if (!quiz) return [];

  if (Array.isArray(quiz.questions)) {
    return quiz.questions;
  }

  if (Array.isArray(quiz.items)) {
    return quiz.items;
  }

  if (Array.isArray(quiz.quiz?.questions)) {
    return quiz.quiz.questions;
  }

  /*
    Legacy format:
    one quiz document = one question.
  */
  if (quiz.question) {
    return [
      {
        _id: quiz.questionId || `${quiz._id}-question-1`,
        question: quiz.question,
        options: Array.isArray(quiz.options) ? quiz.options : [],
        explanation: quiz.explanation || "",
      },
    ];
  }

  return [];
};

const normalizeQuestion = (question, index) => {
  if (!question) {
    return {
      _id: `question-${index + 1}`,
      question: "Question unavailable.",
      options: [],
      explanation: "",
    };
  }

  return {
    ...question,
    _id:
      question._id ||
      question.id ||
      question.questionId ||
      `question-${index + 1}`,

    question:
      question.question ||
      question.text ||
      question.prompt ||
      "Question unavailable.",

    options:
      Array.isArray(question.options)
        ? question.options
        : Array.isArray(question.answers)
          ? question.answers
          : [],
  };
};

/* ============================================================
   COMPONENT
============================================================ */

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);

  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);

  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);

  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [quizLoading, setQuizLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  /* ==========================================================
     LOAD QUIZ DATABASE

     IMPORTANT:
     The effect itself does NOT synchronously call setState.
     The API callback performs the state updates.

     This removes:
       react-hooks/set-state-in-effect
  ========================================================== */

  useEffect(() => {
    let cancelled = false;

    api
      .get("/quizzes")
      .then((response) => {
        if (cancelled) return;

        const list = getQuizArray(response.data);

        setQuizzes(list);
        setError("");
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;

        console.error("Failed to load quizzes:", err);

        setError(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to load quiz database."
        );

        setQuizzes([]);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* ==========================================================
     RETRY QUIZ DATABASE

     This is an event handler, therefore state updates here are
     completely valid.
  ========================================================== */

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/quizzes");
      const list = getQuizArray(response.data);

      setQuizzes(list);
    } catch (err) {
      console.error("Failed to reload quizzes:", err);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Failed to load quiz database."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================================
     CATEGORIES
  ========================================================== */

  const categories = useMemo(() => {
    const values = quizzes
      .map((quiz) => quiz?.category)
      .filter(Boolean);

    return ["all", ...new Set(values)];
  }, [quizzes]);

  /* ==========================================================
     FILTERED QUIZZES
  ========================================================== */

  const filtered = useMemo(() => {
    if (filter === "all") {
      return quizzes;
    }

    return quizzes.filter(
      (quiz) => quiz?.category === filter
    );
  }, [quizzes, filter]);

  /* ==========================================================
     STATS
  ========================================================== */

  const totalQuizzes = quizzes.length;

  const visibleQuizzes = filtered.length;

  const advancedCount = quizzes.filter((quiz) => {
    const difficulty = String(
      quiz?.difficulty || ""
    ).toLowerCase();

    return difficulty === "advanced" || difficulty === "hard";
  }).length;

  const categoryCount = Math.max(
    categories.length - 1,
    0
  );

  /* ==========================================================
     CURRENT QUESTION
  ========================================================== */

  const currentQuestion =
    questions[questionIndex] || null;

  const totalQuestions = questions.length;

  const questionNumber = questionIndex + 1;

  const answered = selected !== null;

  /* ==========================================================
     START QUIZ
  ========================================================== */

  const startQuiz = async (quiz) => {
    if (!quiz?._id) {
      setError("This quiz does not have a valid identifier.");
      return;
    }

    try {
      setQuizLoading(true);
      setError("");

      setSelected(null);
      setResult(null);
      setQuestionIndex(0);

      /*
        First use questions already returned by /quizzes.
      */
      let quizQuestions = getQuestionsFromQuiz(quiz);

      /*
        Then try to retrieve the complete quiz document.

        This is what allows a backend that returns:
          GET /quizzes
        with summary cards and:
          GET /quizzes/:id
        with all 20 questions
        to work correctly.
      */
      try {
        const response = await api.get(
          `/quizzes/${quiz._id}`
        );

        const detail =
          response.data?.quiz ||
          response.data?.data ||
          response.data;

        const detailQuestions =
          getQuestionsFromQuiz(detail);

        if (detailQuestions.length > 0) {
          quizQuestions = detailQuestions;
        }

        setCurrentQuiz({
          ...quiz,
          ...(detail || {}),
        });
      } catch (detailError) {
        /*
          The existing backend may not have GET /quizzes/:id.
          Do not break the quiz if the list response already
          contains questions.
        */

        console.warn(
          "Quiz detail endpoint unavailable; using list data.",
          detailError
        );

        setCurrentQuiz(quiz);
      }

      const normalizedQuestions = quizQuestions
        .map((question, index) =>
          normalizeQuestion(question, index)
        )
        .slice(0, 20);

      if (normalizedQuestions.length === 0) {
        setError(
          "This quiz does not contain any questions."
        );
        setCurrentQuiz(null);
        setQuestions([]);
        return;
      }

      setQuestions(normalizedQuestions);
      setCurrentQuiz((previous) =>
        previous || quiz
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Failed to start quiz:", err);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Unable to open this quiz."
      );
    } finally {
      setQuizLoading(false);
    }
  };

  /* ==========================================================
     SUBMIT CURRENT QUESTION
  ========================================================== */

  const submitAnswer = async () => {
    if (
      selected === null ||
      selected === undefined ||
      !currentQuiz?._id ||
      !currentQuestion ||
      submitting
    ) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      /*
        Send BOTH questionIndex and questionId.

        Older backend:
          selectedIndex

        Newer backend can use:
          questionIndex
          questionId
      */

      const response = await api.post(
        `/quizzes/${currentQuiz._id}/answer`,
        {
          selectedIndex: selected,
          questionIndex,
          questionId: currentQuestion._id,
        }
      );

      setResult(response.data || {});
    } catch (err) {
      console.error(
        "Failed to submit quiz answer:",
        err
      );

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Unable to submit answer."
      );

      /*
        Do NOT turn an API failure into an "INCORRECT"
        answer. That was misleading in the old implementation.
      */
    } finally {
      setSubmitting(false);
    }
  };

  /* ==========================================================
     NEXT QUESTION
  ========================================================== */

  const nextQuestion = () => {
    if (questionIndex >= totalQuestions - 1) {
      /*
        Quiz completed.
      */
      setResult({
        completed: true,
        correct: true,
        explanation:
          "Quiz completed successfully.",
        xpEarned: 0,
      });

      return;
    }

    setQuestionIndex(
      (previous) => previous + 1
    );

    setSelected(null);
    setResult(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ==========================================================
     BACK TO QUIZ LIST
  ========================================================== */

  const backToList = () => {
    setCurrentQuiz(null);
    setQuestions([]);
    setQuestionIndex(0);
    setSelected(null);
    setResult(null);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ==========================================================
     LOADING DATABASE
  ========================================================== */

  if (loading) {
    return (
      <div className="training-page">
        <section className="training-loading">
          <div className="cyber-loader" />

          <div className="hud-label">
            HACKSTRATUM / KNOWLEDGE SYSTEM
          </div>

          <h1>
            INITIALIZING
            <br />
            QUIZ DATABASE
          </h1>

          <p>
            Establishing secure knowledge channel...
          </p>
        </section>
      </div>
    );
  }

  /* ==========================================================
     DATABASE ERROR
  ========================================================== */

  if (error && quizzes.length === 0) {
    return (
      <div className="training-page">
        <section className="training-error">
          <div className="hud-label">
            SYSTEM ERROR
          </div>

          <h1>
            QUIZ DATABASE
            <span> OFFLINE</span>
          </h1>

          <p>{error}</p>

          <button
            type="button"
            className="training-back-button"
            onClick={loadQuizzes}
          >
            RECONNECT →
          </button>

          <div style={{ marginTop: 20 }}>
            <Link
              to="/dashboard"
              className="training-back-button"
            >
              ← COMMAND CENTER
            </Link>
          </div>
        </section>
      </div>
    );
  }

  /* ==========================================================
     QUIZ LOADING
  ========================================================== */

  if (quizLoading) {
    return (
      <div className="training-page">
        <section className="training-loading">
          <div className="cyber-loader" />

          <div className="hud-label">
            KNOWLEDGE CHANNEL
          </div>

          <h1>
            LOADING
            <br />
            QUIZ
          </h1>

          <p>
            Retrieving complete question set...
          </p>
        </section>
      </div>
    );
  }

  /* ==========================================================
     ACTIVE QUIZ
  ========================================================== */

  if (currentQuiz && currentQuestion) {
    const options = Array.isArray(
      currentQuestion.options
    )
      ? currentQuestion.options
      : [];

    const difficulty = difficultyClass(
      currentQuiz.difficulty
    );

    const progress =
      totalQuestions > 0
        ? (questionNumber / totalQuestions) * 100
        : 0;

    const quizFinished =
      result?.completed === true;

    return (
      <div className="training-page">
        {/* ====================================================
            TOP BAR
        ==================================================== */}

        <header className="training-topbar">
          <div>
            <div className="hud-label">
              HACKSTRATUM / KNOWLEDGE SYSTEM
            </div>

            <div className="training-status">
              QUIZ CHANNEL // ACTIVE
            </div>
          </div>

          <button
            type="button"
            className="training-back-button"
            onClick={backToList}
          >
            ← ALL QUIZZES
          </button>
        </header>

        <main
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "30px 24px 60px",
          }}
        >
          {/* ==================================================
              HERO
          ================================================== */}

          <section className="training-hero">
            <div className="training-hero-content">
              <div className="hud-label">
                KNOWLEDGE ASSESSMENT
              </div>

              <div
                className="training-module-meta"
                style={{ marginTop: 12 }}
              >
                <span className="training-category">
                  {String(
                    currentQuiz.category ||
                      "GENERAL"
                  )
                    .replace(/-/g, " ")
                    .toUpperCase()}
                </span>

                <span
                  className={`badge badge-${difficulty}`}
                >
                  {difficultyLabel(
                    currentQuiz.difficulty
                  )}
                </span>
              </div>

              <h1>
                {currentQuiz.title ||
                  "SECURITY QUIZ"}
              </h1>

              <p>
                Complete all questions to finish
                this knowledge assessment.
              </p>
            </div>

            <div className="training-core">
              <div className="training-core-ring">
                <span>
                  {String(
                    questionNumber
                  ).padStart(2, "0")}
                </span>
              </div>

              <div className="training-core-label">
                QUESTION
                <br />
                {String(
                  totalQuestions
                ).padStart(2, "0")}
              </div>
            </div>
          </section>

          {/* ==================================================
              QUESTION PROGRESS
          ================================================== */}

          <section
            className="training-module-card"
            style={{ marginBottom: 18 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                gap: 15,
                marginBottom: 10,
              }}
            >
              <span className="hud-label">
                QUESTION{" "}
                {questionNumber} /{" "}
                {totalQuestions}
              </span>

              <strong
                style={{
                  color: "var(--cv-cyan)",
                  fontSize: 12,
                }}
              >
                {Math.round(progress)}%
              </strong>
            </div>

            <div
              style={{
                height: 5,
                background:
                  "rgba(255,255,255,.06)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, var(--cv-cyan), var(--cv-purple))",
                  transition: "width .3s ease",
                }}
              />
            </div>
          </section>

          {/* ==================================================
              QUESTION CARD
          ================================================== */}

          <section className="training-module-card">
            <div className="training-card-number">
              QUESTION{" "}
              {String(
                questionNumber
              ).padStart(2, "0")}
            </div>

            <h2
              style={{
                marginTop: 14,
                lineHeight: 1.5,
              }}
            >
              {currentQuestion.question}
            </h2>

            {/* =================================================
                OPTIONS
            ================================================= */}

            <div style={{ marginTop: 28 }}>
              {options.map(
                (option, index) => {
                  const isSelected =
                    selected === index;

                  const isCorrect =
                    result &&
                    typeof result.correctIndex ===
                      "number" &&
                    result.correctIndex ===
                      index;

                  const isWrong =
                    result &&
                    !result.correct &&
                    isSelected;

                  let background =
                    "transparent";

                  let border =
                    "var(--border)";

                  let color =
                    "var(--text-primary)";

                  if (result) {
                    if (isCorrect) {
                      background =
                        "rgba(74,222,128,.12)";
                      border =
                        "rgba(74,222,128,.65)";
                      color =
                        "var(--success)";
                    } else if (isWrong) {
                      background =
                        "rgba(248,113,113,.12)";
                      border =
                        "rgba(248,113,113,.65)";
                      color =
                        "var(--danger)";
                    }
                  } else if (
                    isSelected
                  ) {
                    background =
                      "rgba(0,234,255,.08)";
                    border =
                      "rgba(0,234,255,.7)";
                    color =
                      "var(--cyan)";
                  }

                  return (
                    <button
                      type="button"
                      key={`${index}-${String(
                        option
                      )}`}
                      disabled={
                        Boolean(result) ||
                        submitting
                      }
                      onClick={() =>
                        setSelected(index)
                      }
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: 16,
                        marginBottom: 10,
                        background,
                        border: `1px solid ${border}`,
                        color,
                        cursor:
                          result ||
                          submitting
                            ? "default"
                            : "pointer",
                        transition:
                          "all .2s ease",
                      }}
                    >
                      <strong
                        style={{
                          display:
                            "inline-block",
                          width: 30,
                        }}
                      >
                        {String.fromCharCode(
                          65 + index
                        )}
                        .
                      </strong>

                      {String(option)}

                      <span
                        style={{
                          float: "right",
                          fontWeight: 800,
                        }}
                      >
                        {isCorrect
                          ? "✓"
                          : isWrong
                            ? "×"
                            : isSelected
                              ? "●"
                              : "○"}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            {/* =================================================
                ERROR
            ================================================= */}

            {error && (
              <div
                style={{
                  marginTop: 15,
                  padding: 14,
                  border:
                    "1px solid rgba(248,113,113,.35)",
                  color: "var(--danger)",
                  background:
                    "rgba(248,113,113,.06)",
                }}
              >
                {error}
              </div>
            )}

            {/* =================================================
                SUBMIT
            ================================================= */}

            {!result && (
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: 15,
                  marginTop: 20,
                  flexWrap: "wrap",
                }}
              >
                <span className="hud-label">
                  {answered
                    ? "ANSWER SELECTED"
                    : "SELECT AN ANSWER"}
                </span>

                <button
                  type="button"
                  className="training-back-button"
                  disabled={
                    selected === null ||
                    submitting
                  }
                  onClick={
                    submitAnswer
                  }
                  style={{
                    opacity:
                      selected === null ||
                      submitting
                        ? 0.5
                        : 1,
                    cursor:
                      selected === null ||
                      submitting
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  {submitting
                    ? "VERIFYING..."
                    : "SUBMIT ANSWER →"}
                </button>
              </div>
            )}

            {/* =================================================
                RESULT
            ================================================= */}

            {result && (
              <div
                style={{
                  marginTop: 25,
                  padding: 20,
                  border: `1px solid ${
                    result.correct
                      ? "rgba(74,222,128,.4)"
                      : "rgba(248,113,113,.4)"
                  }`,
                  background:
                    result.correct
                      ? "rgba(74,222,128,.06)"
                      : "rgba(248,113,113,.06)",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    fontWeight: 800,
                    color:
                      result.correct
                        ? "var(--success)"
                        : "var(--danger)",
                  }}
                >
                  {result.correct
                    ? "✓ CORRECT RESPONSE"
                    : "× INCORRECT RESPONSE"}
                </div>

                {result.xpEarned !==
                  undefined && (
                  <div
                    style={{
                      marginTop: 8,
                      color:
                        "var(--cv-purple)",
                      fontWeight: 900,
                    }}
                  >
                    +
                    {Number(
                      result.xpEarned || 0
                    )}{" "}
                    XP
                  </div>
                )}

                <p
                  style={{
                    marginTop: 12,
                    lineHeight: 1.7,
                    color:
                      "var(--text-secondary)",
                  }}
                >
                  {result.explanation ||
                    "No explanation returned."}
                </p>

                {!quizFinished && (
                  <button
                    type="button"
                    className="training-back-button"
                    onClick={
                      nextQuestion
                    }
                    style={{
                      marginTop: 12,
                    }}
                  >
                    {questionIndex <
                    totalQuestions - 1
                      ? `NEXT QUESTION →`
                      : "FINISH QUIZ →"}
                  </button>
                )}

                {quizFinished && (
                  <button
                    type="button"
                    className="training-back-button"
                    onClick={
                      backToList
                    }
                    style={{
                      marginTop: 12,
                    }}
                  >
                    ← ALL QUIZZES
                  </button>
                )}
              </div>
            )}
          </section>
        </main>

        <footer className="training-footer">
          <span>
            HACKSTRATUM SECURITY NETWORK
          </span>

          <span>
            QUIZ CHANNEL: SECURE
          </span>

          <span>
            QUESTION {questionNumber}/
            {totalQuestions}
          </span>
        </footer>
      </div>
    );
  }

  /* ==========================================================
     QUIZ DATABASE
  ========================================================== */

  return (
    <div className="training-page">
      {/* ======================================================
          TOP BAR
      ====================================================== */}

      <header className="training-topbar">
        <div>
          <div className="hud-label">
            HACKSTRATUM / KNOWLEDGE SYSTEM
          </div>

          <div className="training-status">
            KNOWLEDGE CHANNEL // ONLINE
          </div>
        </div>

        <Link
          to="/dashboard"
          className="training-back-button"
        >
          ← COMMAND CENTER
        </Link>
      </header>

      <main
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "30px 24px 60px",
        }}
      >
        {/* ====================================================
            HERO
        ==================================================== */}

        <section className="training-hero">
          <div className="training-hero-content">
            <div className="hud-label">
              SECURITY KNOWLEDGE SYSTEM
            </div>

            <h1>
              QUIZ{" "}
              <span>DATABASE</span>
            </h1>

            <p>
              Test your cybersecurity knowledge,
              analyze threats, understand protocols,
              and earn operative XP.
            </p>
          </div>

          <div className="training-core">
            <div className="training-core-ring">
              <span>?</span>
            </div>

            <div className="training-core-label">
              KNOWLEDGE
              <br />
              CORE
            </div>
          </div>
        </section>

        {/* ====================================================
            STATS
        ==================================================== */}

        <section className="training-overview">
          <div className="training-stat">
            <span className="training-stat-icon">
              ◈
            </span>

            <div>
              <div className="training-stat-label">
                AVAILABLE QUIZZES
              </div>

              <strong>
                {totalQuizzes}
              </strong>
            </div>
          </div>

          <div className="training-stat">
            <span className="training-stat-icon">
              ▣
            </span>

            <div>
              <div className="training-stat-label">
                CATEGORIES
              </div>

              <strong>
                {categoryCount}
              </strong>
            </div>
          </div>

          <div className="training-stat">
            <span className="training-stat-icon">
              ⚡
            </span>

            <div>
              <div className="training-stat-label">
                ADVANCED
              </div>

              <strong>
                {advancedCount}
              </strong>
            </div>
          </div>

          <div className="training-stat">
            <span className="training-stat-icon">
              ◆
            </span>

            <div>
              <div className="training-stat-label">
                DISPLAYED
              </div>

              <strong>
                {visibleQuizzes}
              </strong>
            </div>
          </div>
        </section>

        {/* ====================================================
            FILTERS
        ==================================================== */}

        <section className="training-filter-section">
          <div>
            <div className="hud-label">
              DATABASE FILTER
            </div>

            <h2>
              SELECT KNOWLEDGE DOMAIN
            </h2>
          </div>

          <div className="training-filters">
            {categories.map((category) => {
              const active =
                filter === category;

              return (
                <button
                  type="button"
                  key={category}
                  className={
                    active
                      ? "training-filter active"
                      : "training-filter"
                  }
                  onClick={() =>
                    setFilter(category)
                  }
                >
                  {category === "all"
                    ? "ALL SYSTEMS"
                    : String(category)
                        .replace(
                          /-/g,
                          " "
                        )
                        .toUpperCase()}
                </button>
              );
            })}
          </div>
        </section>

        {/* ====================================================
            INLINE ERROR
        ==================================================== */}

        {error && quizzes.length > 0 && (
          <div
            style={{
              margin: "20px 0",
              padding: 15,
              border:
                "1px solid rgba(248,113,113,.35)",
              color: "var(--danger)",
              background:
                "rgba(248,113,113,.05)",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              gap: 15,
              flexWrap: "wrap",
            }}
          >
            <span>{error}</span>

            <button
              type="button"
              onClick={() =>
                setError("")
              }
            >
              DISMISS
            </button>
          </div>
        )}

        {/* ====================================================
            EMPTY
        ==================================================== */}

        {filtered.length === 0 ? (
          <section className="training-empty">
            <div className="empty-icon">
              ∅
            </div>

            <div className="hud-label">
              DATABASE RESPONSE
            </div>

            <h2>
              NO QUIZZES FOUND
            </h2>

            <p>
              No knowledge tests are
              currently available for this
              category.
            </p>

            <button
              type="button"
              className="training-back-button"
              onClick={loadQuizzes}
              style={{ marginTop: 15 }}
            >
              REFRESH DATABASE
            </button>
          </section>
        ) : (
          /* ==================================================
             QUIZ GRID
          ================================================== */

          <section className="training-grid">
            {filtered.map(
              (quiz, index) => {
                const difficulty =
                  difficultyClass(
                    quiz?.difficulty
                  );

                const questionCount =
                  getQuestionsFromQuiz(
                    quiz
                  ).length;

                return (
                  <button
                    type="button"
                    key={
                      quiz?._id ||
                      quiz?.id ||
                      `quiz-${index}`
                    }
                    className="training-module-card"
                    onClick={() =>
                      startQuiz(quiz)
                    }
                    style={{
                      textAlign: "left",
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    {/* NUMBER */}

                    <div className="training-card-number">
                      QUIZ{" "}
                      {String(
                        index + 1
                      ).padStart(2, "0")}
                    </div>

                    {/* META */}

                    <div className="training-module-meta">
                      <span className="training-category">
                        {String(
                          quiz?.category ||
                            "GENERAL"
                        )
                          .replace(
                            /-/g,
                            " "
                          )
                          .toUpperCase()}
                      </span>

                      <span
                        className={`badge badge-${difficulty}`}
                      >
                        {difficultyLabel(
                          quiz?.difficulty
                        )}
                      </span>
                    </div>

                    {/* TITLE */}

                    <h3>
                      {quiz?.title ||
                        "Security Knowledge Test"}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="training-module-description">
                      {quiz?.description ||
                        quiz?.question ||
                        "Security knowledge assessment."}
                    </p>

                    {/* QUESTION COUNT */}

                    <div
                      style={{
                        marginTop: 15,
                        fontSize: 9,
                        letterSpacing: 1,
                        color:
                          "var(--cv-muted)",
                      }}
                    >
                      {questionCount > 1
                        ? `${questionCount} QUESTIONS`
                        : "20 QUESTIONS"}
                    </div>

                    {/* FOOTER */}

                    <div className="training-module-footer">
                      <span className="training-reward">
                        KNOWLEDGE CHECK
                      </span>

                      <span className="training-enter">
                        START →
                      </span>
                    </div>
                  </button>
                );
              }
            )}
          </section>
        )}

        {/* ====================================================
            FOOTER
        ==================================================== */}

        <footer className="training-footer">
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