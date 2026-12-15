import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import apiClient from '../api/client';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      await apiClient.post('/auth/verify-email', { email, code });
      navigate('/login', { state: { message: 'Email verified. You can now log in.' } });
    } catch (err: any) {
      const detail = err.response?.data?.errors?.[0]?.message;
      setError(detail || err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError('');
    setInfo('');

    try {
      await apiClient.post('/auth/resend-code', { email });
      setInfo('If that account needs verification, a new code is on its way. You can ask again after a minute.');
    } catch (err: any) {
      const detail = err.response?.data?.errors?.[0]?.message;
      setError(detail || err.response?.data?.message || 'Could not resend the code');
    }
  }

  return (
    <div>
      <h2>Verify your email</h2>
      <p>We sent a 6-digit code to your email. Enter it below. The code expires in 15 minutes.</p>
      {error && <p className="error">{error}</p>}
      {info && <p className="card">{info}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>6-digit code</label>
          <input
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Checking...' : 'Verify email'}
        </button>
      </form>
      <p>
        Didn't get a code?{' '}
        <a href="#" onClick={(e) => { e.preventDefault(); handleResend(); }}>Resend code</a>
      </p>
      <p><Link to="/login">Back to login</Link></p>
    </div>
  );
}