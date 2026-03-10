import React from 'react';

const mockTransactions = [
  { id: 'TRX-9821', date: '2023-11-04 14:30', desc: 'POS Purchase - Starbucks Salmiya', amount: '-3.500 KWD', status: 'Completed', type: 'debit' },
  { id: 'TRX-9820', date: '2023-11-03 09:15', desc: 'Salary Deposit - Ministry of Ed', amount: '+1,250.000 KWD', status: 'Completed', type: 'credit' },
  { id: 'TRX-9819', date: '2023-11-02 18:45', desc: 'Online Transfer to Ahmad Y.', amount: '-150.000 KWD', status: 'Completed', type: 'debit' },
  { id: 'TRX-9818', date: '2023-11-01 12:00', desc: 'ATM Withdrawal - Branch 4', amount: '-50.000 KWD', status: 'Completed', type: 'debit' },
  { id: 'TRX-9817', date: '2023-10-30 08:30', desc: 'Subscription - Netflix', amount: '-4.000 KWD', status: 'Pending', type: 'debit' },
  { id: 'TRX-9816', date: '2023-10-28 16:20', desc: 'Refund - Amazon UK', amount: '+24.500 KWD', status: 'Completed', type: 'credit' },
];

export default function TransactionsView() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Transaction History</div>
        <div className="card-action">Download Statement ⬇️</div>
      </div>
      <div className="table-container">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB', color: '#6B7280' }}>
              <th style={{ padding: '1rem' }}>Transaction ID</th>
              <th style={{ padding: '1rem' }}>Date & Time</th>
              <th style={{ padding: '1rem' }}>Description</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Amount</th>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockTransactions.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #E5E7EB' }}>
                <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>{t.id}</td>
                <td style={{ padding: '1rem', color: '#6B7280', fontSize: '0.875rem' }}>{t.date}</td>
                <td style={{ padding: '1rem', color: '#4B5563' }}>{t.desc}</td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: t.type === 'credit' ? '#10B981' : '#1A1A1A' }}>
                  {t.amount}
                </td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <span className={`badge badge-${t.status === 'Completed' ? 'success' : 'warning'}`}>
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
