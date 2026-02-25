import React, { useEffect } from 'react';
import '../styles/components.css';

export default function Toast({ msg, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2800);
    return () => clearTimeout(t);
  }, [onClose]);

  return <div className="toast">✓ {msg}</div>;
}
