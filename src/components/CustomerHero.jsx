import React from 'react';

export default function CustomerHero() {
  return (
    <div className="customer-hero">
      <div className="customer-hero-content">
        <div className="customer-avatar-hero">FA</div>

        <div className="customer-info-hero">
          <div className="customer-name-hero">Fahad Abdullah</div>
          <div className="customer-meta">
            <div className="meta-item">
              <span>🆔</span>
              <span>CIF: 1000000</span>
            </div>
            <div className="meta-item">
              <span>📍</span>
              <span>Asima , Kuwait</span>
            </div>
            <div className="meta-item">
              <span>✅</span>
              <span>Verified Customer</span>
            </div>
          </div>
        </div>

        <div className="customer-actions">
          <button className="btn btn-secondary">
            <span>💬</span>
            <span>Message</span>
          </button>
        </div>
      </div>
    </div>
  );
}
