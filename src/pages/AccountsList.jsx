import React, { useState } from 'react';

const mockAccounts = [
  { id: 'ACC-1002934', customerName: 'Sara Ali', type: 'Current Account', balance: '2,450.000 KWD', status: 'Active', sortCode: '30-10-21', opened: '10/01/2021', tier: 'Gold' },
  { id: 'ACC-1002935', customerName: 'Omar Khalid', type: 'Savings Account', balance: '15,200.500 KWD', status: 'Active', sortCode: '30-10-21', opened: '14/05/2018', tier: 'Platinum' },
  { id: 'ACC-1002936', customerName: 'Layla Saad', type: 'Business Account', balance: '85,400.000 KWD', status: 'Active', sortCode: '10-20-55', opened: '02/11/2022', tier: 'Corporate' },
  { id: 'ACC-1002937', customerName: 'Ahmad Yaseen', type: 'Current Account', balance: '120.000 KWD', status: 'Dormant', sortCode: '20-15-11', opened: '22/08/2015', tier: 'Standard' },
  { id: 'ACC-1002938', customerName: 'Fatima Naser', type: 'Fixed Deposit', balance: '50,000.000 KWD', status: 'Active', sortCode: '30-10-21', opened: '18/02/2024', tier: 'Premium' },
];

export default function AccountsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccount, setSelectedAccount] = useState(null);

  const filtered = mockAccounts.filter(a => 
    Object.values(a).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Accounts</h1>
        <p className="page-subtitle">Overview of all registered bank accounts.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">All Accounts</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search accounts..." 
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
                <th style={{ padding: '1rem' }}>Account Number</th>
                <th style={{ padding: '1rem' }}>Customer Name</th>
                <th style={{ padding: '1rem' }}>Account Type</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Balance</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((a) => (
                <tr 
                  key={a.id} 
                  style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.2s', cursor: 'pointer' }}
                  title="Click to view details"
                  onClick={() => setSelectedAccount(a)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'} 
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#F0FDF4', color: '#16A34A', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem' }}>
                        {a.type.includes('Business') ? '🏢' : (a.type.includes('Savings') ? '🌱' : '💼')}
                      </div>
                      {a.id}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: '#4B5563', fontWeight: 500 }}>{a.customerName}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{a.type}</td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: '#1A1A1A' }}>{a.balance}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${a.status === 'Active' ? 'success' : 'warning'}`}>{a.status}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>No accounts found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAccount && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999,
          animation: 'fadeIn 0.2s ease-out'
        }} onClick={() => setSelectedAccount(null)}>
          <div style={{
            background: '#ffffff', borderRadius: '24px', width: '90%', maxWidth: '900px',
            maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem 2rem',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative',
            animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem'
          }} onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedAccount(null)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '36px', height: '36px', borderRadius: '50%', background: '#F3F4F6', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', cursor: 'pointer', color: '#4B5563', transition: 'background 0.2s', zIndex: 10 }}
              onMouseEnter={e => e.currentTarget.style.background = '#E5E7EB'}
              onMouseLeave={e => e.currentTarget.style.background = '#F3F4F6'}
            >
              ✕
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid #E5E7EB' }}>
              <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: 'linear-gradient(135deg, #0f172a, #334155)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', boxShadow: '0 10px 15px -3px rgba(15, 23, 42, 0.3)' }}>
                {selectedAccount.type.includes('Business') ? '🏢' : (selectedAccount.type.includes('Savings') ? '🌱' : '💼')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.2rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#111827', fontWeight: '800' }}>{selectedAccount.type}</h2>
                  <span className={`badge badge-${selectedAccount.status === 'Active' ? 'success' : 'warning'}`} style={{ fontSize: '0.8rem', padding: '0.25rem 0.6rem' }}>{selectedAccount.status}</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: '#6B7280', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: '500' }}>{selectedAccount.id}</span>
                  <span style={{ color: '#D1D5DB' }}>|</span>
                  <span style={{ fontWeight: '500' }}>{selectedAccount.customerName}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1fr)', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: '#F9FAFB', borderRadius: '16px', padding: '1.25rem', border: '1px solid #F3F4F6' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem', fontWeight: '600' }}>Available Balance</div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: '#111827', lineHeight: 1 }}>{selectedAccount.balance}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem', display: 'flex', gap: '2rem' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Account Tier</div>
                      <div style={{ fontWeight: '600', color: '#374151' }}>{selectedAccount.tier}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Sort Code</div>
                      <div style={{ fontWeight: '600', color: '#374151' }}>{selectedAccount.sortCode}</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem' }}>📅</span> Date Opened
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>{selectedAccount.opened}</div>
                  </div>
                  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem' }}>🛡️</span> Overdraft
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: '700', color: '#111827' }}>Not Eligible</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#111827' }}>Quick Actions</h3>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#0f172a', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(15, 23, 42, 0.2)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <span style={{ fontSize: '1.1rem' }}>💸</span> Transfer Funds
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>📥</span> Download Statement
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>💳</span> Link New Card
                </button>

                <button style={{ width: '100%', padding: '0.8rem', background: '#FFF1F2', color: '#BE123C', border: '1px solid #FFE4E6', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', marginTop: 'auto' }}>
                  Freeze Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </main>
  );
}
