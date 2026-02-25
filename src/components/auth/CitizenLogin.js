import React, { useState } from 'react';
import '../../styles/auth.css';

export default function CitizenLogin({ onBack, onSwitch, onLogin }) {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const f = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div className="auth-box">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="role-badge badge-citizen">🙋 Citizen Account</div>
      <div className="auth-heading">Sign In</div>
      <p className="auth-sub">Access your CivicConnect citizen dashboard</p>

      <div className="social-btns">
        <button className="social-btn"><span>🔵</span> Google</button>
        <button className="social-btn"><span>📱</span> Aadhaar OTP</button>
      </div>
      <div className="auth-divider">or continue with email</div>

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <div className="input-wrap">
          <span className="input-icon">✉</span>
          <input className="form-input" placeholder="you@email.com" value={form.email} onChange={f('email')} />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div className="input-wrap">
          <span className="input-icon">🔒</span>
          <input
            className="form-input"
            type={showPass ? 'text' : 'password'}
            placeholder="Enter your password"
            value={form.password}
            onChange={f('password')}
          />
          <button className="eye-btn" onClick={() => setShowPass((p) => !p)}>
            {showPass ? '🙈' : '👁'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -10, marginBottom: 18 }}>
        <button style={{ background: 'none', border: 'none', color: 'var(--blue-light)', fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
          Forgot password?
        </button>
      </div>

      <button className="btn-continue" onClick={onLogin}>Sign In →</button>
      <div className="toggle-link" style={{ marginTop: 20 }}>
        Don't have an account? <button onClick={onSwitch}>Register here</button>
      </div>
    </div>
  );
}
