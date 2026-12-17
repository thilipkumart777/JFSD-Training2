import { useEffect, useState } from 'react';
import { users } from '../api/endpoints.js';

export default function UsersPage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    users.list()
      .then((res) => {
        const data = res.data;
        setList(Array.isArray(data) ? data : (data?.content || []));
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load users.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h1>Users</h1>
      {list.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id || u._id || u.email}>
                <td>{u.name || '-'}</td>
                <td>{u.email || '-'}</td>
                <td>{u.role || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
