import React from 'react';
import logo from '../assets/logo.gif';

export default function TopNav() {
  return (
    <nav className="top-nav">
      <div className="logo-section">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className="top-nav-right">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search customers, accounts..." />
        </div>

        <div className="user-info">
          <div className="user-avatar">MS</div>
          <div className="user-details">
            <div className="user-name">Muhammad Sadiq</div>
            <div className="user-role">Agent</div>
          </div>
        </div>
      </div>
    </nav>
  );
}
