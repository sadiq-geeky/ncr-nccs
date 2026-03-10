import React, { useState } from 'react';

const mockLoans = [
  { id: 'LN-88421', customerName: 'Jassim Mubarak', type: 'Personal Loan', amount: '15,000 KWD', term: '48 Months', status: 'Active', progress: 65, rate: '4.5%', nextPayment: '250 KWD on 15/04/26' },
  { id: 'LN-88422', customerName: 'Sara Ali', type: 'Car Loan', amount: '8,500 KWD', term: '36 Months', status: 'Pending Approval', progress: 0, rate: '5.2%', nextPayment: '-' },
  { id: 'LN-88423', customerName: 'Layla Saad', type: 'Mortgage', amount: '120,000 KWD', term: '180 Months', status: 'Active', progress: 12, rate: '3.8%', nextPayment: '850 KWD on 01/04/26' },
  { id: 'LN-88424', customerName: 'Omar Khalid', type: 'Personal Loan', amount: '5,000 KWD', term: '24 Months', status: 'Closed', progress: 100, rate: '6.0%', nextPayment: '-' },
];

export default function LoansList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLoan, setSelectedLoan] = useState(null);

  const filtered = mockLoans.filter(l => 
    Object.values(l).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Loans</h1>
        <p className="page-subtitle">Directory of all active and pending loans.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">Loan Applications</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search loans..." 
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
                <th style={{ padding: '1rem' }}>Loan ID</th>
                <th style={{ padding: '1rem' }}>Customer Name</th>
                <th style={{ padding: '1rem' }}>Loan Type</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Total Amount</th>
                <th style={{ padding: '1rem' }}>Term Details</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((l) => (
                <tr 
                  key={l.id} 
                  style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.2s', cursor: 'pointer' }}
                  title="Click to view details"
                  onClick={() => setSelectedLoan(l)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'} 
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#EFF6FF', color: '#2563EB', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem' }}>
                        {l.type.includes('Car') ? '🚗' : (l.type.includes('Mortgage') ? '🏠' : '💰')}
                      </div>
                      {l.id}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: '#4B5563', fontWeight: 500 }}>{l.customerName}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{l.type}</td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: '#1A1A1A' }}>{l.amount}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{l.term}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${l.status === 'Active' ? 'success' : (l.status === 'Closed' ? 'info' : 'warning')}`}>{l.status}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>No loans found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLoan && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999,
          animation: 'fadeIn 0.2s ease-out'
        }} onClick={() => setSelectedLoan(null)}>
          <div style={{
            background: '#ffffff', borderRadius: '24px', width: '90%', maxWidth: '900px',
            maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem 2rem',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative',
            animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem'
          }} onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedLoan(null)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '36px', height: '36px', borderRadius: '50%', background: '#F3F4F6', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', cursor: 'pointer', color: '#4B5563', transition: 'background 0.2s', zIndex: 10 }}
              onMouseEnter={e => e.currentTarget.style.background = '#E5E7EB'}
              onMouseLeave={e => e.currentTarget.style.background = '#F3F4F6'}
            >
              ✕
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid #E5E7EB' }}>
              <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: 'linear-gradient(135deg, #004E42, #006B5C)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', boxShadow: '0 10px 15px -3px rgba(0, 78, 66, 0.3)' }}>
                {selectedLoan.type.includes('Car') ? '🚗' : (selectedLoan.type.includes('Mortgage') ? '🏠' : '💰')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.2rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#111827', fontWeight: '800' }}>{selectedLoan.type}</h2>
                  <span className={`badge badge-${selectedLoan.status === 'Active' ? 'success' : (selectedLoan.status === 'Closed' ? 'info' : 'warning')}`} style={{ fontSize: '0.8rem', padding: '0.25rem 0.6rem' }}>{selectedLoan.status}</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: '#6B7280', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: '500' }}>{selectedLoan.id}</span>
                  <span style={{ color: '#D1D5DB' }}>|</span>
                  <span style={{ fontWeight: '500' }}>{selectedLoan.customerName}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1fr)', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: '#F9FAFB', borderRadius: '16px', padding: '1.25rem', border: '1px solid #F3F4F6' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem', fontWeight: '600' }}>Total Loan Amount</div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: '#111827', lineHeight: 1 }}>{selectedLoan.amount}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.8rem', color: '#6B7280', fontWeight: '500', marginBottom: '0.2rem' }}>Interest Rate</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#059669', background: '#D1FAE5', padding: '0.2rem 0.6rem', borderRadius: '8px', display: 'inline-block' }}>{selectedLoan.rate}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: '600' }}>
                      <span style={{ color: '#4B5563' }}>Repayment Progress</span>
                      <span style={{ color: '#004E42', fontSize: '0.9rem' }}>{selectedLoan.progress}%</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', background: '#E5E7EB', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${selectedLoan.progress}%`, height: '100%', background: 'linear-gradient(90deg, #004E42, #10B981)', borderRadius: '999px', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem' }}>⏱️</span> Loan Term
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>{selectedLoan.term}</div>
                  </div>
                  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem' }}>📅</span> Next Payment
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: '700', color: '#111827' }}>{selectedLoan.nextPayment}</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#111827' }}>Quick Actions</h3>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#004E42', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(0, 78, 66, 0.2)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <span style={{ fontSize: '1.1rem' }}>📄</span> View Contract Details
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>💵</span> Process Payment
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>📊</span> Amortization Schedule
                </button>

                {selectedLoan.status !== 'Closed' && (
                  <button style={{ width: '100%', padding: '0.8rem', background: '#FFF1F2', color: '#BE123C', border: '1px solid #FFE4E6', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', marginTop: 'auto' }}>
                    Early Settlement
                  </button>
                )}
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
