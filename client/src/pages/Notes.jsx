import { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const severityColors = {
  info: '#38bdf8',
  low: '#4ade80',
  medium: '#fbbf24',
  high: '#fb923c',
  critical: '#f87171',
};

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({
    target: '', finding: '', severity: 'low', status: 'draft', evidence: '', notes: '',
  });
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);

  const loadNotes = () => {
    api.get('/notes').then((res) => setNotes(res.data));
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ target: '', finding: '', severity: 'low', status: 'draft', evidence: '', notes: '' });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await api.put(`/notes/${editingId}`, form);
      } else {
        await api.post('/notes', form);
      }
      resetForm();
      loadNotes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save note');
    }
  };

  const handleEdit = (note) => {
    setForm({
      target: note.target,
      finding: note.finding,
      severity: note.severity,
      status: note.status,
      evidence: note.evidence || '',
      notes: note.notes || '',
    });
    setEditingId(note._id);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this note?')) return;
    await api.delete(`/notes/${id}`);
    loadNotes();
  };

  const inputStyle = { width: '100%', padding: '10px 12px', marginBottom: 10 };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/dashboard">&larr; Back to Dashboard</Link>
      <h1 style={{ fontSize: 22, margin: '16px 0 24px' }}>Bug Bounty Notes</h1>

      <div className="card" style={{ marginBottom: 32 }}>
        <h3 style={{ marginTop: 0 }}>{editingId ? 'Edit Note' : 'New Note'}</h3>
        <form onSubmit={handleSubmit}>
          <input name="target" placeholder="Target (e.g. example.com)" value={form.target} onChange={handleChange} required style={inputStyle} />
          <textarea name="finding" placeholder="Finding / vulnerability description" value={form.finding} onChange={handleChange} required style={{ ...inputStyle, minHeight: 60 }} />
          <div style={{ display: 'flex', gap: 10 }}>
            <select name="severity" value={form.severity} onChange={handleChange} style={{ ...inputStyle, flex: 1 }}>
              <option value="info">Info</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
            <select name="status" value={form.status} onChange={handleChange} style={{ ...inputStyle, flex: 1 }}>
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
              <option value="triaged">Triaged</option>
              <option value="accepted">Accepted</option>
              <option value="duplicate">Duplicate</option>
              <option value="rejected">Rejected</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <textarea name="evidence" placeholder="Evidence (links, PoC steps)" value={form.evidence} onChange={handleChange} style={{ ...inputStyle, minHeight: 50 }} />
          <textarea name="notes" placeholder="Additional notes" value={form.notes} onChange={handleChange} style={{ ...inputStyle, minHeight: 50 }} />
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
          <button type="submit" style={{ padding: '10px 20px', marginRight: 8 }}>
            {editingId ? 'Update Note' : 'Add Note'}
          </button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm} style={{ padding: '10px 20px' }}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <h3 style={{ marginBottom: 12 }}>Your Notes ({notes.length})</h3>
      {notes.map((note) => (
        <div key={note._id} className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <strong style={{ fontSize: 15 }}>{note.target}</strong>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ color: severityColors[note.severity], fontSize: 12, fontWeight: 700, textTransform: 'uppercase' }}>
                {note.severity}
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: 12, textTransform: 'uppercase' }}>
                {note.status}
              </span>
            </div>
          </div>
          <p style={{ margin: '8px 0', color: 'var(--text-primary)' }}>{note.finding}</p>
          {note.evidence && <p style={{ margin: '4px 0', fontSize: 14, color: 'var(--text-secondary)' }}><em>Evidence:</em> {note.evidence}</p>}
          {note.notes && <p style={{ margin: '4px 0', fontSize: 14, color: 'var(--text-secondary)' }}><em>Notes:</em> {note.notes}</p>}
          <div style={{ marginTop: 10 }}>
            <button className="secondary" onClick={() => handleEdit(note)} style={{ padding: '6px 14px', marginRight: 8, fontSize: 13 }}>Edit</button>
            <button className="secondary" onClick={() => handleDelete(note._id)} style={{ padding: '6px 14px', fontSize: 13 }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Notes;