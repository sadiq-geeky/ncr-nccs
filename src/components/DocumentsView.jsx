import React from 'react';

const mockDocs = [
  { id: 1, name: 'Civil ID Copy', date: '2023-01-15', type: 'PDF', size: '2.4 MB', status: 'Verified' },
  { id: 2, name: 'Salary Certificate', date: '2023-05-10', type: 'PDF', size: '1.1 MB', status: 'Verified' },
  { id: 3, name: 'Loan Agreement #842', date: '2022-11-20', type: 'PDF', size: '5.6 MB', status: 'Archived' },
  { id: 4, name: 'Proof of Address', date: '2023-11-01', type: 'JPG', size: '4.2 MB', status: 'Pending Review' },
];

export default function DocumentsView() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Customer Documents</div>
        <div className="card-action">+ Upload Document</div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', padding: '1rem 0' }}>
        {mockDocs.map(doc => (
          <div key={doc.id} style={{ border: '1px solid #E5E7EB', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#F9FAFB', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '2rem' }}>{doc.type === 'PDF' ? '📄' : '🖼️'}</div>
              <span className={`badge badge-${doc.status === 'Verified' ? 'success' : (doc.status === 'Archived' ? 'info' : 'warning')}`}>
                {doc.status}
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: '#1A1A1A', marginBottom: '0.25rem' }}>{doc.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>Uploaded: {doc.date} • {doc.size}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
              <button style={{ flex: 1, padding: '0.5rem', border: '1px solid #E5E7EB', background: 'white', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem' }}>View</button>
              <button style={{ flex: 1, padding: '0.5rem', border: '1px solid #E5E7EB', background: 'white', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem' }}>Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
