import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const ChallengeDetail = () => {
  const { id } = useParams();
  const [challenge, setChallenge] = useState(null);
  const [flag, setFlag] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/challenges/${id}`).then((res) => setChallenge(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    try {
      const res = await api.post(`/challenges/${id}/submit`, { flag });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
    }
  };

  if (!challenge) return <p style={{ padding: 24, color: 'var(--text-secondary)' }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/dashboard">&larr; Back to Dashboard</Link>

      <div className="card" style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
          <h1 style={{ fontSize: 22, margin: 0 }}>{challenge.title}</h1>
          <span className={`badge badge-${challenge.difficulty}`}>{challenge.difficulty}</span>
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
          {challenge.category.replace('-', ' ')} · <span style={{ color: 'var(--accent)' }}>{challenge.points} pts</span>
        </div>
        <p style={{ lineHeight: 1.6 }}>{challenge.description}</p>

        {challenge.hints?.length > 0 && (
          <details style={{ margin: '16px 0', color: 'var(--text-secondary)' }}>
            <summary style={{ cursor: 'pointer', color: 'var(--accent)' }}>Show hints</summary>
            <ul style={{ marginTop: 8 }}>
              {challenge.hints.map((h, i) => (
                <li key={i} style={{ marginBottom: 4 }}>{h}</li>
              ))}
            </ul>
          </details>
        )}

        <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
          <input
            type="text"
            placeholder="CTF{...}"
            value={flag}
            onChange={(e) => setFlag(e.target.value)}
            required
            style={{ width: '100%', padding: '10px 12px', marginBottom: 10 }}
          />
          <button type="submit" style={{ padding: '10px 20px' }}>
            Submit Flag
          </button>
        </form>

        {error && <p style={{ color: 'var(--danger)', marginTop: 12 }}>{error}</p>}
        {result && (
          <p style={{ color: result.correct ? 'var(--success)' : 'var(--danger)', marginTop: 12, fontWeight: 600 }}>
            {result.message} {result.correct && `(+${result.pointsEarned} XP)`}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChallengeDetail;