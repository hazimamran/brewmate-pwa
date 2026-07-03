import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    navigate('/home');
  }

  return (
    <div className="screen auth-screen">
      <div className="auth-header">
        <button className="auth-back" aria-label="Back" onClick={() => navigate('/login')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="auth-brand">BrewMate</p>
        <span className="auth-header-spacer" />
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-intro">
          <h1 className="auth-title">Join the Craft</h1>
          <p className="auth-subtitle">Create an account to start earning beans</p>
        </div>

        <div className="auth-fields">
          <label className="auth-field">
            <span className="auth-field-label">Full Name</span>
            <span className="auth-input-wrap">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="auth-input-icon">
                <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.4" />
                <path d="M3.5 17c0-3.31 2.91-6 6.5-6s6.5 2.69 6.5 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Alex Rivers"
                className="auth-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </span>
          </label>

          <label className="auth-field">
            <span className="auth-field-label">Phone Number</span>
            <span className="auth-input-wrap">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="auth-input-icon">
                <path d="M4 3h3l1.5 4-2 1.5a10 10 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 2 5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              <input
                type="tel"
                inputMode="tel"
                placeholder="+60 12-345 6789"
                className="auth-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </span>
          </label>

          <label className="auth-field">
            <span className="auth-field-label">Password</span>
            <span className="auth-input-wrap">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="auth-input-icon">
                <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.4" />
                <path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <input
                type="password"
                placeholder="••••••••"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="auth-actions">
          <button type="submit" className="btn-primary">
            Create Account
          </button>

          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">or continue with</span>
            <span className="auth-divider-line" />
          </div>

          <div className="auth-social-row">
            <button type="button" className="auth-social-btn" aria-label="Continue with X">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4l16 16M20 4 4 20" stroke="var(--color-text-primary)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" className="auth-social-btn" aria-label="Continue with Apple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-text-primary)" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.365 1.43c0 1.14-.415 2.06-1.245 2.98-.99 1.1-2.05 1.74-3.21 1.65-.135-1.11.42-2.28 1.245-3.1.9-.9 2.19-1.53 3.21-1.53Zm3.5 16.62c-.42.98-.93 1.9-1.53 2.76-.84 1.19-1.53 2.02-2.07 2.48-.83.75-1.72 1.13-2.66 1.15-.68.01-1.5-.19-2.44-.6-.94-.4-1.8-.6-2.59-.6-.83 0-1.72.2-2.68.6-.96.41-1.73.63-2.32.65-.9.04-1.81-.35-2.72-1.17-.59-.51-1.32-1.38-2.19-2.6-.93-1.31-1.69-2.83-2.29-4.57-.63-1.87-.95-3.68-.95-5.43 0-2.02.44-3.75 1.31-5.19a7.66 7.66 0 0 1 2.75-2.79 7.4 7.4 0 0 1 3.72-1.05c.72 0 1.66.22 2.83.66 1.16.44 1.91.66 2.24.66.25 0 1.08-.26 2.49-.77 1.34-.48 2.47-.68 3.4-.6 2.51.2 4.4 1.19 5.65 2.98-2.25 1.36-3.36 3.27-3.34 5.71.02 1.9.7 3.48 2.03 4.72.6.57 1.27 1.01 2.02 1.33-.16.47-.33.92-.52 1.34Z" />
              </svg>
            </button>
          </div>
        </div>
      </form>

      <div className="auth-footer">
        <p className="auth-switch-text">
          Already have account?{' '}
          <button type="button" className="auth-switch-link" onClick={() => navigate('/login')}>
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
