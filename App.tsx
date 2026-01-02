import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import EqubDiscovery from './pages/EqubDiscovery';
import Dashboard from './pages/Dashboard';
import EqubDetail from './pages/EqubDetail';
import CreateEqub from './pages/CreateEqub';
import { User } from './types';
import { getCurrentUser } from './services/store';

const App: React.FC = () => {
  // Simple auth state simulation
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = () => {
    // Simulate login
    setUser(getCurrentUser());
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Layout user={user} onLoginClick={handleLogin} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/browse" element={<EqubDiscovery />} />
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard user={user} /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/create-equb" 
            element={user ? <CreateEqub /> : <Navigate to="/" replace />} 
          />
          <Route path="/equb/:id" element={<EqubDetail user={user} />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
