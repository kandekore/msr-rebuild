import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LOGO = '/images/logo.png';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      localStorage.setItem('msr_token', data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--dark)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <style>{`
        .login-card {
          background: var(--dark-2);
          border-radius: var(--radius-lg);
          padding: 48px 40px;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .login-logo {
          height: 44px;
          width: auto;
          margin: 0 auto 32px;
          display: block;
          filter: none;
        }
        .login-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--white);
          text-align: center;
          margin-bottom: 6px;
        }
        .login-sub {
          text-align: center;
          color: rgba(255,255,255,0.45);
          font-size: 0.85rem;
          margin-bottom: 36px;
        }
        .login-field {
          margin-bottom: 18px;
        }
        .login-field label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 8px;
        }
        .login-field input {
          width: 100%;
          padding: 13px 16px;
          background: rgba(255,255,255,0.07);
          border: 2px solid rgba(255,255,255,0.1);
          border-radius: var(--radius);
          color: var(--white);
          font-family: var(--font-body);
          font-size: 0.95rem;
          outline: none;
          transition: var(--transition);
        }
        .login-field input::placeholder { color: rgba(255,255,255,0.25); }
        .login-field input:focus { border-color: var(--green-light); }
        .login-btn {
          width: 100%;
          padding: 14px;
          background: var(--green);
          color: var(--white);
          border: none;
          border-radius: var(--radius);
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 800;
          cursor: pointer;
          transition: var(--transition);
          margin-top: 8px;
          letter-spacing: 0.02em;
        }
        .login-btn:hover:not(:disabled) { background: var(--green-mid); }
        .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .login-error {
          background: rgba(220,38,38,0.15);
          border: 1px solid rgba(220,38,38,0.4);
          color: #fca5a5;
          padding: 12px 16px;
          border-radius: var(--radius);
          font-size: 0.875rem;
          margin-top: 16px;
          text-align: center;
        }
        .back-link {
          display: block;
          text-align: center;
          margin-top: 24px;
          color: rgba(255,255,255,0.35);
          font-size: 0.8rem;
          text-decoration: none;
          transition: var(--transition);
        }
        .back-link:hover { color: rgba(255,255,255,0.65); }
      `}</style>

      <div className="login-card">
        <img src={LOGO} alt="MSR" className="login-logo" />
        <h1 className="login-title">Admin Login</h1>
        <p className="login-sub">Midland Smart Repairs — Dashboard</p>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Username</label>
            <input
              type="text"
              required
              autoFocus
              autoComplete="username"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              placeholder="admin"
            />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          {error && <div className="login-error">⚠ {error}</div>}
        </form>

        <a href="/" className="back-link">← Back to website</a>
      </div>
    </div>
  );
}
