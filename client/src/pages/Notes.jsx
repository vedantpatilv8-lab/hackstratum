import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const NOTE_CATEGORIES = [
  "General",
  "Networking",
  "Linux",
  "Web Security",
  "Cryptography",
  "Forensics",
  "Malware",
  "Cloud",
  "CTF",
];

const categoryIcon = (category) => {
  const value = String(category || "").toLowerCase();

  if (value.includes("network")) return "⌁";
  if (value.includes("linux")) return "▣";
  if (value.includes("web")) return "◈";
  if (value.includes("crypto")) return "◇";
  if (value.includes("forensic")) return "◎";
  if (value.includes("malware")) return "☣";
  if (value.includes("cloud")) return "☁";
  if (value.includes("ctf")) return "⚔";

  return "◆";
};

const formatDate = (date) => {
  if (!date) {
    return "UNKNOWN DATE";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "UNKNOWN DATE";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (date) => {
  if (!date) {
    return "";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getNoteSearchText = (note) => {
  return [
    note.title,
    note.content,
    note.target,
    note.finding,
    note.category,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
};

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [target, setTarget] = useState("");
  const [finding, setFinding] = useState("");
  const [category, setCategory] = useState("General");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/notes");

      const data = response.data;

      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.notes)
          ? data.notes
          : Array.isArray(data?.data)
            ? data.data
            : [];

      setNotes(items);
    } catch (err) {
      console.error("Failed to load notes:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to establish notes database connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);

        const response = await api.get("/notes");

        if (cancelled) {
          return;
        }

        const data = response.data;

        const items = Array.isArray(data)
          ? data
          : Array.isArray(data?.notes)
            ? data.notes
            : Array.isArray(data?.data)
              ? data.data
              : [];

        setNotes(items);
        setError("");
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load notes:", err);

        setError(
          err.response?.data?.message ||
            err.response?.data?.error ||
            "Unable to establish notes database connection."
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

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    /*
     * ---------------------------------------------------------
     * VALIDATION
     * ---------------------------------------------------------
     *
     * Your backend is reporting:
     *
     * "Target and finding are required"
     *
     * Therefore these two values must be sent to /api/notes.
     */

    if (!target.trim()) {
      setError("Target is required.");
      return;
    }

    if (!finding.trim()) {
      setError("Finding is required.");
      return;
    }

    /*
     * Title and content are still supported because your
     * existing Notes UI uses them.
     *
     * If your backend requires them too, they will be available.
     */

    if (!title.trim()) {
      setError("Report title is required.");
      return;
    }

    if (!content.trim()) {
      setError("Intelligence data is required.");
      return;
    }

    try {
      setSaving(true);

      /*
       * ---------------------------------------------------------
       * IMPORTANT FIX
       * ---------------------------------------------------------
       *
       * Previously you were sending:
       *
       * {
       *   title,
       *   content,
       *   category
       * }
       *
       * The backend requires:
       *
       * target
       * finding
       *
       * So we send ALL fields.
       */

      const payload = {
        title: title.trim(),
        content: content.trim(),
        category,

        target: target.trim(),
        finding: finding.trim(),
      };

      console.log("========== NOTE CREATE REQUEST ==========");
      console.log("POST /api/notes");
      console.log("PAYLOAD:", payload);
      console.log("=========================================");

      const response = await api.post("/notes", payload);

      console.log("========== NOTE CREATE SUCCESS ==========");
      console.log("STATUS:", response.status);
      console.log("SERVER RESPONSE:", response.data);
      console.log("=========================================");

      const createdNote =
        response.data?.data ||
        response.data?.note ||
        response.data;

      if (!createdNote) {
        throw new Error(
          "The server did not return the created note."
        );
      }

      setNotes((currentNotes) => [
        createdNote,
        ...currentNotes,
      ]);

      /*
       * Clear form after successful creation.
       */

      setTitle("");
      setContent("");
      setTarget("");
      setFinding("");
      setCategory("General");

      setError("");
    } catch (err) {
      console.error("========== NOTE CREATE ERROR ==========");

      console.error("STATUS:", err.response?.status);

      console.error(
        "SERVER RESPONSE:",
        err.response?.data
      );

      console.error(
        "SERVER MESSAGE:",
        err.response?.data?.message
      );

      console.error(
        "SERVER ERROR:",
        err.response?.data?.error
      );

      console.error(
        "FULL AXIOS ERROR:",
        err
      );

      console.error(
        "REQUEST DATA:",
        err.config?.data
      );

      console.error("=======================================");

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to save the intelligence report."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (noteId) => {
    if (!noteId) {
      return;
    }

    const confirmed = window.confirm(
      "Delete this intelligence report?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await api.delete(`/notes/${noteId}`);

      setNotes((currentNotes) =>
        currentNotes.filter(
          (note) => note._id !== noteId
        )
      );
    } catch (err) {
      console.error(
        "========== NOTE DELETE ERROR =========="
      );

      console.error("STATUS:", err.response?.status);

      console.error(
        "SERVER RESPONSE:",
        err.response?.data
      );

      console.error(
        "SERVER MESSAGE:",
        err.response?.data?.message
      );

      console.error(
        "SERVER ERROR:",
        err.response?.data?.error
      );

      console.error("FULL AXIOS ERROR:", err);

      console.error(
        "======================================="
      );

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to delete the intelligence report."
      );
    }
  };

  const visibleNotes = useMemo(() => {
    const normalizedSearch =
      search.trim().toLowerCase();

    return notes.filter((note) => {
      const matchesSearch =
        !normalizedSearch ||
        getNoteSearchText(note).includes(
          normalizedSearch
        );

      const matchesFilter =
        filter === "all" ||
        String(note.category || "General")
          .toLowerCase() === filter.toLowerCase();

      return matchesSearch && matchesFilter;
    });
  }, [notes, search, filter]);

  const usedCategories = useMemo(() => {
    const values = notes
      .map((note) => note.category)
      .filter(Boolean);

    return [
      "all",
      ...new Set(values),
    ];
  }, [notes]);

  const categoryCounts = useMemo(() => {
    return notes.reduce((result, note) => {
      const key = note.category || "General";

      result[key] = (result[key] || 0) + 1;

      return result;
    }, {});
  }, [notes]);

  const totalCharacters = useMemo(() => {
    return notes.reduce(
      (total, note) =>
        total +
        String(note.content || "").length,
      0
    );
  }, [notes]);

  const latestNote = notes[0];

  return (
    <div className="notes-page">
      <div className="notes-atmosphere" />
      <div className="notes-grid-floor" />
      <div className="notes-scanline" />

      <main className="notes-container">

        {/* ==================================================
            TOP BAR
        ================================================== */}

        <header className="notes-header">
          <div>
            <div className="hud-label">
              HACKSTRATUM / INTELLIGENCE DATABASE
            </div>

            <div className="notes-status">
              OPERATIVE NOTES // SECURE CHANNEL // ONLINE
            </div>
          </div>

          <div className="notes-header-actions">
            <div className="notes-online">
              <span />
              DATABASE ONLINE
            </div>

            <Link
              to="/dashboard"
              className="notes-back-button"
            >
              ← COMMAND CENTER
            </Link>
          </div>
        </header>

        {/* ==================================================
            HERO
        ================================================== */}

        <section className="notes-hero">
          <div className="notes-hero-content">
            <div className="hud-label">
              CYBER OPERATIVE KNOWLEDGE SYSTEM
            </div>

            <h1>
              FIELD <span>NOTES</span>
            </h1>

            <p>
              Capture vulnerabilities, commands,
              attack techniques, defensive strategies,
              observations and important cybersecurity
              intelligence in one secure workspace.
            </p>

            <div className="notes-hero-stats">
              <div>
                <span>REPORTS</span>
                <strong>{notes.length}</strong>
              </div>

              <div>
                <span>CATEGORIES</span>
                <strong>
                  {Math.max(
                    usedCategories.length - 1,
                    0
                  )}
                </strong>
              </div>

              <div>
                <span>CHARACTERS</span>
                <strong>
                  {totalCharacters.toLocaleString()}
                </strong>
              </div>
            </div>
          </div>

          <div className="notes-core">
            <div className="notes-core-ring ring-one" />
            <div className="notes-core-ring ring-two" />
            <div className="notes-core-ring ring-three" />

            <div className="notes-core-center">
              <strong>INTEL</strong>
              <span>CORE</span>
            </div>

            <div className="notes-core-label">
              SECURE
              <br />
              MEMORY
            </div>
          </div>
        </section>

        {/* ==================================================
            ERROR
        ================================================== */}

        {error && (
          <section className="notes-error">
            <div className="notes-error-symbol">
              !
            </div>

            <div>
              <strong>SYSTEM MESSAGE</strong>
              <span>{error}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setError("");
                loadNotes();
              }}
            >
              RETRY
            </button>
          </section>
        )}

        {/* ==================================================
            WORKSPACE
        ================================================== */}

        <section className="notes-workspace">

          {/* =================================================
              CREATE REPORT
          ================================================= */}

          <div className="notes-editor">
            <div className="notes-editor-heading">
              <div>
                <div className="hud-label">
                  REPORT CONSTRUCTION
                </div>

                <h2 className="notes-editor-title">
                  CREATE INTELLIGENCE REPORT
                </h2>
              </div>

              <div className="notes-editor-code">
                NOTE_ID // NEW
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="notes-form-grid">

                {/* TITLE */}

                <div className="notes-field">
                  <label htmlFor="note-title">
                    REPORT TITLE
                  </label>

                  <input
                    id="note-title"
                    type="text"
                    placeholder="e.g. Linux Privilege Escalation"
                    value={title}
                    onChange={(event) =>
                      setTitle(event.target.value)
                    }
                    maxLength={150}
                  />

                  <div className="notes-field-meta">
                    <span>
                      DESCRIPTIVE TITLE
                    </span>

                    <span>
                      {title.length}/150
                    </span>
                  </div>
                </div>

                {/* CATEGORY */}

                <div className="notes-field">
                  <label htmlFor="note-category">
                    CLASSIFICATION
                  </label>

                  <select
                    id="note-category"
                    value={category}
                    onChange={(event) =>
                      setCategory(
                        event.target.value
                      )
                    }
                  >
                    {NOTE_CATEGORIES.map(
                      (item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item}
                        </option>
                      )
                    )}
                  </select>

                  <div className="notes-category-preview">
                    <span>
                      {categoryIcon(category)}
                    </span>

                    <strong>
                      {category.toUpperCase()}
                    </strong>
                  </div>
                </div>
              </div>

              {/* =================================================
                  TARGET
              ================================================= */}

              <div className="notes-field">
                <label htmlFor="note-target">
                  TARGET
                </label>

                <input
                  id="note-target"
                  type="text"
                  placeholder="e.g. https://demo.example.com/login"
                  value={target}
                  onChange={(event) =>
                    setTarget(event.target.value)
                  }
                  maxLength={1000}
                />

                <div className="notes-field-meta">
                  <span>
                    ASSET / ENDPOINT / SYSTEM
                  </span>

                  <span>
                    {target.length}/1000
                  </span>
                </div>
              </div>

              {/* =================================================
                  FINDING
              ================================================= */}

              <div className="notes-field">
                <label htmlFor="note-finding">
                  FINDING
                </label>

                <textarea
                  id="note-finding"
                  rows="7"
                  placeholder={
                    "Describe the security finding, vulnerability, observation or result..."
                  }
                  value={finding}
                  onChange={(event) =>
                    setFinding(
                      event.target.value
                    )
                  }
                  maxLength={10000}
                />

                <div className="notes-field-meta">
                  <span>
                    SECURITY FINDING
                  </span>

                  <span>
                    {finding.length.toLocaleString()}
                    /10,000
                  </span>
                </div>
              </div>

              {/* =================================================
                  INTELLIGENCE DATA
              ================================================= */}

              <div className="notes-field">
                <label htmlFor="note-content">
                  INTELLIGENCE DATA
                </label>

                <textarea
                  id="note-content"
                  rows="11"
                  placeholder={
                    "Enter commands, observations, vulnerabilities, techniques, solutions..."
                  }
                  value={content}
                  onChange={(event) =>
                    setContent(
                      event.target.value
                    )
                  }
                  maxLength={10000}
                />

                <div className="notes-field-meta">
                  <span>
                    SECURE REPORT CHANNEL
                  </span>

                  <span>
                    {content.length.toLocaleString()}
                    /10,000
                  </span>
                </div>
              </div>

              {/* =================================================
                  FOOTER
              ================================================= */}

              <div className="notes-editor-footer">
                <div className="notes-editor-hint">
                  <span className="status-dot" />
                  ENCRYPTED INTELLIGENCE CHANNEL
                </div>

                <button
                  type="submit"
                  className="notes-save-button"
                  disabled={saving}
                >
                  {saving
                    ? "UPLOADING..."
                    : "＋ SAVE REPORT"}
                </button>
              </div>
            </form>
          </div>

          {/* =================================================
              DATABASE TELEMETRY
          ================================================= */}

          <aside className="notes-side-panel">
            <div className="hud-label">
              DATABASE TELEMETRY
            </div>

            <h2>INTELLIGENCE STATUS</h2>

            <div className="notes-side-stat">
              <span>TOTAL REPORTS</span>
              <strong>{notes.length}</strong>
            </div>

            <div className="notes-side-stat">
              <span>ACTIVE CATEGORY</span>

              <strong>
                {filter === "all"
                  ? "ALL"
                  : filter.toUpperCase()}
              </strong>
            </div>

            <div className="notes-side-stat">
              <span>VISIBLE REPORTS</span>

              <strong>
                {visibleNotes.length}
              </strong>
            </div>

            <div className="notes-side-latest">
              <span>LATEST INTELLIGENCE</span>

              {latestNote ? (
                <>
                  <strong>
                    {latestNote.title ||
                      "UNTITLED REPORT"}
                  </strong>

                  <small>
                    {formatDate(
                      latestNote.createdAt ||
                        latestNote.updatedAt
                    )}{" "}
                    {formatTime(
                      latestNote.createdAt ||
                        latestNote.updatedAt
                    )}
                  </small>
                </>
              ) : (
                <small>
                  NO REPORTS DEPLOYED
                </small>
              )}
            </div>
          </aside>
        </section>

        {/* ==================================================
            DATABASE HEADER
        ================================================== */}

        <section className="notes-database">
          <div className="notes-database-header">
            <div>
              <div className="hud-label">
                OPERATIVE DATABASE
              </div>

              <h2>STORED INTELLIGENCE</h2>

              <p>
                Search, classify and manage your field
                reports.
              </p>
            </div>

            <div className="notes-count">
              <strong>
                {visibleNotes.length}
              </strong>

              <span>
                {visibleNotes.length === 1
                  ? "REPORT"
                  : "REPORTS"}
              </span>
            </div>
          </div>

          {/* =================================================
              SEARCH / FILTER BAR
          ================================================= */}

          <div className="notes-toolbar">
            <div className="notes-search">
              <span>⌕</span>

              <input
                type="search"
                placeholder="SEARCH INTELLIGENCE..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

              {search && (
                <button
                  type="button"
                  onClick={() =>
                    setSearch("")
                  }
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="notes-filters">
              {usedCategories.map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      filter === item
                        ? "notes-filter active"
                        : "notes-filter"
                    }
                    onClick={() =>
                      setFilter(item)
                    }
                  >
                    {item === "all"
                      ? "ALL"
                      : item}

                    {item !== "all" &&
                      categoryCounts[item]
                      ? ` (${categoryCounts[item]})`
                      : ""}
                  </button>
                )
              )}
            </div>
          </div>

          {/* =================================================
              LOADING
          ================================================= */}

          {loading ? (
            <div className="notes-loading">
              <div className="notes-loading-core">
                <div />
                <strong>CV</strong>
              </div>

              <div className="hud-label">
                DATABASE SYNCHRONIZATION
              </div>

              <h2>
                LOADING INTELLIGENCE
              </h2>

              <p>
                Establishing secure connection to
                operative notes database...
              </p>
            </div>
          ) : visibleNotes.length === 0 ? (
            <div className="notes-empty">
              <div className="notes-empty-icon">
                ∅
              </div>

              <div className="hud-label">
                DATABASE RESPONSE
              </div>

              <h2>
                {notes.length === 0
                  ? "NO INTELLIGENCE FOUND"
                  : "NO MATCHING REPORTS"}
              </h2>

              <p>
                {notes.length === 0
                  ? "Your operative database is empty. Create your first cybersecurity field report above."
                  : "No stored intelligence matches the current search and classification filters."}
              </p>

              {notes.length > 0 && (
                <button
                  type="button"
                  className="notes-clear-button"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                >
                  CLEAR FILTERS
                </button>
              )}
            </div>
          ) : (
            <div className="notes-list">
              {visibleNotes.map(
                (note, index) => (
                  <article
                    className="note-card"
                    key={
                      note._id ||
                      `${note.title}-${index}`
                    }
                    style={{
                      animationDelay: `${
                        index * 70
                      }ms`,
                    }}
                  >
                    <div className="note-card-glow" />

                    <div className="note-card-top">
                      <div className="note-card-identity">
                        <div className="note-card-icon">
                          {categoryIcon(
                            note.category
                          )}
                        </div>

                        <div>
                          <span className="note-category">
                            {note.category ||
                              "GENERAL"}
                          </span>

                          <h3>
                            {note.title ||
                              "Untitled Report"}
                          </h3>
                        </div>
                      </div>

                      <span className="note-index">
                        FILE //{" "}
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </span>
                    </div>

                    {/* TARGET */}

                    {note.target && (
                      <div className="note-content">
                        <strong>TARGET</strong>

                        <p>
                          {note.target}
                        </p>
                      </div>
                    )}

                    {/* FINDING */}

                    {note.finding && (
                      <div className="note-content">
                        <strong>FINDING</strong>

                        <p>
                          {note.finding}
                        </p>
                      </div>
                    )}

                    {/* CONTENT */}

                    <div className="note-content">
                      <p>
                        {note.content ||
                          "No intelligence data available."}
                      </p>
                    </div>

                    <div className="note-card-footer">
                      <div className="note-created">
                        LOGGED //{" "}
                        {formatDate(
                          note.createdAt ||
                            note.updatedAt
                        )}

                        <span>
                          {formatTime(
                            note.createdAt ||
                              note.updatedAt
                          )}
                        </span>
                      </div>

                      <span className="note-security">
                        ● SECURE
                      </span>

                      {note._id && (
                        <button
                          type="button"
                          className="note-delete-button"
                          onClick={() =>
                            handleDelete(
                              note._id
                            )
                          }
                        >
                          DELETE
                        </button>
                      )}
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </section>

        {/* ==================================================
            FOOTER
        ================================================== */}

        <footer className="notes-footer">
          <span>
            HACKSTRATUM SECURITY NETWORK
          </span>

          <span>
            INTELLIGENCE CHANNEL: SECURE
          </span>

          <span>
            STATUS: OPERATIONAL
          </span>
        </footer>
      </main>
    </div>
  );
}