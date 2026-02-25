import React from 'react';
import events from '../data/events';
import '../styles/components.css';

const eventStyles = `
.event-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 6px; padding: 22px 24px; display: flex; gap: 20px; align-items: flex-start; box-shadow: var(--shadow-sm); transition: transform 0.15s; margin-bottom: 14px; }
.event-card:hover { transform: translateY(-2px); }
.event-date-box { background: var(--blue); color: #fff; border-radius: 6px; padding: 10px 14px; text-align: center; min-width: 56px; flex-shrink: 0; }
.event-month { font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.75; }
.event-day { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; line-height: 1; }
.event-title { font-weight: 700; font-size: 0.98rem; margin-bottom: 4px; color: var(--ink); }
.event-meta { font-size: 0.8rem; color: var(--muted); }
.event-body { flex: 1; }
`;

export default function EventsPage({ showToast }) {
  return (
    <div className="page">
      <style>{eventStyles}</style>
      <div className="breadcrumb">
        <span>Home</span><span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-cur">Events</span>
      </div>
      <div className="page-title">Town Halls &amp; Public Events</div>
      <div className="page-subtitle">Attend meetings, consultations, and public hearings near you</div>

      <div className="tabs">
        {['Upcoming', 'Past', 'My Registrations'].map((t) => (
          <button key={t} className={`tab${t === 'Upcoming' ? ' active' : ''}`}>{t}</button>
        ))}
      </div>

      {events.map((e) => (
        <div className="event-card" key={e.id}>
          <div className="event-date-box">
            <div className="event-month">{e.month}</div>
            <div className="event-day">{e.day}</div>
          </div>
          <div className="event-body">
            <div className="event-title">{e.title}</div>
            <div className="event-meta">📍 {e.meta}</div>
          </div>
          <button
            className="btn-sm btn-blue"
            style={{ flex: 'none', padding: '9px 18px' }}
            onClick={() => showToast('Registered for event!')}
          >
            Register
          </button>
        </div>
      ))}

      <hr className="section-line" />
      <div className="page-title" style={{ fontSize: '1.3rem' }}>Suggest an Event</div>
      <div className="card" style={{ marginTop: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Event Title</label>
            <input className="form-input" placeholder="e.g. Drainage Issue Meeting" />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input className="form-input" placeholder="Neighbourhood / venue" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-textarea" placeholder="Describe the purpose..." />
        </div>
        <button className="btn-submit" onClick={() => showToast('Event suggestion submitted!')}>
          Submit Suggestion
        </button>
      </div>
    </div>
  );
}
