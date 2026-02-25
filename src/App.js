import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Modal from './components/Modal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import PoliticiansPage from './pages/PoliticiansPage';
import PetitionsPage from './pages/PetitionsPage';
import ForumPage from './pages/ForumPage';
import EventsPage from './pages/EventsPage';
import DashboardPage from './pages/DashboardPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  const [page, setPage] = useState('auth');
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setPage('home');
  };

  const pages = {
    home: <HomePage setPage={setPage} />,
    politicians: <PoliticiansPage setModal={setModal} />,
    petitions: <PetitionsPage showToast={showToast} />,
    forum: <ForumPage showToast={showToast} />,
    events: <EventsPage showToast={showToast} />,
    dashboard: <DashboardPage showToast={showToast} />,
  };

  if (!isLoggedIn || page === 'auth') {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <>
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
      <Modal type={modal} onClose={() => setModal(null)} showToast={showToast} />
      <Navbar page={page} setPage={setPage} setModal={setModal} />
      <main>{pages[page] || pages.home}</main>
    </>
  );
}
