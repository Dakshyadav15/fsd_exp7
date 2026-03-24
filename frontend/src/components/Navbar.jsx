import { useAuth } from '../hooks/useAuth';
import HealthMonitor from './HealthMonitor';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, logout, isAuth } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="brand-logo">EXP<em>7</em></span>
        <span className="brand-sub">API Integration</span>
      </div>

      <nav className="navbar__tabs">
        <button
          className={`tab-btn ${activeTab === 'posts' ? 'tab-btn--active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          Posts
        </button>
        {isAuth && (
          <button
            className={`tab-btn ${activeTab === 'users' ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        )}
      </nav>

      <div className="navbar__right">
        <HealthMonitor />
        {isAuth ? (
          <div className="user-menu">
            <span className="user-name">{user.name}</span>
            <button className="btn btn--ghost btn--sm" onClick={logout}>Logout</button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
