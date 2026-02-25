import React from 'react';
import forumPosts from '../data/forumPosts';
import '../styles/components.css';

const heroStyles = `
.hero {
  background: linear-gradient(135deg, var(--blue) 0%, #0c2240 60%, #1a3a5c 100%);
  color: #fff;
  padding: 80px 40px;
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -80px; right: -80px;
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(200,150,62,0.18) 0%, transparent 70%);
  border-radius: 50%;
}
.hero-inner { max-width: 900px; margin: 0 auto; position: relative; }
.hero-eyebrow {
  font-size: 0.78rem; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--gold-light);
  font-weight: 600; margin-bottom: 20px;
}
.hero h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem, 5vw, 4rem);
  font-weight: 900; line-height: 1.12; margin-bottom: 20px;
}
.hero h1 em { color: var(--gold-light); font-style: normal; }
.hero p { font-size: 1.1rem; color: rgba(255,255,255,0.75); max-width: 520px; line-height: 1.7; margin-bottom: 36px; }
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
.hero-stats { display: flex; gap: 40px; margin-top: 48px; padding-top: 32px; border-top: 1px solid rgba(255,255,255,0.12); flex-wrap: wrap; }
.stat-num { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: var(--gold-light); }
.stat-label { font-size: 0.8rem; color: rgba(255,255,255,0.55); margin-top: 2px; text-transform: uppercase; letter-spacing: 0.08em; }
.feature-strip {
  background: var(--blue);
  padding: 36px 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.feature-item { text-align: center; }
.feature-icon { font-size: 1.8rem; margin-bottom: 10px; }
.feature-title { font-family: 'Playfair Display', serif; color: #fff; font-size: 1rem; font-weight: 700; margin-bottom: 4px; }
.feature-desc { font-size: 0.8rem; color: rgba(255,255,255,0.55); }
@media (max-width: 768px) {
  .hero { padding: 48px 20px; }
  .hero-stats { gap: 20px; }
  .feature-strip { grid-template-columns: repeat(2, 1fr); padding: 24px 20px; }
}
`;

export default function HomePage({ setPage }) {
  return (
    <>
      <style>{heroStyles}</style>
      <div className="hero">
        <div className="hero-inner">
          <div className="hero-eyebrow">🇮🇳 Open Governance Platform · Hyderabad</div>
          <h1>Bridging <em>Citizens</em> &amp; Their Representatives</h1>
          <p>A direct channel to engage with your elected politicians — ask questions, sign petitions, attend town halls, and hold governance accountable.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setPage('politicians')}>Find Your Politician</button>
            <button className="btn-outline" onClick={() => setPage('petitions')}>View Petitions</button>
          </div>
          <div className="hero-stats">
            <div><div className="stat-num">1,24,000+</div><div className="stat-label">Registered Citizens</div></div>
            <div><div className="stat-num">86</div><div className="stat-label">Politicians Connected</div></div>
            <div><div className="stat-num">340+</div><div className="stat-label">Petitions Filed</div></div>
            <div><div className="stat-num">92%</div><div className="stat-label">Response Rate</div></div>
          </div>
        </div>
      </div>

      <div className="feature-strip">
        {[
          { icon: '📬', title: 'Direct Messaging', desc: 'Send queries to your elected representative' },
          { icon: '📋', title: 'Petitions', desc: 'Start or sign civic petitions' },
          { icon: '💬', title: 'Public Forum', desc: 'Discuss issues openly with your community' },
          { icon: '📅', title: 'Town Halls', desc: 'Book spots at local events & consultations' },
        ].map((f, i) => (
          <div key={i} className="feature-item">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      <div className="page">
        <div className="page-title">Latest from Your Area</div>
        <div className="page-subtitle">Pinned updates and discussions from Hyderabad constituencies</div>
        <div className="grid-2">
          {forumPosts.slice(0, 2).map((p) => (
            <div className="card" key={p.id}>
              <span className="card-tag tag-blue">{p.tag}</span>
              <div className="card-title">{p.author}</div>
              <div className="card-text">{p.content}</div>
            </div>
          ))}
          <div
            className="card"
            style={{ background: 'var(--blue)', color: '#fff', cursor: 'pointer' }}
            onClick={() => setPage('events')}
          >
            <div className="card-icon">📅</div>
            <div className="card-title" style={{ color: 'var(--gold-light)' }}>Upcoming: Town Hall</div>
            <div className="card-text" style={{ color: 'rgba(255,255,255,0.7)' }}>
              March 8 · Banjara Hills Community Centre · MP Anika Sharma.{' '}
              <strong style={{ color: '#fff' }}>Register now →</strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
