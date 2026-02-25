import React, { useState } from 'react';
import Steps from '../Steps';
import '../../styles/auth.css';

export default function PoliticianRegister({ onBack, onSwitch }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleOtp = (i, val) => {
    const next = [...otp]; next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 5) document.getElementById(`otp-p-${i + 1}`)?.focus();
  };

  if (done) return (
    <div className="auth-box politician-panel">
      <div className="success-box">
        <div className="success-icon">⏳</div>
        <div className="success-title">Application Submitted</div>
        <p className="success-desc">
          Your registration is under review by the CivicConnect verification team.
          Approval typically takes <strong>2–3 business days</strong>. You will receive a
          confirmation on your official email.
        </p>
        <button className="btn-continue gold" onClick={onBack}>← Back to Home</button>
      </div>
    </div>
  );

  return (
    <div className="auth-box politician-panel">
      <button className="back-btn" onClick={step === 0 ? onBack : () => setStep((p) => p - 1)}>
        ← {step === 0 ? 'Back' : 'Previous'}
      </button>
      <div className="role-badge badge-politician">🏛 Official Registration</div>
      <Steps steps={['Profile', 'Verify', 'Documents']} current={step} />

      {step === 0 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Register as Official</div>
          <p className="auth-sub" style={{ marginBottom: 20 }}>Create your verified politician profile on CivicConnect</p>
          <div className="verify-info">
            <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>ℹ️</span>
            <div><strong>Verification Required</strong>All politician accounts are manually reviewed to ensure only genuine elected officials are registered.</div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="Anika" /></div>
            <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Sharma" /></div>
          </div>
          <div className="form-group">
            <label className="form-label">Official Role</label>
            <select className="form-select">
              <option>Member of Parliament (MP)</option>
              <option>Member of Legislative Assembly (MLA)</option>
              <option>Municipal Councillor</option>
              <option>Mayor</option>
              <option>Minister</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Constituency</label>
            <select className="form-select">
              <option>Hyderabad South</option>
              <option>Secunderabad</option>
              <option>LB Nagar</option>
              <option>Warangal East</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Political Party</label><input className="form-input" placeholder="e.g. INC, BJP, TRS, TDP…" /></div>
          <div className="form-group">
            <label className="form-label">Official Government Email</label>
            <div className="input-wrap"><span className="input-icon">✉</span><input className="form-input" placeholder="official@telangana.gov.in" /></div>
            <div className="form-hint">Must be a .gov.in or official party-verified email address.</div>
          </div>
          <button className="btn-continue gold" onClick={() => setStep(1)}>Continue →</button>
          <div className="toggle-link politician-toggle" style={{ marginTop: 20 }}>Already registered? <button onClick={onSwitch}>Sign in</button></div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Verify Identity</div>
          <p className="auth-sub" style={{ marginBottom: 24 }}>Enter the 6-digit OTP sent to your official email</p>
          <div className="otp-group">
            {otp.map((v, i) => (
              <input key={i} id={`otp-p-${i}`} className="otp-input" maxLength={1} value={v} onChange={(e) => handleOtp(i, e.target.value)} style={{ borderColor: 'var(--gold)' }} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <button style={{ background: 'none', border: 'none', color: '#a67c2e', fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Resend OTP in 0:52</button>
          </div>
          <button className="btn-continue gold" onClick={() => setStep(2)}>Verify & Continue →</button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Upload Documents</div>
          <p className="auth-sub" style={{ marginBottom: 20 }}>Provide proof of election for profile verification</p>
          <div className="form-group">
            <label className="form-label">Aadhaar Card Number</label>
            <input className="form-input" placeholder="XXXX XXXX XXXX" />
            <div className="form-hint">12-digit Aadhaar number for identity link</div>
          </div>
          <div className="form-group">
            <label className="form-label">Election Commission ID / EPIC</label>
            <input className="form-input" placeholder="ECI Voter ID / EPIC number" />
          </div>
          <div className="form-group">
            <label className="form-label">Upload Election Certificate</label>
            <div style={{ border: '2px dashed var(--gold)', borderRadius: 6, padding: '20px', textAlign: 'center', background: 'var(--gold-pale)', cursor: 'pointer' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>📄</div>
              <div style={{ fontSize: '0.82rem', color: '#8a5a10', fontWeight: 500 }}>Click to upload or drag & drop</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 3 }}>PDF, JPG, PNG — max 5MB</div>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Set Password</label>
            <input className="form-input" type="password" placeholder="Min. 8 characters" />
          </div>
          <button className="btn-continue gold" onClick={() => setDone(true)}>Submit for Verification →</button>
        </>
      )}
    </div>
  );
}
