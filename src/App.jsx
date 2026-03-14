import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';
import AddWaste from './pages/AddWaste';
import Matches from './pages/Matches';

function App() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setAuth(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const logout = () => {
    setAuth(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const isAuthPage = ['/', '/login', '/register', '/marketplace'].includes(location.pathname);
  const showSidebar = auth && !isAuthPage;

  return (
    <div className="min-h-screen bg-background">
      <Navbar auth={auth} user={user} logout={logout} />

      <div className="flex pt-16">
        {showSidebar && <Sidebar />}
        <main className={`flex-1 ${showSidebar ? 'ml-0 p-6 lg:p-8' : ''}`}>
          <Routes>
            <Route path="/" element={<Landing auth={auth} />} />
            <Route path="/login" element={<Login setAuth={setAuth} setUser={setUser} />} />
            <Route path="/register" element={<Register setAuth={setAuth} setUser={setUser} />} />
            <Route path="/marketplace" element={<Marketplace auth={auth} />} />
            <Route path="/dashboard" element={<ProtectedRoute auth={auth}><Dashboard user={user} /></ProtectedRoute>} />
            <Route path="/add-waste" element={<ProtectedRoute auth={auth}><AddWaste /></ProtectedRoute>} />
            <Route path="/matches" element={<ProtectedRoute auth={auth}><Matches /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
