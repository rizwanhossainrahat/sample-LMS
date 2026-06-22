import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password) e.password = 'Password is required.';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (mode === 'register' && form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
    } else {
      setSuccess(true);
    }
  };

  const switchMode = (m) => {
    setMode(m);
    setForm({ name: '', email: '', password: '', confirm: '' });
    setErrors({});
    setSuccess(false);
  };

  return (
    <main className="login-page">
      <div className="login-page__bg" />
      <div className="container login-page__inner">
        <div className="login-card">
          {/* Header */}
          <div className="login-card__header">
            <Link to="/" className="login-card__logo">
              <span>CP</span> Course Pro
            </Link>
            <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <p>{mode === 'login' ? 'Sign in to continue learning.' : 'Start your learning journey today.'}</p>
          </div>

          {/* Tab switch */}
          <div className="login-tabs">
            <button
              className={`login-tab${mode === 'login' ? ' active' : ''}`}
              onClick={() => switchMode('login')}
            >Log In</button>
            <button
              className={`login-tab${mode === 'register' ? ' active' : ''}`}
              onClick={() => switchMode('register')}
            >Create Account</button>
          </div>

          {/* Success state */}
          {success ? (
            <div className="login-success">
              <div className="login-success__icon">🎉</div>
              <h3>{mode === 'login' ? 'Logged in!' : 'Account created!'}</h3>
              <p>
                {mode === 'login'
                  ? `Welcome back, ${form.email}!`
                  : `Welcome aboard, ${form.name}! Your account is ready.`}
              </p>
              <Link to="/courses" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Browse Courses →
              </Link>
            </div>
          ) : (
            <form className="login-form" onSubmit={handleSubmit} noValidate>
              {/* Name (register only) */}
              {mode === 'register' && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name" name="name" type="text"
                    className={`form-control${errors.name ? ' error' : ''}`}
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
              )}

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email" name="email" type="email"
                  className={`form-control${errors.email ? ' error' : ''}`}
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-wrap">
                  <input
                    id="password" name="password"
                    type={showPass ? 'text' : 'password'}
                    className={`form-control${errors.password ? ' error' : ''}`}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPass(p => !p)}
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                {errors.password && <span className="error-msg">{errors.password}</span>}
              </div>

              {/* Confirm (register only) */}
              {mode === 'register' && (
                <div className="form-group">
                  <label htmlFor="confirm">Confirm Password</label>
                  <input
                    id="confirm" name="confirm" type="password"
                    className={`form-control${errors.confirm ? ' error' : ''}`}
                    placeholder="••••••••"
                    value={form.confirm}
                    onChange={handleChange}
                  />
                  {errors.confirm && <span className="error-msg">{errors.confirm}</span>}
                </div>
              )}

              {mode === 'login' && (
                <div className="login-form__forgot">
                  <a href="#forgot">Forgot password?</a>
                </div>
              )}

              <button type="submit" className="btn btn-primary login-form__submit">
                {mode === 'login' ? 'Log In →' : 'Create Account →'}
              </button>

              {mode === 'register' && (
                <p className="login-form__terms">
                  By creating an account you agree to our{' '}
                  <a href="#terms">Terms of Service</a> and{' '}
                  <a href="#privacy">Privacy Policy</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
