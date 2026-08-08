import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    api.get('/challenges').then((res) => setChallenges(res.data));
  }, []);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Top nav */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 32px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent)' }}>CyberVault</span>
          <Link to="/dashboard" style={{ color: 'var(--text-primary)' }}>Dashboard</Link>
          <Link to="/notes" style={{ color: 'var(--text-secondary)' }}>Bug Bounty Notes</Link>
          <Link to="/leaderboard" style={{ color: 'var(--text-secondary)' }}>Leaderboard</Link>
          <Link to="/upgrade" style={{ color: 'var(--warning)' }}>Upgrade to Pro</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" style={{ color: 'var(--text-secondary)' }}>Admin</Link>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{user?.username}</span>
          <button className="secondary" onClick={logout} style={{ padding: '8px 16px' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
        <h1 style={{ fontSize: 24, marginBottom: 24 }}>Welcome back, {user?.username}</h1>

        {/* Stat cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 36 }}>
          <div className="card">
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 6 }}>Total XP</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent)' }}>{user?.xp}</div>
          </div>
          <div className="card">
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 6 }}>Level</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{user?.level}</div>
          </div>
          <div className="card">
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 6 }}>Challenges Available</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{challenges.length}</div>
          </div>
        </div>

        <h2 style={{ fontSize: 18, marginBottom: 16 }}>Challenges</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {challenges.map((c) => (
            <Link
              key={c._id}
              to={`/challenges/${c._id}`}
              className="card"
              style={{ display: 'block', color: 'var(--text-primary)', textDecoration: 'none' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{c.title}</span>
                <span className={`badge badge-${c.difficulty}`}>{c.difficulty}</span>
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 8 }}>
                {c.category.replace('-', ' ')}
              </div>
              <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 14 }}>{c.points} pts</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;