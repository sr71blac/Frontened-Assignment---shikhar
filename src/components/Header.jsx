import React from 'react';
import { Search, Menu, User, Crown } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Find influencers to collaborate with" 
            className="search-input"
          />
          <Search className="search-icon" size={18} />
        </div>
      </div>
      <div className="header-right">
        <button className="btn btn-upgrade">
          <Crown size={16} style={{ marginRight: '6px' }} />
          Upgrade
        </button>
        <button className="btn btn-primary">
          + Create Campaign
        </button>
        <div className="user-profile">
          <User size={18} color="#2563EB" />
        </div>
        <button className="menu-btn">
          <Menu size={24} color="#6B7280" />
        </button>
      </div>
    </header>
  );
};

export default Header;
