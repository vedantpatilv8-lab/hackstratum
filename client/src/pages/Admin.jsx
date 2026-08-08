import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Admin = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '', slug: '', description: '', category: 'sql-injection',
    difficulty: 'easy', points: 100, flag: '', hints: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (user?.role !== 'admin') {
    return (
      <div style={{ padding: 32, textAlign: 'center' }}>
        <p style={{ color: 'var(--danger)' }}>Access denied. Admins only.</p>
        <Link to="/dashboard">&larr; Back to Dashboard</Link>
      </div>
    );
  }

  const inputStyle = { width: '100%', padding: '10px 12px', marginBottom: 10 };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const payload = {
        ...form,
        points: Number(form.points),
        hints: form.hints ? form.hints.split(',').map((h) => h.trim()) : [],
      };
      const res = await api.post('/admin/challenges', payload);
      setMessage(`Challenge "${res.data.title}" created successfully.`);
      setForm({ title: '', slug: '', description: '', category: 'sql-injection', difficulty: 'easy', points: 100, flag: '', hints: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create challenge');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/dashboard">&larr; Back to Dashboard</Link>
      <h1 style={{ fontSize: 22, margin: '16px 0 24px' }}>Admin: Create Challenge</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required style={inputStyle} />
          <input name="slug" placeholder="slug-like-this" value={form.slug} onChange={handleChange} required style={inputStyle} />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required style={{ ...inputStyle, minHeight: 80 }} />
          <select name="category" value={form.category} onChange={handleChange} style={inputStyle}>
            <option value="sql-injection">SQL Injection</option>
            <option value="xss">XSS</option>
            <option value="auth-flaws">Auth Flaws</option>
            <option value="linux">Linux</option>
            <option value="networking">Networking</option>
            <option value="cryptography">Cryptography</option>
          </select>
          <select name="difficulty" value={form.difficulty} onChange={handleChange} style={inputStyle}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
            <option value="insane">Insane</option>
          </select>
          <input name="points" type="number" placeholder="Points" value={form.points} onChange={handleChange} required style={inputStyle} />
          <input name="flag" placeholder="Flag (e.g. CTF{answer})" value={form.flag} onChange={handleChange} required style={inputStyle} />
          <input name="hints" placeholder="Hints, comma-separated" value={form.hints} onChange={handleChange} style={inputStyle} />
          <button type="submit" style={{ padding: '10px 20px', width: '100%' }}>Create Challenge</button>
        </form>
        {message && <p style={{ color: 'var(--success)', marginTop: 12 }}>{message}</p>}
        {error && <p style={{ color: 'var(--danger)', marginTop: 12 }}>{error}</p>}
      </div>
    </div>
  );
};

export default Admin;