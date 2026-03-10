import React from 'react';

export default function ActiveAccounts() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Active Accounts</div>
        <div className="card-action">View All</div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Account</th>
              <th>Type</th>
              <th>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="account-number">0001234567</span></td>
              <td>Current</td>
              <td>1,550.25 KWD</td>
              <td><span className="badge badge-success">Active</span></td>
            </tr>
            <tr>
              <td><span className="account-number">0001234568</span></td>
              <td>Savings</td>
              <td>5,230.00 KWD</td>
              <td><span className="badge badge-success">Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
