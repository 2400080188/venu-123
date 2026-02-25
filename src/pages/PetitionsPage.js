import React, { useState } from 'react';
import initialPetitions from '../data/petitions';
import '../styles/components.css';

const petStyles = `
.petition-card { background: var(--card-bg); border: 1px solid var(--border); border-left: 4px solid var(--gold); border-radius: 6px; padding: 24px 28px; margin-bottom: 16px; box-shadow: var(--shadow-sm); }
.petition-title { font-family: 'Playfair Display', serif; font-size: 1.1rem; font-weight: 700; color: var(--blue); margin-bottom: 6px; }
.petition-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.6; margin-bottom: 16px; }
.progress-bar-wrap { background: #e8e2d8; border-radius: 999px; height: 8px; margin-bottom: 8px; overflow: hidden; }
.progress-bar { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--gold), var(--blue-light)); transition: width 0.6s; }
.progress-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--muted); margin-bottom: 16px; }
.btn-sign { background: var(--blue); color: #fff; border: none; padding: 9px 22px; border-radius: var(--radius); font-size: 0.88rem; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
.btn-sign:hover { background: var(--blue-light); }
.btn-sign.signed { background: #2d7a3f; }
`;

export default function PetitionsPage({ showToast }) {
  const [petitions, setPetitions] = useState(initialPetitions);

  const sign = (id) => {
    setPetitions((prev) =>
      prev.map((p) =>
        p.id === id && !p.signed_by_me
          ? { ...p, signed: p.signed + 1, signed_by_me: true }
          : p
      )
    );
    showToast('Petition signed successfully!');
  };

  return (
    <div className="page">
      <style>{petStyles}</style>
      <div className="breadcrumb">
        <span>Home</span><span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-cur">Petitions</span>
      </div>
      <div className="page-title">Active Petitions</div>
      <div className="page-subtitle">Sign petitions to support civic causes in your constituency</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {['Active', 'Completed', 'Mine'].map((t) => (
            <button key={t} className={`tab${t === 'Active' ? ' active' : ''}`}>{t}</button>
          ))}
        </div>
        <button className="btn-submit" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
          + New Petition
        </button>
      </div>

      {petitions.map((p) => (
        <div className="petition-card" key={p.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ flex: 1 }}>
              {p.tags.map((t) => <span key={t} className="card-tag tag-blue" style={{ marginRight: 6 }}>{t}</span>)}
              <div className="petition-title">{p.title}</div>
              <div className="petition-desc">{p.desc}</div>
              <div className="progress-bar-wrap">
                <div className="progress-bar" style={{ width: `${Math.min(100, (p.signed / p.goal) * 100)}%` }} />
              </div>
              <div className="progress-meta">
                <span><strong>{p.signed.toLocaleString()}</strong> signed</span>
                <span>Goal: {p.goal.toLocaleString()}</span>
              </div>
            </div>
            <button
              className={`btn-sign${p.signed_by_me ? ' signed' : ''}`}
              onClick={() => sign(p.id)}
            >
              {p.signed_by_me ? '✓ Signed' : 'Sign Petition'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
