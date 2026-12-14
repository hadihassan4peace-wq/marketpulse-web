import { useState } from 'react';
import type { FormEvent } from 'react';
import apiClient from '../api/client';

export default function AddMarketPage() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await apiClient.post('/markets', { name, city, state });
      setSuccess(`Market "${name}" added!`);
      setName('');
      setCity('');
      setState('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add market');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Add a Market</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="card">{success}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Market name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>City</label>
          <input value={city} onChange={(e) => setCity(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>State</label>
          <input value={state} onChange={(e) => setState(e.target.value)} required />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Market'}
        </button>
      </form>
    </div>
  );
}