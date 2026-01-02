import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Wallet } from 'lucide-react';
import { User as UserType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: UserType | null;
  onLogout: () => void;
  onLoginClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, onLoginClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, label }: { to: string; label: string }) => (
    <Link
      to={to}
      className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 ${
        isActive(to)
          ? 'text-brand-blue'
          : 'text-gray-600 hover:text-brand-blue'
      }`}
      onClick={() => setIsMobileMenuOpen(false)}
    >
      {label}
      <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-brand-blue transform transition-transform duration-300 ${isActive(to) ? 'scale-x-100' : 'scale-x-0'}`}></span>
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-darkBlue">
      {/* Navigation Bar - Glass Effect */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center cursor-pointer group" onClick={() => navigate('/')}>
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-teal mr-3 shadow-lg shadow-brand-blue/30 group-hover:scale-105 transition-transform">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                   <path d="m9 12 2 2 4-4" />
                 </svg>
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-brand-darkBlue">
                Yene<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">Equb</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <NavLink to="/" label="Home" />
              <NavLink to="/browse" label="Browse Equbs" />
              {user && <NavLink to="/dashboard" label="Dashboard" />}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <div className="flex items-center pl-4 border-l border-gray-200 space-x-4">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-gray-800">{user.name}</span>
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">{user.role}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-r from-brand-blue to-brand-teal">
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover border-2 border-white" />
                  </div>
                   <button 
                    onClick={onLogout}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="bg-brand-darkBlue text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-brand-darkBlue/20 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-500 hover:text-brand-blue p-2"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute w-full left-0 shadow-xl">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700">Home</Link>
              <Link to="/browse" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700">Browse Equbs</Link>
              {user && <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700">Dashboard</Link>}
              
              <div className="pt-4 mt-2 border-t border-gray-100">
                {user ? (
                  <div className="flex items-center justify-between px-4">
                    <div className="flex items-center space-x-3">
                      <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full border border-gray-200" />
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-gray-800">{user.name}</span>
                        <span className="text-xs text-gray-500">{user.email}</span>
                      </div>
                    </div>
                    <button onClick={onLogout} className="text-sm text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full">Logout</button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                        onLoginClick();
                        setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-brand-blue text-white py-3 rounded-xl font-bold shadow-lg shadow-brand-blue/20"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-blue mr-2 flex items-center justify-center text-white font-bold">Y</div>
                <span className="font-heading font-bold text-xl text-brand-darkBlue">YeneEqub</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Modernizing traditional Ethiopian finance with secure, digital rotational savings circles.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-brand-darkBlue mb-4">Platform</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><Link to="/browse" className="hover:text-brand-blue transition-colors">Browse Equbs</Link></li>
                <li><Link to="/create" className="hover:text-brand-blue transition-colors">Start Hosting</Link></li>
                <li><Link to="/how-it-works" className="hover:text-brand-blue transition-colors">How it Works</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-brand-darkBlue mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><Link to="/help" className="hover:text-brand-blue transition-colors">Help Center</Link></li>
                <li><Link to="/safety" className="hover:text-brand-blue transition-colors">Trust & Safety</Link></li>
                <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-brand-darkBlue mb-4">Partners</h4>
              <div className="flex flex-wrap gap-2">
                 <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs font-bold border border-gray-200">Telebirr</span>
                 <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs font-bold border border-gray-200">EthSwitch</span>
                 <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs font-bold border border-gray-200">CBE Birr</span>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Yene Equb Technologies. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-600">Privacy</a>
              <a href="#" className="hover:text-gray-600">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;