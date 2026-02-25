import React, { useState } from 'react';
import LeftPanel from '../components/auth/LeftPanel';
import RoleSelector from '../components/auth/RoleSelector';
import CitizenLogin from '../components/auth/CitizenLogin';
import CitizenRegister from '../components/auth/CitizenRegister';
import PoliticianLogin from '../components/auth/PoliticianLogin';
import PoliticianRegister from '../components/auth/PoliticianRegister';
import '../styles/auth.css';

export default function AuthPage({ onLogin }) {
  const [screen, setScreen] = useState('role');

  const handleRoleSelect = (role, mode = 'register') => {
    setScreen(`${role}-${mode}`);
  };

  const leftRole = screen.startsWith('politician') ? 'politician' : 'citizen';

  const renderScreen = () => {
    switch (screen) {
      case 'role':
        return <RoleSelector onSelect={handleRoleSelect} />;
      case 'citizen-login':
        return <CitizenLogin onBack={() => setScreen('role')} onSwitch={() => setScreen('citizen-register')} onLogin={onLogin} />;
      case 'citizen-register':
        return <CitizenRegister onBack={() => setScreen('role')} onSwitch={() => setScreen('citizen-login')} onLogin={onLogin} />;
      case 'politician-login':
        return <PoliticianLogin onBack={() => setScreen('role')} onSwitch={() => setScreen('politician-register')} onLogin={onLogin} />;
      case 'politician-register':
        return <PoliticianRegister onBack={() => setScreen('role')} onSwitch={() => setScreen('politician-login')} />;
      default:
        return null;
    }
  };

  return (
    <div className="auth-root">
      <LeftPanel role={leftRole} />
      <div className="auth-right">
        {renderScreen()}
      </div>
    </div>
  );
}
