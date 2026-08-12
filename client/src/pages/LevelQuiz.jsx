import{
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import api from "../services/api";


const LevelQuiz = () => {

  const {
    moduleId,
    topicId,
    levelNumber,
  } = useParams();


  const [level, setLevel] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  useEffect(() => {

    const loadLevel = async () => {

      try {

        setLoading(true);
        setError("");

        if (!moduleId || !topicId || !levelNumber) {
          setError("Invalid training level URL.");
          return;
        }

        const response = await api.get(
          `/modules/${encodeURIComponent(moduleId)}/topics/${encodeURIComponent(topicId)}/levels/${encodeURIComponent(levelNumber)}`
        );

        // TEMP DEBUG — check your browser console for this,
        // then tell me what shape it prints so we can remove
        // the fallback-guessing below and reference the right field directly.
        console.log("LEVEL RESPONSE:", response.data);

        // Try to find the questions array wherever it actually lives.
        const raw = response.data;

        const resolvedLevel =
          raw?.level ??
          raw?.data ??
          raw;

        setLevel(resolvedLevel);

      } catch (err) {

        console.error("Failed to load level:", err);

        setError(
          err?.response?.data?.message ||
          "Unable to load this training level."
        );

      } finally {

        setLoading(false);

      }

    };

    loadLevel();

  }, [moduleId, topicId, levelNumber]);


  const selectAnswer = (questionId, optionIndex) => {

    if (result) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [questionId]: optionIndex,
    }));

  };


  const handleSubmit = async () => {

    if (!level) {
      return;
    }

    if (submitting) {
      return;
    }

    const questions = level.questions || [];

    if (Object.keys(answers).length !== questions.length) {
      return;
    }

    try {

      setSubmitting(true);
      setError("");

      const response = await api.post(
        `/modules/${encodeURIComponent(moduleId)}/topics/${encodeURIComponent(topicId)}/levels/${encodeURIComponent(levelNumber)}/submit`,
        { answers }
      );

      setResult(response.data);

    } catch (err) {

      console.error("Failed to submit quiz:", err);

      setError(
        err?.response?.data?.message ||
        "Unable to submit the quiz."
      );

    } finally {

      setSubmitting(false);

    }

  };


  if (loading) {

    return (
      <main className="cv-level-page">
        <div className="cv-level-loading">
          <div className="cv-level-loader" />
          <div className="cv-level-loading-title">
            LOADING TRAINING LEVEL
          </div>
          <div className="cv-level-loading-text">
            Establishing secure training channel...
          </div>
        </div>
      </main>
    );

  }


  if (error && !level) {

    return (
      <main className="cv-level-page">
        <div className="cv-level-error">
          <div className="cv-level-error-code">
            TRAINING ERROR
          </div>
          <h1>LEVEL UNAVAILABLE</h1>
          <p>{error}</p>
          <Link
            to={moduleId ? `/modules/${moduleId}` : "/modules"}
            className="cv-level-back-button"
          >
            ← BACK TO MODULE
          </Link>
        </div>
      </main>
    );

  }


  // If level loaded but has no usable data, show a friendly message
  // instead of crashing.
  if (!level) {

    return (
      <main className="cv-level-page">
        <div className="cv-level-error">
          <div className="cv-level-error-code">
            TRAINING ERROR
          </div>
          <h1>LEVEL UNAVAILABLE</h1>
          <p>This training level could not be loaded.</p>
          <Link
            to={moduleId ? `/modules/${moduleId}` : "/modules"}
            className="cv-level-back-button"
          >
            ← BACK TO MODULE
          </Link>
        </div>
      </main>
    );

  }


  const questions = level.questions || [];


  const resultMap = {};

  if (result?.results) {
    result.results.forEach((item) => {
      resultMap[item.questionId] = item;
    });
  }


  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;
  const allAnswered = answeredCount === totalQuestions;


  return (

    <main className="cv-level-page">

      <div className="cv-level-topbar">

        <Link
          to={`/modules/${moduleId}`}
          className="cv-level-back-button"
        >
          ← BACK TO MODULE
        </Link>

        <div className="cv-level-status">
          <span className="cv-level-status-dot" />
          TRAINING CHANNEL ONLINE
        </div>

      </div>


      <header className="cv-level-header">

        <div className="cv-level-eyebrow">
          HACKSTRATUM / TRAINING NETWORK
        </div>

        <div className="cv-level-number">
          LEVEL {level.levelNumber}
        </div>

        <h1>{level.title}</h1>

        <div className="cv-level-meta">
          <span>TOPIC</span>
          <strong>{topicId}</strong>
          <span className="cv-level-divider">//</span>
          <span>QUESTIONS</span>
          <strong>{totalQuestions}</strong>
        </div>

      </header>


      {error && (
        <div className="cv-level-inline-error">
          {error}
        </div>
      )}


      {result && (
        <section className="cv-level-result">
          <div className="cv-level-result-label">
            MISSION COMPLETE
          </div>
          <div className="cv-level-result-score">
            {result.score}
            <span>/</span>
            {result.total}
          </div>
          <div className="cv-level-result-xp">
            +{result.xp?.earned || 0} XP EARNED
          </div>
        </section>
      )}


      {!result && (
        <div className="cv-level-progress">
          <div className="cv-level-progress-top">
            <span>ANSWER PROGRESS</span>
            <strong>{answeredCount} / {totalQuestions}</strong>
          </div>
          <div className="cv-level-progress-track">
            <div
              className="cv-level-progress-fill"
              style={{
                width:
                  totalQuestions > 0
                    ? `${(answeredCount / totalQuestions) * 100}%`
                    : "0%",
              }}
            />
          </div>
        </div>
      )}


      <section className="cv-level-questions">

        {questions.length === 0 && (
          <p style={{ padding: "20px", color: "#a9bbc3" }}>
            No questions were found for this level.
          </p>
        )}

        {questions.map((question, questionIndex) => {

          const questionResult = resultMap[question._id];
          const options = question.options || [];

          return (

            <article
              key={question._id}
              className="cv-question-card"
            >

              <div className="cv-question-header">

                <span className="cv-question-number">
                  QUESTION{" "}
                  {String(questionIndex + 1).padStart(2, "0")}
                </span>

                {questionResult && (
                  <span
                    className={
                      questionResult.correct
                        ? "cv-question-correct"
                        : "cv-question-wrong"
                    }
                  >
                    {questionResult.correct ? "CORRECT" : "INCORRECT"}
                  </span>
                )}

              </div>

              <h2 className="cv-question-text">
                {question.question}
              </h2>

              <div className="cv-question-options">

                {options.map((option, optionIndex) => {

                  const isSelected =
                    answers[question._id] === optionIndex;

                  const isCorrect =
                    questionResult &&
                    optionIndex === questionResult.correctIndex;

                  const isWrongSelected =
                    questionResult && isSelected && !isCorrect;

                  let className = "cv-answer-option";

                  if (isSelected) className += " selected";
                  if (isCorrect) className += " correct";
                  if (isWrongSelected) className += " wrong";

                  return (

                    <button
                      key={optionIndex}
                      type="button"
                      disabled={Boolean(result)}
                      className={className}
                      onClick={() =>
                        selectAnswer(question._id, optionIndex)
                      }
                    >
                      <span className="cv-answer-letter">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      <span className="cv-answer-text">
                        {option}
                      </span>
                      <span className="cv-answer-indicator">
                        {isCorrect ? "✓" : isWrongSelected ? "×" : ""}
                      </span>
                    </button>

                  );

                })}

              </div>

              {questionResult && questionResult.explanation && (
                <div className="cv-question-explanation">
                  <div>EXPLANATION</div>
                  <p>{questionResult.explanation}</p>
                </div>
              )}

            </article>

          );

        })}

      </section>


      {!result && (
        <div className="cv-level-submit-area">

          <div className="cv-level-submit-info">
            {allAnswered
              ? "ALL QUESTIONS ANSWERED"
              : `${totalQuestions - answeredCount} QUESTIONS REMAINING`}
          </div>

          <button
            type="button"
            className="cv-level-submit"
            disabled={!allAnswered || submitting}
            onClick={handleSubmit}
          >
            {submitting ? "SUBMITTING..." : "SUBMIT ALL ANSWERS →"}
          </button>

        </div>
      )}


      {result && (
        <div className="cv-level-complete-actions">

          <Link
            to={`/modules/${moduleId}`}
            className="cv-level-action-primary"
          >
            ← RETURN TO MODULE
          </Link>

          <Link
            to="/modules"
            className="cv-level-action-secondary"
          >
            TRAINING ACADEMY
          </Link>

        </div>
      )}

    </main>

  );

};


export default LevelQuiz;