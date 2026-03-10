import React from 'react';

export default function ContactInfo() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Contact Information</div>
        <div className="card-action">Edit</div>
      </div>

      <div className="info-list">
        <div className="info-item">
          <span className="info-label">Mobile</span>
          <span className="info-value">+973 00000000</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email</span>
          <span className="info-value">fahad@example.com</span>
        </div>
        <div className="info-item">
          <span className="info-label">Address</span>
          <span className="info-value">Building 1, Street 1</span>
        </div>
        <div className="info-item">
          <span className="info-label">City</span>
          <span className="info-value">Asima</span>
        </div>
        <div className="info-item">
          <span className="info-label">Country</span>
          <span className="info-value">Kuwait</span>
        </div>
        <div className="info-item">
          <span className="info-label">Preferred Language</span>
          <span className="info-value">English</span>
        </div>
      </div>
    </div>
  );
}
