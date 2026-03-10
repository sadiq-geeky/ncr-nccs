import React from 'react';

export default function StatsGrid() {
  return (
    <div className="grid grid-4">
      <div className="card">
        <div className="stat-card">
          <div className="stat-icon green">💰</div>
          <div className="stat-info">
            <div className="stat-label">Total Balance</div>
            <div className="stat-value">1,550 KWD</div>
            <div className="stat-trend">+5.2% this month</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="stat-card">
          <div className="stat-icon blue">💳</div>
          <div className="stat-info">
            <div className="stat-label">Active Products</div>
            <div className="stat-value">8</div>
            <div className="stat-trend">3 cards, 4 loans, 1 deposit</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="stat-card">
          <div className="stat-icon orange">📊</div>
          <div className="stat-info">
            <div className="stat-label">Transactions</div>
            <div className="stat-value">127</div>
            <div className="stat-trend">Last 30 days</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="stat-card">
          <div className="stat-icon green">⭐</div>
          <div className="stat-info">
            <div className="stat-label">Customer Since</div>
            <div className="stat-value">2020</div>
            <div className="stat-trend">4 years</div>
          </div>
        </div>
      </div>
    </div>
  );
}
