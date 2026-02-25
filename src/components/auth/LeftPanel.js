import React from 'react';
import '../../styles/auth.css';

const CITIZEN_FEATURES = [
  { icon: '📬', title: 'Message Your MP/MLA', desc: 'Direct line to elected reps' },
  { icon: '📋', title: 'Sign & Start Petitions', desc: 'Mobilise your community' },
  { icon: '📅', title: 'Attend Town Halls', desc: 'Register for local events' },
];

const POL_FEATURES = [
  { icon: '📊', title: 'Track Engagement', desc: 'See citizen queries & feedback' },
  { icon: '📣', title: 'Official Announcements', desc: 'Push updates to constituents' },
  { icon: '🗳', title: 'Run Consultations', desc: 'Gather citizen opinions on bills' },
];

export default function LeftPanel({ role }) {
  const isPol = role === 'politician';
  const features = isPol ? POL_FEATURES : CITIZEN_FEATURES;

  return (
    <div className="auth-left">
      <div className="left-logo">
        <span>🏛</span> CivicConnect
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="left-eyebrow">Open Governance Platform · Hyderabad</div>
        <h2 className="left-title">
          {isPol ? (
            <>Your Constituents<br />Are <em>Listening</em></>
          ) : (
            <>Democracy<br />Made <em>Personal</em></>
          )}
        </h2>
        <p className="left-desc">
          {isPol
            ? 'A dedicated space to engage citizens, share updates, track grievances, and build public trust — all in one platform.'
            : 'Connect directly with your MLAs, MPs, and Councillors. Raise issues, sign petitions, and attend town halls that shape your city.'}
        </p>
        <div className="left-features">
          {features.map((f, i) => (
            <div className="left-feature" key={i}>
              <div className="lf-icon">{f.icon}</div>
              <div className="lf-text">
                <strong>{f.title}</strong>
                <span>{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="left-footer">
        <div className="left-stat">
          <div className="left-stat-num">1.24L+</div>
          <div className="left-stat-label">Citizens</div>
        </div>
        <div className="left-stat-divider" />
        <div className="left-stat">
          <div className="left-stat-num">86</div>
          <div className="left-stat-label">Politicians</div>
        </div>
        <div className="left-stat-divider" />
        <div className="left-stat">
          <div className="left-stat-num">340+</div>
          <div className="left-stat-label">Petitions</div>
        </div>
      </div>
    </div>
  );
}
