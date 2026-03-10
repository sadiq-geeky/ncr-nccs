import React, { useState } from 'react';

const mockTransactions = [
  { id: 'GL-9988211', date: '2023-11-20 14:32', description: 'POS Purchase - IKEA Avenues', customer: 'Fatima Naser', account: 'ACC-1002938', amount: '-145.500 KWD', type: 'debit', status: 'Completed' },
  { id: 'GL-9988210', date: '2023-11-20 12:15', description: 'Salary Deposit - KOC', customer: 'Sara Ali', account: 'ACC-1002934', amount: '+2,850.000 KWD', type: 'credit', status: 'Completed' },
  { id: 'GL-9988209', date: '2023-11-19 18:45', description: 'Online Transfer - Beneficiary XYZ', customer: 'Ahmad Yaseen', account: 'ACC-1002937', amount: '-500.000 KWD', type: 'debit', status: 'Completed' },
  { id: 'GL-9988208', date: '2023-11-19 09:30', description: 'ATM Cash Withdrawal - Salmiya Br', customer: 'Layla Saad', account: 'ACC-1002936', amount: '-20.000 KWD', type: 'debit', status: 'Completed' },
  { id: 'GL-9988207', date: '2023-11-18 16:10', description: 'Monthly Loan Repayment', customer: 'Jassim Mubarak', account: 'LN-88421', amount: '-450.000 KWD', type: 'debit', status: 'Processing' },
  { id: 'GL-9988206', date: '2023-11-18 10:05', description: 'Refund - Online Merchant', customer: 'Omar Khalid', account: 'ACC-1002935', amount: '+12.500 KWD', type: 'credit', status: 'Completed' },
];

export default function TransactionsList() {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = mockTransactions.filter(t => 
    Object.values(t).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Global Ledger</h1>
        <p className="page-subtitle">Real-time tracking of all inbound and outbound transactions.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">Transaction Log</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '8px',
                border: '1px solid #E5E7EB', outline: 'none', fontSize: '0.875rem',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#004E42'}
              onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
            />
          </div>
        </div>
        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB', color: '#6B7280' }}>
                <th style={{ padding: '1rem' }}>TXN Ref</th>
                <th style={{ padding: '1rem' }}>Date/Time</th>
                <th style={{ padding: '1rem' }}>Description</th>
                <th style={{ padding: '1rem' }}>Customer/Account</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((t) => (
                <tr key={t.id} style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>{t.id}</td>
                  <td style={{ padding: '1rem', color: '#6B7280' }}>{t.date}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{t.description}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>
                    <div style={{ fontWeight: 500, color: '#1A1A1A' }}>{t.customer}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{t.account}</div>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: t.type === 'credit' ? '#10B981' : '#1A1A1A' }}>
                    {t.amount}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <span className={`badge badge-${t.status === 'Completed' ? 'success' : 'warning'}`}>{t.status}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>No transactions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
