import React, { useState } from 'react';
import '../../styles/auth.css';

export default function PoliticianLogin({ onBack, onSwitch, onLogin }) {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="auth-box politician-panel">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="role-badge badge-politician">🏛 Official Login</div>
      <div className="auth-heading">Politician Sign In</div>
      <p className="auth-sub" style={{ marginBottom: 24 }}>Access your CivicConnect official dashboard</p>

      <div className="verify-info">
        <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🔐</span>
        <div>
          <strong>Verified Officials Only</strong>
          This portal is for elected representatives with a verified government email or Aadhaar-linked credential.
        </div>
      </div>

      <div className="social-btns">
        <button className="social-btn"><span>🏢</span> Gov. Email SSO</button>
        <button className="social-btn"><span>📱</span> Aadhaar OTP</button>
      </div>
      <div className="auth-divider">or continue with credentials</div>

      <div className="form-group">
        <label className="form-label">Official Email / ID</label>
        <div className="input-wrap">
          <span className="input-icon">✉</span>
          <input className="form-input" placeholder="official@telangana.gov.in" />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div className="input-wrap">
          <span className="input-icon">🔒</span>
          <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="Enter your password" />
          <button className="eye-btn" onClick={() => setShowPass((p) => !p)}>{showPass ? '🙈' : '👁'}</button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -10, marginBottom: 18 }}>
        <button style={{ background: 'none', border: 'none', color: '#a67c2e', fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
          Forgot password?
        </button>
      </div>

      <button className="btn-continue gold" onClick={onLogin}>Sign In →</button>
      <div className="toggle-link politician-toggle" style={{ marginTop: 20 }}>
        New elected official? <button onClick={onSwitch}>Request access</button>
      </div>
    </div>
  );
}
