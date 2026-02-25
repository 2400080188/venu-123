import React from 'react';
import '../styles/auth.css';

export default function Steps({ steps, current }) {
  return (
    <div className="steps">
      {steps.map((s, i) => (
        <div className="step" key={i}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className={`step-circle ${i < current ? 'done' : i === current ? 'active' : 'pending'}`}>
              {i < current ? '✓' : i + 1}
            </div>
            <div className="step-label">{s}</div>
          </div>
          {i < steps.length - 1 && (
            <div className={`step-line${i < current ? ' done' : ''}`} />
          )}
        </div>
      ))}
    </div>
  );
}
