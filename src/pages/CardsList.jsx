import React, { useState } from 'react';

const mockCards = [
  { id: '4532 **** **** 1928', customerName: 'Ahmad Yaseen', type: 'Visa Infinite', limit: '10,000 KWD', expiry: '12/26', status: 'Active' },
  { id: '5241 **** **** 8812', customerName: 'Layla Saad', type: 'Mastercard Platinum', limit: '5,000 KWD', expiry: '05/24', status: 'Expiring Soon' },
  { id: '4921 **** **** 7731', customerName: 'Omar Khalid', type: 'Visa Signature', limit: '3,000 KWD', expiry: '08/25', status: 'Blocked' },
  { id: '5123 **** **** 9012', customerName: 'Sara Ali', type: 'Mastercard Titanium', limit: '1,500 KWD', expiry: '11/27', status: 'Active' },
];

const getCardBackground = (type) => {
  if (type.includes('Infinite')) return 'linear-gradient(135deg, #1f1c2c, #928dab)';
  if (type.includes('Platinum')) return 'linear-gradient(135deg, #232526, #414345)';
  if (type.includes('Signature')) return 'linear-gradient(135deg, #b8860b, #ffd700)';
  if (type.includes('Titanium')) return 'linear-gradient(135deg, #8e9eab, #eef2f3)';
  if (type.includes('World')) return 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)';
  return 'linear-gradient(135deg, #004e42, #002d26)';
};

const getTextColor = (type) => {
  if (type.includes('Titanium') || type.includes('Signature')) return '#1a1a1a';
  return '#ffffff';
};

