import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Layers, Menu, X, ChevronDown } from 'lucide-react';

const Navbar = ({ auth, user, logout }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 h-16 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="bg-primary p-1.5 rounded-lg">
            <Layers className="text-white w-5 h-5" />
          </div>
          <span className="font-heading font-bold text-lg text-secondary">
            Symbio<span className="text-primary">Tech</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/marketplace" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive('/marketplace') ? 'text-primary bg-primary/5' : 'text-textSec hover:text-secondary hover:bg-gray-50'
          }`}>
            Marketplace
          </Link>
          {auth && (
            <>
              <Link to="/dashboard" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/dashboard') ? 'text-primary bg-primary/5' : 'text-textSec hover:text-secondary hover:bg-gray-50'
              }`}>
                Dashboard
              </Link>
              <Link to="/matches" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/matches') ? 'text-primary bg-primary/5' : 'text-textSec hover:text-secondary hover:bg-gray-50'
              }`}>
                Matches
              </Link>
            </>
          )}
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {auth ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">{user?.name?.[0] || 'U'}</span>
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-secondary">{user?.name || 'User'}</p>
                  <p className="text-textSec">{user?.type || 'Industry'}</p>
                </div>
              </div>
              <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-600 font-medium px-3 py-2 hover:bg-red-50 rounded-lg transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-textSec hover:text-secondary px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-5">
                Register Industry
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-5 h-5 text-textSec" /> : <Menu className="w-5 h-5 text-textSec" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1 shadow-lg">
          <Link to="/marketplace" className="block px-4 py-2.5 text-sm font-medium text-textSec hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Marketplace</Link>
          {auth ? (
            <>
              <Link to="/dashboard" className="block px-4 py-2.5 text-sm font-medium text-textSec hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/matches" className="block px-4 py-2.5 text-sm font-medium text-textSec hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Matches</Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block px-4 py-2.5 text-sm font-medium text-textSec hover:bg-gray-50 rounded-lg" onClick={() => setMenuOpen(false)}>Sign In</Link>
              <Link to="/register" className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg" onClick={() => setMenuOpen(false)}>Register Industry</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
