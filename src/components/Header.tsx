import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Library, Settings, BarChart3 } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            SocialPay
          </Link>
          
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <Home size={18} />
              Home
            </Link>
            <Link 
              to="/dashboard" 
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
            >
              <BarChart3 size={18} />
              Dashboard
            </Link>
            <Link 
              to="/content" 
              className={`nav-link ${isActive('/content') ? 'active' : ''}`}
            >
              <Library size={18} />
              Content
            </Link>
            <Link 
              to="/admin" 
              className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
            >
              <Settings size={18} />
              Admin
            </Link>
            
            <ConnectButton />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;