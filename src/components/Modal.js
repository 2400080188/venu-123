import React from 'react';
import politicians from '../data/politicians';
import '../styles/components.css';

export default function Modal({ type, onClose, showToast }) {
  if (!type) return null;

  const content = {
    message: {
      title: 'Send a Message',
      body: (
        <>
          <div className="form-group">
            <label className="form-label">To</label>
            <select className="form-select">
              {politicians.map((p) => (
                <option key={p.id}>{p.name} — {p.role}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input className="form-input" placeholder="Brief subject..." />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-textarea" placeholder="Write your message..." />
          </div>
        </>
      ),
    },
    contact: {
      title: 'Ask a Politician',
      body: (
        <>
          <div className="form-group">
            <label className="form-label">Your Question</label>
            <textarea className="form-textarea" style={{ minHeight: 120 }} placeholder="What would you like to ask your representative?" />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select">
              <option>Infrastructure</option>
              <option>Health</option>
              <option>Education</option>
              <option>Transport</option>
              <option>Other</option>
            </select>
          </div>
        </>
      ),
    },
    profile: {
      title: 'Politician Profile',
      body: (
        <div>
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>👩</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--blue)' }}>
              Anika Sharma
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.88rem', marginBottom: 20 }}>
              Member of Parliament · Hyderabad South · INC
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[['Sessions', '42/50'], ['Bills Introduced', '7'], ['Citizen Rating', '⭐ 4.1/5'], ['Years in Office', '6']].map(([l, v]) => (
              <div key={l} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 6, padding: 16, textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: 'var(--blue)' }}>{v}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  };

  const c = content[type] || content.message;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{c.title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {c.body}
        {type !== 'profile' && (
          <button
            className="btn-submit"
            style={{ marginTop: 8, width: '100%' }}
            onClick={() => { showToast('Message sent successfully!'); onClose(); }}
          >
            Send Message
          </button>
        )}
      </div>
    </div>
  );
}
