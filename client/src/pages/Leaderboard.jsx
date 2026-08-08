import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/challenges/leaderboard/top').then((res) => setUsers(res.data));
  }, []);

  const medalColor = (rank) => {
    if (rank === 0) return '#fbbf24';
    if (rank === 1) return '#cbd5e1';
    if (rank === 2) return '#d97706';
    return 'var(--text-secondary)';
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/dashboard">Back to Dashboard</Link>
      <h1 style={{ fontSize: 22, margin: '16px 0 24px' }}>Leaderboard</h1>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {users.map((u, i) => (
          <div
            key={u._id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '14px 20px',
              borderBottom: i < users.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <span style={{ width: 28, fontWeight: 700, color: medalColor(i), fontSize: 16 }}>
              Rank {i + 1}
            </span>
            <span style={{ flex: 1, fontWeight: 600 }}>{u.username}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              Lvl {u.level}
            </span>
            <span style={{ color: 'var(--accent)', fontWeight: 700, minWidth: 70, textAlign: 'right' }}>
              {u.xp} XP
            </span>
          </div>
        ))}
        {users.length === 0 && (
          <p style={{ padding: 20, color: 'var(--text-secondary)' }}>No users yet.</p>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;