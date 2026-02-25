import React, { useState } from 'react';
import politicians from '../data/politicians';
import '../styles/components.css';

const polStyles = `
.pol-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 6px; overflow: hidden; box-shadow: var(--shadow-sm); transition: transform 0.18s; }
.pol-card:hover { transform: translateY(-3px); }
.pol-header { background: var(--blue); padding: 24px; text-align: center; }
.pol-avatar { width: 72px; height: 72px; border-radius: 50%; background: var(--gold); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 12px; border: 3px solid rgba(255,255,255,0.25); }
.pol-name { font-family: 'Playfair Display', serif; color: #fff; font-weight: 700; font-size: 1.1rem; }
.pol-role { color: rgba(255,255,255,0.6); font-size: 0.82rem; margin-top: 4px; }
.pol-body { padding: 20px; }
.pol-stat { display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 0.85rem; }
.pol-stat:last-child { border-bottom: none; }
.pol-stat-label { color: var(--muted); }
.pol-stat-val { font-weight: 600; color: var(--ink); }
.pol-actions { display: flex; gap: 8px; padding: 16px 20px 20px; }
`;

export default function PoliticiansPage({ setModal }) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all');

  const filtered = politicians.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <style>{polStyles}</style>
      <div className="breadcrumb">
        <span>Home</span><span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-cur">Politicians</span>
      </div>
      <div className="page-title">Your Elected Representatives</div>
      <div className="page-subtitle">Browse, track, and message your MLAs, MPs, and Councillors</div>

      <div className="search-bar">
        <input
          placeholder="Search by name, constituency, or party..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="tabs">
        {['all', 'MP', 'MLA', 'Councillor'].map((t) => (
          <button
            key={t}
            className={`tab${tab === t ? ' active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'all' ? 'All' : t + 's'}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {filtered.map((p) => (
          <div className="pol-card" key={p.id}>
            <div className="pol-header">
              <div className="pol-avatar">{p.emoji}</div>
              <div className="pol-name">{p.name}</div>
              <div className="pol-role">{p.role}</div>
            </div>
            <div className="pol-body">
              <div className="pol-stat"><span className="pol-stat-label">Party</span><span className="pol-stat-val">{p.party}</span></div>
              <div className="pol-stat"><span className="pol-stat-label">Sessions Attended</span><span className="pol-stat-val">{p.sessions}</span></div>
              <div className="pol-stat"><span className="pol-stat-label">Bills Introduced</span><span className="pol-stat-val">{p.bills}</span></div>
              <div className="pol-stat"><span className="pol-stat-label">Citizen Rating</span><span className="pol-stat-val">⭐ {p.rating}/5</span></div>
              <div className="pol-stat"><span className="pol-stat-label">Available</span><span className="pol-stat-val">{p.availability}</span></div>
            </div>
            <div className="pol-actions">
              <button className="btn-sm btn-blue" onClick={() => setModal('message')}>📬 Message</button>
              <button className="btn-sm btn-gold" onClick={() => setModal('profile')}>View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
