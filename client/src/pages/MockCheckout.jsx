import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const MockCheckout = () => {
  const [searchParams] = useSearchParams();
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  const sessionId = searchParams.get('session');

  const handlePay = async () => {
    setProcessing(true);
    await api.post('/payments/confirm-mock');
    setTimeout(() => navigate('/dashboard'), 1000);
  };

  return (
    <div style={{ maxWidth: 420, margin: '80px auto', padding: '0 24px' }}>
      <div className="card">
        <h2 style={{ fontSize: 18, marginTop: 0 }}>Mock Checkout</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Session: {sessionId}</p>
        <div style={{ border: '1px dashed var(--border)', borderRadius: 8, padding: 16, margin: '16px 0' }}>
          <p style={{ margin: 0, fontSize: 14 }}>HackStratum Pro — $9.00/month</p>
        </div>
        <input placeholder="Card number (not real)" defaultValue="4242 4242 4242 4242" disabled style={{ width: '100%', padding: 10, marginBottom: 10 }} />
        <button onClick={handlePay} disabled={processing} style={{ width: '100%', padding: 12 }}>
          {processing ? 'Processing...' : 'Pay $9.00'}
        </button>
        <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 12 }}>
          Simulated payment — swap this component for real Stripe Elements when going live.
        </p>
      </div>
    </div>
  );
};

export default MockCheckout;