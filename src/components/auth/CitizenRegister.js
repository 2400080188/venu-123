import React, { useState } from 'react';
import Steps from '../Steps';
import '../../styles/auth.css';

export default function CitizenRegister({ onBack, onSwitch, onLogin }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', constituency: '', agree: false });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const f = (k) => (e) => setForm((p) => ({ ...p, [k]: k === 'agree' ? e.target.checked : e.target.value }));

  const handleOtp = (i, val) => {
    const next = [...otp]; next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 5) document.getElementById(`otp-c-${i + 1}`)?.focus();
  };

  if (step === 3) return (
    <div className="auth-box">
      <div className="success-box">
        <div className="success-icon">🎉</div>
        <div className="success-title">You're registered!</div>
        <p className="success-desc">Your citizen account for <strong>{form.constituency || 'Hyderabad'}</strong> has been created. Start connecting with your representatives today.</p>
        <button className="btn-continue" onClick={onLogin}>Go to Dashboard →</button>
      </div>
    </div>
  );

  return (
    <div className="auth-box">
      <button className="back-btn" onClick={step === 0 ? onBack : () => setStep((p) => p - 1)}>
        ← {step === 0 ? 'Back' : 'Previous'}
      </button>
      <div className="role-badge badge-citizen">🙋 Citizen Registration</div>
      <Steps steps={['Details', 'Verify', 'Constituency']} current={step} />

      {step === 0 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Create Your Account</div>
          <p className="auth-sub" style={{ marginBottom: 24 }}>Join as a citizen and connect with your representatives</p>
          <div className="form-row">
            <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="Arjun" value={form.firstName} onChange={f('firstName')} /></div>
            <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Reddy" value={form.lastName} onChange={f('lastName')} /></div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-wrap"><span className="input-icon">✉</span><input className="form-input" placeholder="you@email.com" value={form.email} onChange={f('email')} /></div>
          </div>
          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <div className="input-wrap"><span className="input-icon">📱</span><input className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={f('phone')} /></div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrap"><span className="input-icon">🔒</span><input className="form-input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={f('password')} /></div>
            <div className="form-hint">Use uppercase, number &amp; symbol for stronger security.</div>
          </div>
          <div className="checkbox-wrap">
            <input type="checkbox" id="c-terms" checked={form.agree} onChange={f('agree')} />
            <label className="checkbox-label" htmlFor="c-terms">I agree to CivicConnect's <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
          </div>
          <button className="btn-continue" disabled={!form.email || !form.firstName || !form.agree} onClick={() => setStep(1)}>Continue →</button>
          <div className="toggle-link" style={{ marginTop: 20 }}>Already registered? <button onClick={onSwitch}>Sign in</button></div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Verify Your Number</div>
          <p className="auth-sub" style={{ marginBottom: 24 }}>We sent a 6-digit OTP to <strong>{form.phone || '+91 98765 43210'}</strong></p>
          <div className="otp-group">
            {otp.map((v, i) => (
              <input key={i} id={`otp-c-${i}`} className="otp-input" maxLength={1} value={v} onChange={(e) => handleOtp(i, e.target.value)} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <button style={{ background: 'none', border: 'none', color: 'var(--blue-light)', fontSize: '0.82rem', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Resend OTP in 0:45</button>
          </div>
          <button className="btn-continue" onClick={() => setStep(2)}>Verify OTP →</button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="auth-heading" style={{ fontSize: '1.5rem', marginBottom: 4 }}>Your Constituency</div>
          <p className="auth-sub" style={{ marginBottom: 24 }}>Help us connect you to the right representatives</p>
          <div className="form-group"><label className="form-label">State</label><select className="form-select" defaultValue="Telangana"><option>Telangana</option><option>Andhra Pradesh</option><option>Maharashtra</option></select></div>
          <div className="form-group"><label className="form-label">District</label><select className="form-select" defaultValue="Hyderabad"><option>Hyderabad</option><option>Rangareddy</option><option>Medchal</option></select></div>
          <div className="form-group">
            <label className="form-label">Constituency / Ward</label>
            <select className="form-select" value={form.constituency} onChange={f('constituency')}>
              <option value="">Select…</option>
              <option>Hyderabad South</option>
              <option>Secunderabad</option>
              <option>Ward 14 – Banjara Hills</option>
              <option>LB Nagar</option>
              <option>Warangal East</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Pincode</label><input className="form-input" placeholder="500034" /></div>
          <button className="btn-continue" onClick={() => setStep(3)}>Complete Registration →</button>
        </>
      )}
    </div>
  );
}
