import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const COMMANDS = {
  help: [
    "HACKSTRATUM SIMULATED TERMINAL",
    "help                 show commands",
    "clear                clear terminal",
    "pwd                  show working directory",
    "whoami               show operator",
    "ls                   list simulated files",
    "uname -a             show simulated kernel",
    "ip addr              inspect interfaces",
    "ss -tuln             inspect services",
    "nmap -sV TARGET      run simulated service scan",
    "curl -I URL          inspect simulated HTTP headers",
    "cat FILE             read simulated evidence",
    "grep WORD FILE       search simulated evidence",
    "chmod MODE FILE      practice permissions",
  ],
};

const TOOL_CATALOG = [
  ["NMAP", "RECON", "◎", "nmap -sV 10.10.10.20", "cyan"],
  ["CURL", "WEB", "⌁", "curl -I http://target.local", "blue"],
  ["WHOAMI", "LINUX", "◈", "whoami", "violet"],
  ["SS", "NETWORK", "⌘", "ss -tuln", "green"],
  ["GREP", "FORENSICS", "⌕", "grep failed auth.log", "amber"],
  ["CHMOD", "LINUX", "▣", "chmod 744 secret.txt", "red"],
];

const getCategoryIcon = (category) => {
  const value = String(category || "").toLowerCase();

  if (value.includes("linux")) return "🐧";
  if (value.includes("web")) return "◉";
  if (value.includes("crypto")) return "🔐";
  if (value.includes("network")) return "⌁";
  if (value.includes("blue")) return "🛡";
  if (value.includes("red")) return "☠";

  return "◈";
};

const getDifficulty = (value) => {
  const key = String(value || "easy").toLowerCase();

  return (
    {
      easy: {
        label: "EASY",
        rank: "C",
        className: "rank-c",
      },

      medium: {
        label: "MEDIUM",
        rank: "B",
        className: "rank-b",
      },

      hard: {
        label: "HARD",
        rank: "A",
        className: "rank-a",
      },

      insane: {
        label: "INSANE",
        rank: "S",
        className: "rank-s",
      },
    }[key] || {
      label: "EASY",
      rank: "C",
      className: "rank-c",
    }
  );
};

const terminalLine = (type, text) => ({
  id: `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`,
  type,
  text,
});

function simulate(command) {
  const raw = String(command || "").trim();
  const cmd = raw.toLowerCase();

  const files = {
    "secret.txt":
      "-rwxr--r-- 1 analyst analyst 42 secret.txt",

    "/home/analyst/secret.txt":
      "-rwxr--r-- 1 analyst analyst 42 secret.txt",

    "auth.log":
      "10:31:01 LOGIN FAILED user=admin ip=10.10.10.5\n" +
      "10:31:02 LOGIN FAILED user=admin ip=10.10.10.5\n" +
      "10:31:03 LOGIN FAILED user=admin ip=10.10.10.5",

    "/home/analyst/auth.log":
      "10:31:01 LOGIN FAILED user=admin ip=10.10.10.5\n" +
      "10:31:02 LOGIN FAILED user=admin ip=10.10.10.5\n" +
      "10:31:03 LOGIN FAILED user=admin ip=10.10.10.5",

    "readme.txt":
      "HACKSTRATUM TRAINING ENVIRONMENT\n" +
      "All commands are simulated.",
  };

  if (!raw) {
    return {
      lines: [],
    };
  }

  if (cmd === "clear") {
    return {
      clear: true,
      lines: [],
    };
  }

  if (cmd === "help") {
    return {
      lines: COMMANDS.help,
    };
  }

  if (cmd === "pwd") {
    return {
      lines: ["/home/analyst"],
    };
  }

  if (cmd === "whoami") {
    return {
      lines: [
        "analyst",
        "ROLE: SECURITY TRAINEE",
      ],
    };
  }

  if (cmd === "uname -a") {
    return {
      lines: [
        "Linux hackstratum 6.8.0-training x86_64 GNU/Linux",
        "TRAINING KERNEL // SIMULATED",
      ],
    };
  }

  if (cmd === "ls" || cmd === "ls -la") {
    return {
      lines: [
        "total 24",
        "drwxr-xr-x 2 analyst analyst 4096 lab",
        "-rwxr--r-- 1 analyst analyst   42 secret.txt",
        "-rw-r--r-- 1 analyst analyst  284 auth.log",
        "-rw-r--r-- 1 analyst analyst  112 readme.txt",
      ],
    };
  }

  if (cmd === "ip addr" || cmd === "ip a") {
    return {
      lines: [
        "1: lo: <LOOPBACK,UP>",
        "2: eth0: <BROADCAST,RUNNING>",
        "    inet 10.10.10.20/24",
      ],
    };
  }

  if (cmd === "ss -tuln") {
    return {
      lines: [
        "Netid State Local Address:Port",
        "tcp LISTEN 0.0.0.0:22",
        "tcp LISTEN 0.0.0.0:80",
      ],
    };
  }

  if (cmd.startsWith("nmap")) {
    return {
      lines: [
        "Starting Nmap 7.94 // HACKSTRATUM SIMULATION",
        "22/tcp open ssh OpenSSH",
        "80/tcp open http HackStratum",
        "SCAN COMPLETE // NO REAL NETWORK TRAFFIC",
      ],
    };
  }

  if (cmd.startsWith("curl")) {
    return {
      lines: [
        "HTTP/1.1 200 OK",
        "Server: HackStratum",
        "Content-Type: text/html",
        "X-Training: simulated",
      ],
    };
  }

  if (cmd.startsWith("cat ")) {
    const key = raw.slice(4).trim();

    return {
      lines: files[key]
        ? files[key].split("\n")
        : [`cat: ${key}: No such simulated file`],
    };
  }

  if (cmd.startsWith("grep ")) {
    const parts = raw.split(/\s+/);

    const word = parts[1] || "";
    const file = parts.slice(2).join(" ") || "auth.log";

    const content = files[file] || "";

    const matches = content
      .split("\n")
      .filter((line) =>
        line.toLowerCase().includes(word.toLowerCase())
      );

    return {
      lines: matches.length
        ? matches
        : ["No matching evidence found."],
    };
  }

  if (cmd.startsWith("chmod ")) {
    return {
      lines: [
        "Permission exercise accepted.",
        "744 = rwx r-- r--",
        "Owner: read/write/execute",
        "Group: read",
        "Others: read",
      ],
    };
  }

  return {
    lines: [
      "Command not recognized.",
      "Use `help` to view the supported command set.",
    ],
  };
}

