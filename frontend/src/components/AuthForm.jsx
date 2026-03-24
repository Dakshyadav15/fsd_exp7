import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';

export default function AuthForm() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const { login, register, loading, error } = useAuth();
  const { register: reg, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      if (mode === 'login') {
        await login(data.email, data.password);
      } else {
        await register(data.name, data.email, data.password);
      }
    } catch {
      // error is shown via context
    }
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'register' : 'login');
    reset();
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">EXP<span>7</span></div>
          <h1>{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
          <p>Full Stack API Integration Lab</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {mode === 'register' && (
            <div className="field">
              <label>Name</label>
              <input
                {...reg('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
                placeholder="Your full name"
                autoComplete="name"
              />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </div>
          )}

          <div className="field">
            <label>Email</label>
            <input
              {...reg('email', {
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
              })}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </div>

          <div className="field">
            <label>Password</label>
            <input
              {...reg('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
              type="password"
              placeholder="••••••••"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
            {errors.password && <span className="field-error">{errors.password.message}</span>}
          </div>

          {error && <div className="alert alert--error">{error}</div>}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? <span className="spinner" /> : (mode === 'login' ? 'Sign In' : 'Register')}
          </button>
        </form>

        <div className="auth-footer">
          {mode === 'login' ? (
            <>No account? <button className="link-btn" onClick={switchMode}>Register</button></>
          ) : (
            <>Have an account? <button className="link-btn" onClick={switchMode}>Sign In</button></>
          )}
        </div>

        <div className="auth-demo">
          <p>Demo credentials:</p>
          <code>alice@example.com / password123</code>
        </div>
      </div>
    </div>
  );
}
