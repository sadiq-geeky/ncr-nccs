import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="menu-section">
        <div className="menu-label">Main</div>
        <NavLink to="/" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">🏠</span>
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/customers" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">👥</span>
          <span>Customers</span>
        </NavLink>
        <NavLink to="/calls" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">📞</span>
          <span>Active Calls</span>
        </NavLink>
        <div className="menu-item">
          <span className="menu-icon">📊</span>
          <span>Reports</span>
        </div>
      </div>

      <div className="menu-section">
        <div className="menu-label">Services</div>
        <NavLink to="/accounts" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">💳</span>
          <span>Accounts</span>
        </NavLink>
        <NavLink to="/loans" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">🏦</span>
          <span>Loans</span>
        </NavLink>
        <NavLink to="/cards" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">💎</span>
          <span>Cards</span>
        </NavLink>
        <NavLink to="/transactions" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
          <span className="menu-icon">💸</span>
          <span>Transactions</span>
        </NavLink>
      </div>

      <div className="menu-section">
        <div className="menu-label">Support</div>
        <div className="menu-item">
          <span className="menu-icon">📝</span>
          <span>Notes</span>
        </div>
        <div className="menu-item">
          <span className="menu-icon">⚙️</span>
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}
