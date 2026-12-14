import { useEffect, useState } from 'react';
import apiClient from '../api/client';

interface Contributor {
  id: string;
  name: string;
  email: string;
  approved: boolean;
  createdAt: string;
}

export default function UserApprovals() {
  const [users, setUsers] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await apiClient.get('/users');
        setUsers(response.data.data);
      } catch (err) {
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  async function toggleApproval(user: Contributor) {
    setError('');
    try {
      await apiClient.patch(`/users/${user.id}/approval`, { approved: !user.approved });
      setUsers(users.map((u) => (u.id === user.id ? { ...u, approved: !u.approved } : u)));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update user');
    }
  }

  if (loading) return <p>Loading users...</p>;

  const pending = users.filter((u) => !u.approved);
  const approved = users.filter((u) => u.approved);

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <div className="card">
        <h3>Pending approval ({pending.length})</h3>
        {pending.length === 0 && <p>No one is waiting for approval.</p>}
        {pending.map((user) => (
          <div key={user.id} className="user-row">
            <div className="user-info">
              <strong>{user.name || 'No name'}</strong>
              <p>{user.email || 'No email'}</p>
            </div>
            <button onClick={() => toggleApproval(user)}>Approve</button>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Approved contributors ({approved.length})</h3>
        {approved.length === 0 && <p>No approved contributors yet.</p>}
        {approved.map((user) => (
          <div key={user.id} className="user-row">
            <div className="user-info">
              <strong>{user.name || 'No name'}</strong>
              <p>{user.email || 'No email'}</p>
            </div>
            <button className="btn-secondary" onClick={() => toggleApproval(user)}>Revoke</button>
          </div>
        ))}
      </div>
    </div>
  );
}