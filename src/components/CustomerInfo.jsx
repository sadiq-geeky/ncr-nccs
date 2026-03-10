import React from 'react';

export default function CustomerInfo() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Customer Information</div>
        <div className="card-action">Edit</div>
      </div>

      <div className="info-list">
        <div className="info-item">
          <span className="info-label">Full Name</span>
          <span className="info-value">Fahad Abdullah</span>
        </div>
        <div className="info-item">
          <span className="info-label">Arabic Name</span>
          <span className="info-value">فهد عبدالله</span>
        </div>
        <div className="info-item">
          <span className="info-label">Date of Birth</span>
          <span className="info-value">1990-01-01</span>
        </div>
        <div className="info-item">
          <span className="info-label">Civil ID</span>
          <span className="info-value">000000000000</span>
        </div>
        <div className="info-item">
          <span className="info-label">Nationality</span>
          <span className="info-value">Generic</span>
        </div>
        <div className="info-item">
          <span className="info-label">Marital Status</span>
          <span className="info-value">Single</span>
        </div>
      </div>
    </div>
  );
}
