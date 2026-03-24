import { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import AuthForm from './components/AuthForm';
import PostsList from './components/PostsList';
import UsersPanel from './components/UsersPanel';

function AppContent() {
  const { isAuth } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {!isAuth && (
          <div className="hero">
            <h1 className="hero__title">
              Full Stack<br /><em>API Integration</em>
            </h1>
            <p className="hero__sub">
              Experiment 7 · 23CSH-382 · Chandigarh University
            </p>
          </div>
        )}

        <div className="content-grid">
          <div className={`content-main ${!isAuth ? 'content-main--split' : ''}`}>
            <ErrorBoundary>
              {activeTab === 'posts' && <PostsList />}
              {activeTab === 'users' && isAuth && <UsersPanel />}
            </ErrorBoundary>
          </div>

          {!isAuth && (
            <aside className="content-aside">
              <AuthForm />
            </aside>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Experiment 7 · API Integration & Backend Communication · AIT-CSE · 2026</p>
        <p>Axios · Fetch API · JWT · React Hooks · REST</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
