import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { useAuth } from "./hooks/useAuth";

// ============================================================
// AUTH PAGES
// ============================================================

import Login from "./pages/Login";
import Register from "./pages/Register";

// ============================================================
// MAIN PAGES
// ============================================================

import DashBoard from "./pages/DashBoard";
import Quizzes from "./pages/Quizzes";
import Challenges from "./pages/Challenges";
import ChallengeDetail from "./pages/ChallengeDetail";
import Modules from "./pages/Modules";
import ModuleDetail from "./pages/ModuleDetail";
import Leaderboard from "./pages/Leaderboard";
import Notes from "./pages/Notes";
import Labs from "./pages/Labs";
import LabDetail from "./pages/LabDetail";
import StudyZone from "./pages/StudyZone";
import StudyMaterial from "./pages/StudyMaterial";

// ============================================================
// OPTIONAL / LEVEL PAGE
// ============================================================

import Level from "./pages/LevelQuiz";

// ============================================================
// PROTECTED ROUTE
// ============================================================

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Do not redirect while authentication is being restored.
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#02040a",
          color: "#00eaff",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "4px",
              marginBottom: "16px",
            }}
          >
            HACKSTRATUM
          </div>

          <div
            style={{
              fontSize: "10px",
              letterSpacing: "2px",
              opacity: 0.65,
            }}
          >
            RESTORING SECURE SESSION...
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ============================================================
// PUBLIC ROUTE
// ============================================================

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#02040a",
          color: "#00eaff",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "40px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "4px",
              marginBottom: "16px",
            }}
          >
            HACKSTRATUM
          </div>

          <div
            style={{
              fontSize: "10px",
              letterSpacing: "2px",
              opacity: 0.65,
            }}
          >
            INITIALIZING...
          </div>
        </div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// ============================================================
// NOT FOUND
// ============================================================

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#02040a",
        color: "#e8f7ff",
        fontFamily: "Inter, Arial, sans-serif",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "min(600px, 100%)",
          textAlign: "center",
          padding: "50px 30px",
          border: "1px solid rgba(0,234,255,.18)",
          background: "rgba(5,10,20,.75)",
        }}
      >
        <div
          style={{
            color: "#00eaff",
            fontSize: "11px",
            letterSpacing: "4px",
            marginBottom: "20px",
          }}
        >
          HACKSTRATUM // 404
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "42px",
            letterSpacing: "3px",
          }}
        >
          ROUTE NOT FOUND
        </h1>

        <p
          style={{
            color: "#71838d",
            marginTop: "18px",
          }}
        >
          The requested security channel does not exist.
        </p>

        <a
          href="/dashboard"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 22px",
            border: "1px solid #00eaff",
            color: "#00eaff",
            textDecoration: "none",
            letterSpacing: "2px",
            fontSize: "10px",
          }}
        >
          RETURN TO COMMAND CENTER
        </a>
      </div>
    </div>
  );
}

// ============================================================
// APP
// IMPORTANT:
// Only App is exported from this file.
// ============================================================

export default function App() {
  return (
    <Routes>

      {/* ======================================================
          PUBLIC
      ====================================================== */}

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* ======================================================
          PROTECTED
      ====================================================== */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashBoard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/quizzes"
        element={
          <ProtectedRoute>
            <Quizzes />
          </ProtectedRoute>
        }
      />

      <Route
        path="/challenges"
        element={
          <ProtectedRoute>
            <Challenges />
          </ProtectedRoute>
        }
      />

      {/* ------------------------------------------------------
          FIX: this route was missing, which caused
          /challenges/:id to fall through to the 404 page.
      ------------------------------------------------------ */}

      <Route
        path="/challenges/:id"
        element={
          <ProtectedRoute>
            <ChallengeDetail />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modules"
        element={
          <ProtectedRoute>
            <Modules />
          </ProtectedRoute>
        }
      />

      <Route
        path="/modules/:id"
        element={
          <ProtectedRoute>
            <ModuleDetail />
          </ProtectedRoute>
        }
      />

      {/* ======================================================
          MODULE TOPIC / LEVEL

          NOTE: the second param is named :topicId here.
          LevelQuiz.jsx must destructure `topicId` from
          useParams() (not `topicSlug`) or it will always
          be undefined.
      ====================================================== */}

      <Route
        path="/modules/:moduleId/topics/:topicId/levels/:levelNumber"
        element={
          <ProtectedRoute>
            <Level />
          </ProtectedRoute>
        }
      />

      {/* ======================================================
          LABS

          FIX: both routes were missing entirely, which caused
          /labs and /labs/:id to fall through to the 404 page.
          Labs.jsx links each card to `/labs/${lab._id}`, so
          LabDetail needs its own route too.
      ====================================================== */}

      <Route
        path="/labs"
        element={
          <ProtectedRoute>
            <Labs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/labs/:id"
        element={
          <ProtectedRoute>
            <LabDetail />
          </ProtectedRoute>
        }
      />

      {/* ======================================================
          LEADERBOARD
      ====================================================== */}

      <Route
        path="/leaderboard"
        element={
          <ProtectedRoute>
            <Leaderboard />
          </ProtectedRoute>
        }
      />

      {/* ======================================================
          NOTES
      ====================================================== */}

      <Route
        path="/notes"
        element={
          <ProtectedRoute>
            <Notes />
          </ProtectedRoute>
        }
      />

      {/* ======================================================
          ROOT
      ====================================================== */}


<Route
  path="/study-zone"
  element={<StudyZone />}
/>

<Route
  path="/study-zone/:slug"
  element={<StudyMaterial />}
/>


      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      {/* ======================================================
          404
      ====================================================== */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}