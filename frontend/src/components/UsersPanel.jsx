import { useCallback } from 'react';
import { usersService } from '../services/api';
import { useFetch } from '../hooks/useFetch';

export default function UsersPanel() {
  const fetchUsers = useCallback(() => usersService.getAll().then(r => r.data), []);
  const { data: users, loading, error, refetch } = useFetch(fetchUsers);

  return (
    <section className="users-section">
      <h2 className="section-title">Registered Users <span className="badge">(Protected Route)</span></h2>

      {loading && (
        <div className="users-grid">
          {[1,2,3].map(i => <div key={i} className="user-card user-card--skeleton" />)}
        </div>
      )}

      {error && (
        <div className="alert alert--error">
          <strong>Access Error:</strong> {error}
          <button className="btn btn--sm btn--ghost" onClick={refetch} style={{marginLeft:'1rem'}}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="users-grid">
          {users?.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-card__avatar">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <div className="user-card__info">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <span className={`role-badge role-badge--${user.role}`}>{user.role}</span>
              </div>
              <div className="user-card__date">
                Joined {new Date(user.createdAt).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