export default function CardsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);

  const filtered = mockCards.filter(c => 
    Object.values(c).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Credit & Debit Cards</h1>
        <p className="page-subtitle">Track issued cards and their statuses.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">Cards Directory</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search cards..." 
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
                <th style={{ padding: '1rem' }}>Card Details</th>
                <th style={{ padding: '1rem' }}>Customer Name</th>
                <th style={{ padding: '1rem' }}>Card Type</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Credit Limit</th>
                <th style={{ padding: '1rem' }}>Expiry Date</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((c) => (
                <tr 
                  key={c.id} 
                  style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.2s', cursor: 'pointer' }}
                  title="Click to view details"
                  onClick={() => setSelectedCard(c)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'} 
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '32px', height: '20px', background: getCardBackground(c.type), borderRadius: '4px' }}></div>
                    {c.id}
                  </td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.customerName}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.type}</td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: '#1A1A1A' }}>{c.limit}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.expiry}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${c.status === 'Active' ? 'success' : (c.status === 'Blocked' ? 'danger' : 'warning')}`}>{c.status}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>No cards found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCard && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999,
          animation: 'fadeIn 0.2s ease-out'
        }} onClick={() => setSelectedCard(null)}>
          <div style={{
            background: '#ffffff', borderRadius: '24px', width: '90%', maxWidth: '850px',
            maxHeight: '90vh', overflowY: 'auto',
            display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2.5rem', padding: '2.5rem',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative',
            animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }} onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedCard(null)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '40px', height: '40px', borderRadius: '50%', background: '#F3F4F6', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', cursor: 'pointer', color: '#4B5563', transition: 'background 0.2s', zIndex: 10 }}
              onMouseEnter={e => e.currentTarget.style.background = '#E5E7EB'}
              onMouseLeave={e => e.currentTarget.style.background = '#F3F4F6'}
            >
              ✕
            </button>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'center' }}>
              <div style={{
                background: getCardBackground(selectedCard.type),
                borderRadius: '20px', padding: '1.5rem', color: getTextColor(selectedCard.type),
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.3)', position: 'relative', overflow: 'hidden',
                aspectRatio: '1.586 / 1', display: 'flex', flexDirection: 'column', justifyItems: 'space-between', justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
                  <div style={{
                    width: '50px', height: '36px', background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
                    borderRadius: '6px', opacity: 0.9, boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.5)', position: 'relative'
                  }}>
                    <div style={{ position: 'absolute', top: '20%', left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.4)' }}></div>
                    <div style={{ position: 'absolute', top: '80%', left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.4)' }}></div>
                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: '30%', width: '1px', background: 'rgba(255,255,255,0.4)' }}></div>
                    <div style={{ position: 'absolute', top: 0, bottom: 0, right: '30%', width: '1px', background: 'rgba(255,255,255,0.4)' }}></div>
                    <div style={{ position: 'absolute', width: '100%', height: '100%', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '6px' }}></div>
                  </div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.4rem', fontStyle: 'italic', display: 'flex', alignItems: 'center' }}>
                    {selectedCard.type.includes('Visa') ? (
                      <span style={{ fontSize: '1.6rem', letterSpacing: '-1px' }}>VISA</span>
                    ) : (
                      <div style={{ display: 'flex' }}>
                        <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#eb001b', opacity: 0.9 }}></div>
                        <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#f79e1b', opacity: 0.9, marginLeft: '-15px', mixBlendMode: 'multiply' }}></div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div style={{ fontSize: '1.6rem', letterSpacing: '4px', fontFamily: 'monospace', textShadow: '0 2px 4px rgba(0,0,0,0.15)', position: 'relative', zIndex: 2 }}>
                  {selectedCard.id}
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 2 }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Card Holder</div>
                    <div style={{ fontWeight: '600', fontSize: '1.1rem', textShadow: '0 1px 2px rgba(0,0,0,0.1)', textTransform: 'uppercase' }}>{selectedCard.customerName}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Expires</div>
                    <div style={{ fontWeight: '600', fontSize: '1.1rem', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>{selectedCard.expiry}</div>
                  </div>
                </div>
                
                <div style={{ position: 'absolute', right: '-10%', top: '-20%', width: '200px', height: '200px', borderRadius: '50%', background: getTextColor(selectedCard.type) === '#ffffff' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)', pointerEvents: 'none', zIndex: 1 }}></div>
                <div style={{ position: 'absolute', left: '-5%', bottom: '-20%', width: '120px', height: '120px', borderRadius: '50%', background: getTextColor(selectedCard.type) === '#ffffff' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)', pointerEvents: 'none', zIndex: 1 }}></div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: selectedCard.status === 'Active' ? '#10B981' : (selectedCard.status === 'Blocked' ? '#EF4444' : '#F59E0B') }}></div>
                <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#4B5563' }}>Status: {selectedCard.status}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', color: '#111827', fontWeight: 'bold' }}>Card Overview</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid #F3F4F6' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B7280', marginBottom: '0.25rem' }}>Credit Limit</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#111827' }}>{selectedCard.limit}</div>
                </div>
                <div style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid #F3F4F6' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B7280', marginBottom: '0.25rem' }}>Card Type</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#111827' }}>{selectedCard.type}</div>
                </div>
                <div style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid #F3F4F6' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B7280', marginBottom: '0.25rem' }}>Customer</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#111827' }}>{selectedCard.customerName}</div>
                </div>
                <div style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '12px', border: '1px solid #F3F4F6' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B7280', marginBottom: '0.25rem' }}>Linked Account</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#111827' }}>ending in 9012</div>
                </div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>Quick Actions</div>
                <button style={{ width: '100%', padding: '0.875rem', background: '#004e42', color: '#ffffff', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '0.95rem', cursor: 'pointer', transition: 'background 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                  <span>💳</span> View Transactions
                </button>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <button style={{ padding: '0.875rem', background: '#FFF1F2', color: '#BE123C', border: '1px solid #FFE4E6', borderRadius: '10px', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer', transition: 'background 0.2s' }}>
                    Freeze Card
                  </button>
                  <button style={{ padding: '0.875rem', background: '#F3F4F6', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '10px', fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer', transition: 'background 0.2s' }}>
                    Reset PIN
                  </button>
                </div>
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
