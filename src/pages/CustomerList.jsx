import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const mockCustomers = [
  { id: 1, name: 'Sara Ali', phone: '+965 5551234', email: 'sara.a@example.com', dob: '1985-04-12', joined: '2022-01-15', status: 'Active' },
  { id: 2, name: 'Omar Khalid', phone: '+965 5559876', email: 'omar.k@example.com', dob: '1990-08-22', joined: '2023-05-10', status: 'Pending' },
  { id: 3, name: 'Layla Saad', phone: '+965 5554567', email: 'layla.s@example.com', dob: '1978-11-05', joined: '2021-03-20', status: 'Active' },
  { id: 4, name: 'Ahmad Yaseen', phone: '+965 5551122', email: 'ahmad.y@example.com', dob: '1995-02-18', joined: '2023-01-08', status: 'Active' },
  { id: 5, name: 'Fatima Naser', phone: '+965 5553344', email: 'fatima.n@example.com', dob: '1982-12-30', joined: '2023-10-12', status: 'Inactive' },
  { id: 6, name: 'Jassim Mubarak', phone: '+965 5556677', email: 'jassim.m@example.com', dob: '1970-06-14', joined: '2019-07-25', status: 'Active' },
  { id: 7, name: 'Dana Rashid', phone: '+965 5558899', email: 'dana.r@example.com', dob: '1998-09-09', joined: '2023-11-01', status: 'Active' },
];

export default function CustomerList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleRowClick = (id) => {
    navigate(`/customers/${id}`);
  };

  const filteredCustomers = mockCustomers.filter(c => 
    Object.values(c).some(val => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <main className="main-content">
      <div className="page-header">
        <h1 className="page-title">Customers</h1>
        <p className="page-subtitle">Manage and view all customer records.</p>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title">Customer Directory</div>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 1rem 0.6rem 2.5rem',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                outline: 'none',
                fontSize: '0.875rem',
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
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Phone</th>
                <th style={{ padding: '1rem' }}>Email</th>
                <th style={{ padding: '1rem' }}>Date Joined</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? filteredCustomers.map((c) => (
                <tr 
                  key={c.id} 
                  onClick={() => handleRowClick(c.id)}
                  style={{ 
                    borderBottom: '1px solid #E5E7EB', 
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '1rem', fontWeight: 500, color: '#1A1A1A' }}>{c.name}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.phone}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.email}</td>
                  <td style={{ padding: '1rem', color: '#4B5563' }}>{c.joined}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${c.status === 'Active' ? 'success' : (c.status === 'Pending' ? 'warning' : 'danger')}`}>
                       {c.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>
                    No customers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
