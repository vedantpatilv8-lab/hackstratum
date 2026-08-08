import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Upgrade = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await api.post('/payments/create-checkout-session');
      navigate(res.data.checkoutUrl);
    } catch {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '60px auto', padding: '0 24px' }}>
      <Link to="/dashboard">&larr; Back to Dashboard</Link>
      <div className="card" style={{ marginTop: 20, textAlign: 'center' }}>
        <h1 style={{ fontSize: 22 }}>Upgrade to CyberVault Pro</h1>
        {user?.isPro ? (
          <p style={{ color: 'var(--success)', fontWeight: 600, marginTop: 16 }}>
            You're already a Pro member. Thanks for the support!
          </p>
        ) : (
          <>
            <p style={{ color: 'var(--text-secondary)', margin: '16px 0 24px' }}>
              Unlock advanced courses, exclusive hard/insane challenges, and priority support.
            </p>
            <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 24 }}>
              $9<span style={{ fontSize: 16, color: 'var(--text-secondary)' }}>/month</span>
            </div>
            <button onClick={handleUpgrade} disabled={loading} style={{ padding: '12px 32px' }}>
              {loading ? 'Redirecting...' : 'Upgrade Now'}
            </button>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 16 }}>
              This is a demo checkout — no real payment is processed.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Upgrade;