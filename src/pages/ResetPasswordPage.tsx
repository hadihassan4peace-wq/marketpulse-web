import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import apiClient from '../api/client';
import PasswordInput from '../components/PasswordInput';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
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
      await apiClient.post('/auth/reset-password', { email, code, newPassword });
      navigate('/login', { state: { message: 'Password updated. You can now log in.' } });
    } catch (err: any) {
      const detail = err.response?.data?.errors?.[0]?.message;
      setError(detail || err.response?.data?.message || 'Could not reset password');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError('');
    setInfo('');

    try {
      await apiClient.post('/auth/forgot-password', { email });
      setInfo('If an account exists for that email, a new code is on its way. You can ask again after a minute.');
    } catch (err: any) {
      const detail = err.response?.data?.errors?.[0]?.message;
      setError(detail || err.response?.data?.message || 'Could not send a new code');
    }
  }

  return (
    <div>
      <h2>Reset your password</h2>
      <p>Enter the 6-digit code we emailed you, then choose a new password.</p>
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
        <div className="form-group">
          <label>New password</label>
          <PasswordInput value={newPassword} onChange={setNewPassword} />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Reset password'}
        </button>
      </form>
      <p>
        Didn't get a code?{' '}
        <a href="#" onClick={(e) => { e.preventDefault(); handleResend(); }}>Send a new code</a>
      </p>
      <p><Link to="/login">Back to login</Link></p>
    </div>
  );
}