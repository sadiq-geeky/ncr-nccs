import React from 'react';

export default function QuickActions() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Quick Actions</div>
      </div>

      <div className="quick-actions">
        <div className="quick-action">
          <span className="quick-action-icon">💸</span>
          <span className="quick-action-label">New Transfer</span>
        </div>
        <div className="quick-action">
          <span className="quick-action-icon">💳</span>
          <span className="quick-action-label">Block Card</span>
        </div>
        <div className="quick-action">
          <span className="quick-action-icon">🔄</span>
          <span className="quick-action-label">Request Statement</span>
        </div>
        <div className="quick-action">
          <span className="quick-action-icon">📄</span>
          <span className="quick-action-label">Open Document</span>
        </div>
        <div className="quick-action">
          <span className="quick-action-icon">🔐</span>
          <span className="quick-action-label">Reset PIN</span>
        </div>
        <div className="quick-action">
          <span className="quick-action-icon">📧</span>
          <span className="quick-action-label">Send Email</span>
        </div>
      </div>
    </div>
  );
}
