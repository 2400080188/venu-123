import React, { useState } from 'react';
import '../styles/components.css';

const dashStyles = `
.dash-grid { display: grid; grid-template-columns: 260px 1fr; gap: 28px; }
.dash-sidebar { background: var(--card-bg); border: 1px solid var(--border); border-radius: 6px; padding: 28px; height: fit-content; box-shadow: var(--shadow-sm); }
.dash-avatar { width: 80px; height: 80px; border-radius: 50%; background: var(--blue); display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 14px; border: 4px solid var(--gold); }
.dash-name { font-family: 'Playfair Display', serif; font-size: 1.2rem; font-weight: 700; text-align: center; color: var(--blue); }
.dash-role { font-size: 0.8rem; text-align: center; color: var(--muted); margin-bottom: 20px; }
.dash-menu-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius); font-size: 0.88rem; cursor: pointer; color: var(--muted); transition: all 0.15s; margin-bottom: 2px; }
.dash-menu-item:hover, .dash-menu-item.active { background: #e8e2d8; color: var(--blue); font-weight: 500; }
.stat-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
.stat-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 6px; padding: 20px; text-align: center; box-shadow: var(--shadow-sm); }
.stat-card-num { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: var(--blue); }
.stat-card-label { font-size: 0.78rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; }
@media (max-width: 768px) { .dash-grid { grid-template-columns: 1fr; } .stat-cards { grid-template-columns: 1fr 1fr; } }
`;

const menuItems = [
  { id: 'overview', icon: '🏠', label: 'Overview' },
  { id: 'messages', icon: '📬', label: 'Messages' },
  { id: 'grievances', icon: '📋', label: 'My Grievances' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function DashboardPage({ showToast }) {
  const [section, setSection] = useState('overview');

  return (
    <div className="page">
      <style>{dashStyles}</style>
      <div className="breadcrumb">
        <span>Home</span><span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-cur">My Dashboard</span>
      </div>
      <div className="dash-grid">
        <div>
          <div className="dash-sidebar">
            <div className="dash-avatar">👤</div>
            <div className="dash-name">Arjun Reddy</div>
            <div className="dash-role">Citizen · Ward 14, Hyderabad</div>
            {menuItems.map((m) => (
              <div
                key={m.id}
                className={`dash-menu-item${section === m.id ? ' active' : ''}`}
                onClick={() => setSection(m.id)}
              >
                {m.icon} {m.label}
              </div>
            ))}
          </div>
        </div>

        <div>
          {section === 'overview' && (
            <>
              <div className="stat-cards">
                <div className="stat-card"><div className="stat-card-num">3</div><div className="stat-card-label">Active Petitions</div></div>
                <div className="stat-card"><div className="stat-card-num">7</div><div className="stat-card-label">Messages Sent</div></div>
                <div className="stat-card"><div className="stat-card-num">2</div><div className="stat-card-label">Events Registered</div></div>
              </div>
              <div className="card">
                <div className="card-title">Recent Activity</div>
                <div className="card-text" style={{ marginTop: 8 }}>You signed "Improve Public Transport in Old City" · <em>2 days ago</em></div>
                <hr className="section-line" style={{ margin: '14px 0' }} />
                <div className="card-text">You sent a message to MP Anika Sharma about road repair · <em>5 days ago</em></div>
                <hr className="section-line" style={{ margin: '14px 0' }} />
                <div className="card-text">You registered for Town Hall on March 8 · <em>1 week ago</em></div>
              </div>
            </>
          )}

          {section === 'messages' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 20 }}>Inbox &amp; Sent Messages</div>
              {[
                { from: 'MP Anika Sharma', msg: 'Thank you for your query. The road repair issue has been escalated to PWD.', time: 'Yesterday' },
                { from: 'You → MLA Rajan Mehta', msg: 'The streetlights on my lane have been non-functional for 2 weeks.', time: '3 days ago' },
              ].map((m, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{m.from}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 4 }}>{m.msg}</div>
                </div>
              ))}
              <button className="btn-submit" style={{ marginTop: 20 }}>Compose New Message</button>
            </div>
          )}

          {section === 'grievances' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 20 }}>Filed Grievances</div>
              {[
                { title: 'Pothole on Main Street', status: 'In Progress', id: 'GR-2024-1042' },
                { title: 'No water supply for 3 days', status: 'Resolved', id: 'GR-2024-0971' },
              ].map((g, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{g.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{g.id}</div>
                    </div>
                    <span className={`card-tag ${g.status === 'Resolved' ? 'tag-green' : 'tag-orange'}`}>{g.status}</span>
                  </div>
                </div>
              ))}
              <button className="btn-submit" style={{ marginTop: 20 }} onClick={() => showToast('Grievance form opened!')}>
                + File New Grievance
              </button>
            </div>
          )}

          {section === 'settings' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 20 }}>Account Settings</div>
              <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" defaultValue="Arjun Reddy" /></div>
              <div className="form-group"><label className="form-label">Constituency</label><input className="form-input" defaultValue="Ward 14, Hyderabad" /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" defaultValue="arjun.reddy@email.com" /></div>
              <div className="form-group">
                <label className="form-label">Language</label>
                <select className="form-select"><option>English</option><option>Telugu</option><option>Hindi</option><option>Urdu</option></select>
              </div>
              <button className="btn-submit" onClick={() => showToast('Settings saved!')}>Save Changes</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
