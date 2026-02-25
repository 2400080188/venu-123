import React, { useState } from 'react';
import '../../styles/auth.css';

const roles = [
  { id: 'citizen', icon: '🙋', name: 'Citizen', desc: 'I want to engage with my elected representatives, sign petitions, and raise civic issues.' },
  { id: 'politician', icon: '🏛', name: 'Politician', desc: 'I am an elected official and want to engage with and serve my constituency online.' },
];

export default function RoleSelector({ onSelect }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="auth-box">
      <div className="auth-heading" style={{ textAlign: 'center' }}>Welcome to CivicConnect</div>
      <p className="auth-sub" style={{ textAlign: 'center' }}>I am joining as a…</p>

      <div className="role-cards">
        {roles.map((r) => (
          <div
            key={r.id}
            className={`role-card ${r.id}${selected === r.id ? ' selected' : ''}`}
            onClick={() => setSelected(r.id)}
          >
            <div className="role-check">✓</div>
            <div className="role-icon">{r.icon}</div>
            <div className="role-name">{r.name}</div>
            <div className="role-desc">{r.desc}</div>
          </div>
        ))}
      </div>

      <button
        className={`btn-continue${selected === 'politician' ? ' gold' : ''}`}
        disabled={!selected}
        onClick={() => onSelect(selected)}
      >
        Continue as {selected ? (selected === 'citizen' ? 'Citizen' : 'Politician') : '…'} →
      </button>

      <div className="auth-divider">or</div>
      <div className="toggle-link">
        Already have an account?{' '}
        <button onClick={() => onSelect(selected || 'citizen', 'login')}>Sign in</button>
      </div>
    </div>
  );
}
