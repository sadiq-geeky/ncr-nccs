import React, { useState } from 'react';

const mockCalls = [
  { id: 'CALL-50912', customerName: 'Jassim Mubarak', type: 'Support', duration: '04:15', status: 'In Progress', agent: 'Sarah Ahmed', intent: 'Card Replacement' },
  { id: 'CALL-50913', customerName: 'Sara Ali', type: 'Sales', duration: '12:30', status: 'On Hold', agent: 'Ali Hassan', intent: 'New Loan Inquiry' },
  { id: 'CALL-50914', customerName: 'Layla Saad', type: 'Fraud', duration: '01:45', status: 'In Progress', agent: 'Dana Saad', intent: 'Report Suspicious Activity' },
  { id: 'CALL-50915', customerName: 'Omar Khalid', type: 'Support', duration: '08:20', status: 'In Progress', agent: 'Mohammed Yaseen', intent: 'App Navigation Help' },
];

export default function ActiveCalls() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCall, setSelectedCall] = useState(null);

  const filtered = mockCalls.filter(c => 
    Object.values(c).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Active Calls</h1>
        <p className="page-subtitle">Real-time overview of ongoing customer interactions.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">Live Interactions</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search active calls..." 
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
                <th style={{ padding: '1rem' }}>Call ID</th>
                <th style={{ padding: '1rem' }}>Customer Name</th>
                <th style={{ padding: '1rem' }}>Call Type</th>
                <th style={{ padding: '1rem' }}>Duration</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((c) => (
                <tr 
                  key={c.id} 
                  style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.2s', cursor: 'pointer' }}
                  title="Click to view details"
                  onClick={() => setSelectedCall(c)}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'} 
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#FEF2F2', color: '#EF4444', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem' }}>
                        {c.type.includes('Sales') ? '📈' : (c.type.includes('Fraud') ? '🚨' : '🎧')}
                      </div>
                      {c.id}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: '#4B5563', fontWeight: 500 }}>{c.customerName}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.type}</td>
                  <td style={{ padding: '1rem', fontWeight: 700, color: '#1A1A1A' }}>{c.duration}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${c.status === 'In Progress' ? 'success' : 'warning'}`}>{c.status}</span>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>No active calls found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCall && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999,
          animation: 'fadeIn 0.2s ease-out'
        }} onClick={() => setSelectedCall(null)}>
          <div style={{
            background: '#ffffff', borderRadius: '24px', width: '90%', maxWidth: '900px',
            maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem 2rem',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative',
            animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem'
          }} onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedCall(null)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '36px', height: '36px', borderRadius: '50%', background: '#F3F4F6', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.25rem', cursor: 'pointer', color: '#4B5563', transition: 'background 0.2s', zIndex: 10 }}
              onMouseEnter={e => e.currentTarget.style.background = '#E5E7EB'}
              onMouseLeave={e => e.currentTarget.style.background = '#F3F4F6'}
            >
              ✕
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid #E5E7EB' }}>
              <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: 'linear-gradient(135deg, #7F1D1D, #B91C1C)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.8rem', boxShadow: '0 10px 15px -3px rgba(185, 28, 28, 0.3)' }}>
                {selectedCall.type.includes('Sales') ? '📈' : (selectedCall.type.includes('Fraud') ? '🚨' : '🎧')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.2rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#111827', fontWeight: '800' }}>{selectedCall.type} Call</h2>
                  <span className={`badge badge-${selectedCall.status === 'In Progress' ? 'success' : 'warning'}`} style={{ fontSize: '0.8rem', padding: '0.25rem 0.6rem' }}>{selectedCall.status}</span>
                </div>
                <div style={{ fontSize: '0.95rem', color: '#6B7280', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: '500' }}>{selectedCall.id}</span>
                  <span style={{ color: '#D1D5DB' }}>|</span>
                  <span style={{ fontWeight: '500' }}>{selectedCall.customerName}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1fr)', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: '#F9FAFB', borderRadius: '16px', padding: '1.25rem', border: '1px solid #F3F4F6' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.2rem', fontWeight: '600' }}>Call Duration</div>
                      <div style={{ fontSize: '2rem', fontWeight: '800', color: '#111827', lineHeight: 1 }}>{selectedCall.duration}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem', display: 'flex', gap: '2rem' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.25rem' }}>Assigned Agent</div>
                      <div style={{ fontWeight: '600', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#E5E7EB', display: 'inline-block' }}></span>
                        {selectedCall.agent}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '1rem' }}>
                  <div style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem' }}>🎯</span> Identified Intent
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>{selectedCall.intent}</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#111827' }}>Agent Actions</h3>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#7F1D1D', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(127, 29, 29, 0.2)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <span style={{ fontSize: '1.1rem' }}>📞</span> Take Over Call
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>👂</span> Listen In (Silent)
                </button>
                
                <button style={{ width: '100%', padding: '0.8rem', background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'} onMouseLeave={e => e.currentTarget.style.background = '#F9FAFB'}>
                  <span style={{ fontSize: '1.1rem' }}>📝</span> Add Supervisor Note
                </button>

                <button style={{ width: '100%', padding: '0.8rem', background: '#FFF1F2', color: '#BE123C', border: '1px solid #FFE4E6', borderRadius: '12px', fontWeight: '600', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'all 0.2s', marginTop: 'auto' }}>
                  Force Disconnect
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