export default function LabDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const terminalRef = useRef(null);
  const inputRef = useRef(null);
  const toastTimer = useRef(null);

  const [lab, setLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [command, setCommand] = useState("");

  const [terminalLines, setTerminalLines] = useState([
    terminalLine(
      "system",
      "HACKSTRATUM SECURE TRAINING ENVIRONMENT"
    ),
    terminalLine(
      "system",
      "Type `help` to begin."
    ),
  ]);

  const [selectedTool, setSelectedTool] = useState("");
  const [hintIndex, setHintIndex] = useState(-1);

  const [submitted, setSubmitted] = useState(false);
  const [flag, setFlag] = useState("");

  const [toast, setToast] = useState(null);

  const [evidence, setEvidence] = useState([]);

  const [xp, setXp] = useState(0);

  /*
  |--------------------------------------------------------------------------
  | LOAD LAB
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    let cancelled = false;

    const loadLab = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/labs/${id}`);

        if (cancelled) {
          return;
        }

        const payload =
          response.data?.lab ||
          response.data?.data ||
          response.data;

        if (!payload) {
          setLab(null);
          setError("Lab not found.");
          return;
        }

        setLab(payload);
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              "Unable to establish lab environment."
          );

          setLab(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadLab();

    return () => {
      cancelled = true;
    };
  }, [id]);

  /*
  |--------------------------------------------------------------------------
  | TERMINAL AUTO SCROLL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!terminalRef.current) {
      return;
    }

    terminalRef.current.scrollTop =
      terminalRef.current.scrollHeight;
  }, [terminalLines]);

  /*
  |--------------------------------------------------------------------------
  | CLEANUP
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | LAB META
  |--------------------------------------------------------------------------
  */

  const meta = getDifficulty(lab?.difficulty);

  const hints = Array.isArray(lab?.hints)
    ? lab.hints
    : [];

  const maxPoints = Number(lab?.points || 500);

  const progress = submitted
    ? 100
    : Math.min(
        92,
        20 +
          evidence.length * 15 +
          (xp > 0 ? 15 : 0)
      );

  /*
  |--------------------------------------------------------------------------
  | TOAST
  |--------------------------------------------------------------------------
  */

  const notify = (message, type = "info") => {
    setToast({
      message,
      type,
    });

    window.clearTimeout(toastTimer.current);

    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  /*
  |--------------------------------------------------------------------------
  | TERMINAL
  |--------------------------------------------------------------------------
  */

  const appendLines = (type, lines) => {
    if (!Array.isArray(lines) || !lines.length) {
      return;
    }

    setTerminalLines((previous) => [
      ...previous,
      ...lines.map((text) =>
        terminalLine(type, text)
      ),
    ]);
  };

  const runCommand = (event) => {
    event.preventDefault();

    const raw = command.trim();

    if (!raw) {
      return;
    }

    appendLines("input", [`$ ${raw}`]);

    const result = simulate(raw);

    if (result.clear) {
      setTerminalLines([]);
      setCommand("");
      return;
    }

    appendLines(
      "output",
      result.lines || []
    );

    if (result.lines?.length) {
      setXp((current) =>
        Math.min(
          maxPoints,
          current + 5
        )
      );
    }

    const lowerCommand = raw.toLowerCase();

    if (lowerCommand.startsWith("nmap")) {
      setEvidence((previous) => {
        if (
          previous.some(
            (item) =>
              item.title === "NETWORK SCAN"
          )
        ) {
          return previous;
        }

        return [
          ...previous,
          {
            title: "NETWORK SCAN",
            text: "Service enumeration completed.",
          },
        ];
      });
    }

    if (lowerCommand.startsWith("curl")) {
      setEvidence((previous) => {
        if (
          previous.some(
            (item) =>
              item.title === "HTTP RESPONSE"
          )
        ) {
          return previous;
        }

        return [
          ...previous,
          {
            title: "HTTP RESPONSE",
            text: "Successful HTTP response observed.",
          },
        ];
      });
    }

    if (lowerCommand.startsWith("grep")) {
      setEvidence((previous) => {
        if (
          previous.some(
            (item) =>
              item.title === "LOG EVIDENCE"
          )
        ) {
          return previous;
        }

        return [
          ...previous,
          {
            title: "LOG EVIDENCE",
            text: "Authentication log evidence discovered.",
          },
        ];
      });
    }

    setCommand("");
  };

  /*
  |--------------------------------------------------------------------------
  | TOOL LAUNCH
  |--------------------------------------------------------------------------
  */

  const launchTool = (tool) => {
    setSelectedTool(tool[0]);
    setCommand(tool[3]);

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);

    notify(
      `${tool[0]} MODULE ARMED`,
      "success"
    );
  };

  /*
  |--------------------------------------------------------------------------
  | SUBMIT FLAG
  |--------------------------------------------------------------------------
  */

  const submitLab = async (event) => {
    event.preventDefault();

    const value = flag.trim();

    if (!value) {
      notify(
        "ENTER A FLAG FIRST",
        "error"
      );

      return;
    }

    try {
      const response = await api.post(
        `/labs/${id}/submit`,
        {
          flag: value,
        }
      );

      const data = response.data || {};

      const correct =
        data.correct === true ||
        data.isCorrect === true ||
        (
          data.success === true &&
          data.message !== "FLAG REJECTED"
        );

      if (!correct) {
        notify(
          data.message ||
            "FLAG REJECTED",
          "error"
        );

        return;
      }

      const earned =
        Number(
          data.xpEarned ??
            data.xp?.earned ??
            lab?.points ??
            0
        );

      setSubmitted(true);
      setXp(earned);

      setFlag("");

      notify(
        "MISSION COMPLETE // XP AWARDED",
        "success"
      );
    } catch (err) {
      notify(
        err.response?.data?.message ||
          "Submission failed.",
        "error"
      );
    }
  };

  /*
  |--------------------------------------------------------------------------
  | HINT
  |--------------------------------------------------------------------------
  */

  const revealHint = (index) => {
    const hint = hints[index];

    if (!hint) {
      return;
    }

    setHintIndex(index);

    notify(
      `HINT ${index + 1} UNLOCKED // -${
        hint.cost || 0
      } XP`,
      "info"
    );
  };

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <div className="cv-lab cv-loading-screen">
        <div className="cv-noise" />

        <div className="cv-loader-orbit">
          <div className="cv-loader-ring" />
          <div className="cv-loader-ring ring-b" />
          <div className="cv-loader-ring ring-c" />

          <div className="cv-loader-core">
            CV
          </div>
        </div>

        <div className="cv-loader-title">
          INITIALIZING LAB
        </div>

        <div className="cv-loader-status">
          ESTABLISHING SECURE TRAINING SESSION
        </div>

        <div className="cv-loader-bar">
          <span />
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | ERROR
  |--------------------------------------------------------------------------
  */

  if (error || !lab) {
    return (
      <div className="cv-lab cv-error-screen">
        <div className="cv-error-panel">
          <div className="cv-kicker">
            SYSTEM ERROR
          </div>

          <div className="cv-error-code">
            LAB OFFLINE
          </div>

          <p>
            {error || "Lab not found."}
          </p>

          <button
            type="button"
            className="cv-btn cv-btn-primary"
            onClick={() => navigate("/labs")}
          >
            RETURN TO LABS
          </button>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | MAIN UI
  |--------------------------------------------------------------------------
  */

  return (
    <div
      className={`cv-lab ${meta.className} ${
        submitted ? "is-complete" : ""
      }`}
    >
      <div className="cv-noise" />
      <div className="cv-grid-floor" />
      <div className="cv-scanline" />
      <div className="cv-vignette" />

      {toast && (
        <div
          className={`cv-toast ${toast.type}`}
        >
          {toast.message}
        </div>
      )}

      <main className="cv-shell">

        {/* NAV */}

        <header className="cv-nav">
          <Link
            to="/labs"
            className="cv-nav-link"
          >
            ← LAB MATRIX
          </Link>

          <div className="cv-brand">
            HACKSTRATUM // DIGITAL RANGE
          </div>

          <span
            className={`cv-rank ${meta.className}`}
          >
            RANK {meta.rank}
          </span>
        </header>

        {/* HERO */}

        <section className="cv-hero">
          <div className="cv-hero-grid">
            <div>
              <div className="cv-kicker">
                {getCategoryIcon(
                  lab.category
                )}{" "}
                {String(
                  lab.category ||
                    "GENERAL"
                ).toUpperCase()}{" "}
                // LIVE SIMULATION
              </div>

              <h1 className="cv-title">
                {lab.title}
              </h1>

              <p className="cv-description">
                {lab.description}
              </p>

              <div className="cv-stat-row">
                <span>
                  DIFFICULTY{" "}
                  <b>{meta.label}</b>
                </span>

                <span>
                  REWARD{" "}
                  <b>
                    +{lab.points || 0} XP
                  </b>
                </span>

                <span>
                  STATUS{" "}
                  <b
                    className={
                      submitted
                        ? "status-complete"
                        : "status-online"
                    }
                  >
                    {submitted
                      ? "COMPLETE"
                      : "ONLINE"}
                  </b>
                </span>
              </div>
            </div>

            <div
              className={`cv-rank-core ${meta.className}`}
            >
              <div className="cv-rank-ring" />
              <div className="cv-rank-ring ring-two" />

              <strong>
                {meta.rank}
              </strong>

              <small>
                S-RANK CORE
              </small>
            </div>
          </div>

          <div className="cv-progress-shell">
            <div className="cv-progress-head">
              <span>
                MISSION SYNCHRONIZATION
              </span>

              <b>{progress}%</b>
            </div>

            <div className="cv-progress-track">
              <span
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        </section>

        {/* OBJECTIVE */}

        <section className="cv-objective-grid">
          <article className="cv-glass cv-objective-card">
            <div className="cv-section-index">
              01
            </div>

            <div>
              <div className="cv-kicker">
                PRIMARY OBJECTIVE
              </div>

              <h2>
                {lab.objective ||
                  "Complete the laboratory objective."}
              </h2>

              <p className="cv-muted">
                Use the simulated tools below.
                This environment does not execute
                commands on real systems.
              </p>
            </div>

            <div className="cv-objective-seal">
              TARGET
              <br />
              LOCKED
            </div>
          </article>

          <article className="cv-glass cv-alert-card">
            <div className="cv-alert-header">
              <span>
                ENVIRONMENT
              </span>

              <b className="cv-live">
                LIVE
              </b>
            </div>

            <div className="cv-alert-meter">
              <span
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="cv-muted">
              SIMULATED // SAFE // ISOLATED
            </div>
          </article>
        </section>

        {/* TOOLS */}

        <section className="cv-panel">
          <div className="cv-panel-title">
            <div>
              <div className="cv-kicker">
                02 // TOOL ARSENAL
              </div>

              <h2>
                TACTICAL MODULES
              </h2>
            </div>

            <span className="cv-muted">
              {selectedTool
                ? `${selectedTool} ARMED`
                : "SELECT A MODULE"}
            </span>
          </div>

          <div className="cv-tool-grid">
            {TOOL_CATALOG.map((tool) => (
              <button
                type="button"
                key={tool[0]}
                className={`cv-tool-card ${
                  tool[4]
                } ${
                  selectedTool ===
                  tool[0]
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  launchTool(tool)
                }
              >
                <span className="cv-tool-icon">
                  {tool[2]}
                </span>

                <span className="cv-tool-name">
                  {tool[0]}
                </span>

                <span className="cv-tool-group">
                  {tool[1]}
                </span>

                <span className="cv-tool-desc">
                  {tool[0] === "NMAP"
                    ? "Service discovery simulator"
                    : tool[0] === "CURL"
                      ? "HTTP inspection simulator"
                      : tool[0] === "GREP"
                        ? "Evidence search simulator"
                        : "Cybersecurity training module"}
                </span>

                <span className="cv-tool-arrow">
                  ↗
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* TERMINAL */}

        <section className="cv-terminal-panel cv-glass">
          <div className="cv-terminal-head">
            <div>
              <span className="cv-terminal-dot" />
              <span>
                HACKSTRATUM TERMINAL
              </span>
            </div>

            <button
              type="button"
              className="cv-mini-btn"
              onClick={() =>
                setTerminalLines([])
              }
            >
              CLEAR
            </button>
          </div>

          <div
            ref={terminalRef}
            className="cv-terminal"
          >
            {terminalLines.map(
              (item) => (
                <div
                  key={item.id}
                  className={`cv-terminal-line ${item.type}`}
                >
                  {item.text}
                </div>
              )
            )}
          </div>

          <form
            className="cv-terminal-input"
            onSubmit={runCommand}
          >
            <span>
              analyst@hackstratum:~$
            </span>

            <input
              ref={inputRef}
              value={command}
              onChange={(event) =>
                setCommand(
                  event.target.value
                )
              }
              placeholder="enter simulated command..."
              autoComplete="off"
            />

            <button
              className="cv-btn cv-btn-primary"
              type="submit"
            >
              EXECUTE
            </button>
          </form>
        </section>

        {/* HINTS + EVIDENCE */}

        <section className="cv-lower-grid">

          <article className="cv-glass cv-hints-card">
            <div className="cv-panel-title">
              <div>
                <div className="cv-kicker">
                  03 // INTEL
                </div>

                <h2>
                  HINT CACHE
                </h2>
              </div>
            </div>

            <div className="cv-hints-list">
              {hints.length ? (
                hints.map(
                  (hint, index) => (
                    <div
                      className="cv-hint"
                      key={
                        hint._id ||
                        index
                      }
                    >
                      <div>
                        <strong>
                          HINT{" "}
                          {index + 1}
                        </strong>

                        <span>
                          {hint.cost ||
                            0}{" "}
                          XP
                        </span>
                      </div>

                      {hintIndex ===
                      index ? (
                        <p>
                          {hint.text ||
                            hint.description}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            revealHint(
                              index
                            )
                          }
                        >
                          UNLOCK INTEL
                        </button>
                      )}
                    </div>
                  )
                )
              ) : (
                <p className="cv-muted">
                  No hints available.
                </p>
              )}
            </div>
          </article>

          <article className="cv-glass cv-evidence-card">
            <div className="cv-panel-title">
              <div>
                <div className="cv-kicker">
                  04 // EVIDENCE
                </div>

                <h2>
                  DISCOVERIES
                </h2>
              </div>
            </div>

            {evidence.length ? (
              evidence.map(
                (item) => (
                  <div
                    className="cv-evidence"
                    key={item.title}
                  >
                    <b>
                      {item.title}
                    </b>

                    <span>
                      {item.text}
                    </span>
                  </div>
                )
              )
            ) : (
              <p className="cv-muted">
                Run tools to populate
                the evidence board.
              </p>
            )}
          </article>

        </section>

        {/* FLAG */}

        <section
          className={`cv-submit-card cv-glass ${
            submitted
              ? "complete"
              : ""
          }`}
        >
          <div>
            <div className="cv-kicker">
              05 // EXTRACTION
            </div>

            <h2>
              {submitted
                ? "MISSION VERIFIED"
                : "CAPTURE THE FLAG"}
            </h2>

            <p className="cv-muted">
              {submitted
                ? `Reward secured: +${xp} XP`
                : "Submit the lab flag returned by your investigation."}
            </p>
          </div>

          {!submitted && (
            <form
              onSubmit={submitLab}
              className="cv-flag-form"
            >
              <input
                value={flag}
                onChange={(event) =>
                  setFlag(
                    event.target.value
                  )
                }
                placeholder="CTF{...}"
                autoComplete="off"
              />

              <button
                className="cv-btn cv-btn-primary"
                type="submit"
              >
                SUBMIT FLAG
              </button>
            </form>
          )}
        </section>

        {/* FOOTER */}

        <footer className="cv-footer">
          <span>
            HACKSTRATUM SECURITY NETWORK
          </span>

          <span>
            SIMULATION MODE // NO REAL TARGETS
          </span>

          <span>
            SESSION SECURE
          </span>
        </footer>

      </main>
    </div>
  );
}