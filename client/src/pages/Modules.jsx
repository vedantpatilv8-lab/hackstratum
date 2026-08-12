import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Modules = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchModules = async () => {
      try {
        setLoading(true);
        setError('');

        const res = await api.get('/modules');

        setModules(
          Array.isArray(res.data?.modules)
            ? res.data.modules
            : []
        );
      } catch (err) {
        console.error('Failed to load modules:', err);

        setError(
          err.response?.data?.message ||
            'Failed to establish training network.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  const categories = useMemo(() => {
    const values = modules
      .map((module) => module.category)
      .filter(Boolean);

    return ['all', ...new Set(values)];
  }, [modules]);

  const filteredModules = useMemo(() => {
    if (filter === 'all') return modules;

    return modules.filter(
      (module) => module.category === filter
    );
  }, [modules, filter]);

  const totalXP = modules.reduce(
    (sum, module) => sum + Number(module.totalXP || 0),
    0
  );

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
            SECURE LEARNING CHANNEL // ONLINE
          </div>
        </div>

        <Link
          to="/dashboard"
          className="training-back-button"
        >
          ← COMMAND CENTER
        </Link>

      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="training-hero">

        <div className="training-hero-content">

          <div className="hud-label">
            OPERATIVE TRAINING SYSTEM
          </div>

          <h1>
            TRAINING
            <span>ACADEMY</span>
          </h1>

          <p>
            Develop offensive and defensive cybersecurity
            skills through structured operations, knowledge
            checks and hands-on challenges.
          </p>

        </div>

        <div className="training-core">

          <div className="training-core-ring">
            <span>01</span>
          </div>

          <div className="training-core-label">
            TRAINING<br />
            NETWORK
          </div>

        </div>

      </section>

      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section className="training-overview">

        <div className="training-stat">

          <span className="training-stat-icon">
            ◈
          </span>

          <div>
            <div className="training-stat-label">
              TRAINING PATHS
            </div>

            <strong>
              {modules.length}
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
            ▣
          </span>

          <div>
            <div className="training-stat-label">
              TOPICS
            </div>

            <strong>
              {modules.reduce(
                (sum, module) =>
                  sum + (module.topics?.length || 0),
                0
              )}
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
              ONLINE
            </strong>
          </div>

        </div>

      </section>

      {/* =====================================================
          FILTERS
      ===================================================== */}

      <section className="training-filter-section">

        <div>

          <div className="hud-label">
            TRAINING DATABASE
          </div>

          <h2>
            AVAILABLE PATHS
          </h2>

        </div>

        <div className="training-filters">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              className={
                filter === category
                  ? 'training-filter active'
                  : 'training-filter'
              }
              onClick={() => setFilter(category)}
            >
              {category === 'all'
                ? 'ALL'
                : category
                    .replace(/-/g, ' ')
                    .toUpperCase()}
            </button>

          ))}

        </div>

      </section>

      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading && (

        <section className="training-loading">

          <div className="cyber-loader" />

          <div className="hud-label">
            INITIALIZING TRAINING NETWORK
          </div>

          <p>
            Loading available learning paths...
          </p>

        </section>

      )}

      {/* =====================================================
          ERROR
      ===================================================== */}

      {!loading && error && (

        <section className="training-error">

          <div className="hud-label">
            SYSTEM ERROR
          </div>

          <h2>
            TRAINING NETWORK OFFLINE
          </h2>

          <p>
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            RETRY CONNECTION
          </button>

        </section>

      )}

      {/* =====================================================
          EMPTY
      ===================================================== */}

      {!loading &&
        !error &&
        filteredModules.length === 0 && (

          <section className="training-empty">

            <div className="empty-icon">
              ∅
            </div>

            <div className="hud-label">
              NO TRAINING PATHS
            </div>

            <h2>
              TRAINING DATABASE EMPTY
            </h2>

            <p>
              No learning modules are currently available
              for this training channel.
            </p>

          </section>

        )}

      {/* =====================================================
          MODULE GRID
      ===================================================== */}

      {!loading &&
        !error &&
        filteredModules.length > 0 && (

          <section className="training-grid">

            {filteredModules.map((module, index) => {

              const topicCount =
                module.topics?.length || 0;

              const difficulty =
                module.difficulty?.toLowerCase() ||
                'beginner';

              return (

                <Link
                  key={module._id}
                  to={`/modules/${module._id}`}
                  className="training-module-card"
                >

                  {/* CARD NUMBER */}

                  <div className="training-card-number">
                    PATH {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* ICON */}

                  <div className="training-module-icon">
                    {module.icon || '🛡️'}
                  </div>

                  {/* META */}

                  <div className="training-module-meta">

                    <span className="training-category">
                      {module.category
                        ?.replace(/-/g, ' ')
                        .toUpperCase() ||
                        'CYBERSECURITY'}
                    </span>

                    <span
                      className={`badge badge-${
                        difficulty === 'beginner'
                          ? 'easy'
                          : difficulty
                      }`}
                    >
                      {module.difficulty ||
                        'BEGINNER'}
                    </span>

                  </div>

                  {/* TITLE */}

                  <h3>
                    {module.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="training-module-description">
                    {module.description ||
                      'Training path description unavailable.'}
                  </p>

                  {/* TOPIC PROGRESS */}

                  <div className="training-module-progress">

                    <div className="training-progress-header">

                      <span>
                        TRAINING MODULES
                      </span>

                      <strong>
                        {topicCount} TOPICS
                      </strong>

                    </div>

                    <div className="training-progress-bar">

                      <div
                        style={{
                          width:
                            topicCount > 0
                              ? '12%'
                              : '0%',
                        }}
                      />

                    </div>

                    <div className="training-progress-note">
                      PROGRESS WILL BE TRACKED
                      DURING TRAINING
                    </div>

                  </div>

                  {/* FOOTER */}

                  <div className="training-module-footer">

                    <div>

                      <span className="training-xp">
                        +{module.totalXP || 0} XP
                      </span>

                      <span className="training-reward">
                        AVAILABLE
                      </span>

                    </div>

                    <span className="training-enter">
                      ENTER PATH →
                    </span>

                  </div>

                </Link>

              );
            })}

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
          TRAINING CHANNEL: SECURE
        </span>

        <span>
          STATUS: OPERATIONAL
        </span>

      </footer>

    </div>
  );
};

export default Modules;