import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedBackground from '@/components/animations/AnimatedBackground';
import PageTransition from '@/components/animations/PageTransition';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import Dashboard from '@/components/Dashboard';
import LoginPage from '@/components/LoginPage';
import AIChatbot from '@/components/AIChatbot';
import { roleById, type RoleId } from '@/data/roles';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentRole, setCurrentRole] = useState<RoleId>('candidate');

  useEffect(() => {
    const saved = localStorage.getItem('mt-role');
    if (saved) {
      setCurrentRole(saved as RoleId);
      setLoggedIn(true);
    }
  }, []);

  function handleLogin(role: RoleId) {
    setCurrentRole(role);
    setLoggedIn(true);
    localStorage.setItem('mt-role', role);
  }

  function handleLogout() {
    setLoggedIn(false);
    localStorage.removeItem('mt-role');
  }

  const activeRole = roleById(currentRole);

  const bgVariant = currentRole === 'candidate' ? 'candidate' : currentRole === 'recruiter' ? 'recruiter' : currentRole === 'company' ? 'employer' : 'dashboard';

  if (!loggedIn) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatedBackground variant="auth" accent={activeRole?.accent} />
        <LoginPage onLogin={handleLogin} />
        {/* Chatbot available even before login — default role */}
        {activeRole && <AIChatbot currentRole={activeRole} />}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative min-h-screen text-[var(--color-ink)]"
    >
      <AnimatedBackground variant={bgVariant} accent={activeRole.accent} />
      <div className="relative flex min-h-screen">
        <Sidebar role={activeRole} onLogout={handleLogout} />
        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar role={activeRole} />
          <main className="flex-1 overflow-x-hidden">
            <PageTransition key={currentRole} className="h-full">
              <Dashboard role={activeRole} />
            </PageTransition>
          </main>
        </div>
      </div>
      <AIChatbot currentRole={activeRole} />
    </motion.div>
  );
}

export default App;