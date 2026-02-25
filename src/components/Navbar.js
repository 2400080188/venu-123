import React from 'react';
import '../styles/components.css';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'politicians', label: 'Politicians' },
  { id: 'petitions', label: 'Petitions' },
  { id: 'forum', label: 'Forum' },
  { id: 'events', label: 'Events' },
  { id: 'dashboard', label: 'My Dashboard' },
];

export default function Navbar({ page, setPage, setModal }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage('home')}>
        <span>🏛</span> CivicConnect
      </div>
      <div className="nav-links">
        {links.map((l) => (
          <button
            key={l.id}
            className={`nav-link${page === l.id ? ' active' : ''}`}
            onClick={() => setPage(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>
      <button className="nav-cta" onClick={() => setModal('contact')}>
        Ask a Politician
      </button>
    </nav>
  );
}
