import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';

// --- Mock Data ---

const customerGrowthData = [
  { name: 'Mon', customers: 12 },
  { name: 'Tue', customers: 19 },
  { name: 'Wed', customers: 15 },
  { name: 'Thu', customers: 22 },
  { name: 'Fri', customers: 30 },
  { name: 'Sat', customers: 28 },
  { name: 'Sun', customers: 35 },
];

const loanTrendData = [
  { name: 'Jan', amount: 120 },
  { name: 'Feb', amount: 210 },
  { name: 'Mar', amount: 175 },
  { name: 'Apr', amount: 250 },
  { name: 'May', amount: 320 },
];

const accountsDistData = [
  { name: 'Savings', value: 400 },
  { name: 'Current', value: 300 },
  { name: 'Business', value: 300 },
];

const cardsOverviewData = [
  { name: 'Active', value: 650 },
  { name: 'Expired', value: 120 },
  { name: 'Blocked', value: 50 },
  { name: 'Pending', value: 80 },
];

const loanStatusData = [
  { name: 'Q1', approved: 400, pending: 240, rejected: 100, closed: 200 },
  { name: 'Q2', approved: 300, pending: 139, rejected: 80, closed: 150 },
  { name: 'Q3', approved: 200, pending: 980, rejected: 150, closed: 300 },
];

const callsByAgentData = [
  { name: 'Agent A', calls: 52 },
  { name: 'Agent B', calls: 41 },
  { name: 'Agent C', calls: 30 },
  { name: 'Agent D', calls: 24 },
];

const recentCustomersData = [
  { name: 'Sara Ali', phone: '+965 5551234', date: '2023-11-01', status: 'Active' },
  { name: 'Omar Khalid', phone: '+965 5559876', date: '2023-11-02', status: 'Pending' },
  { name: 'Layla Saad', phone: '+965 5554567', date: '2023-11-02', status: 'Active' },
];

const recentLoansData = [
  { customer: 'Ahmad Y.', amount: '15,000 KWD', status: 'Approved', date: '2023-10-28' },
  { customer: 'Fatima N.', amount: '5,000 KWD', status: 'Pending', date: '2023-11-01' },
  { customer: 'Jassim M.', amount: '25,000 KWD', status: 'Rejected', date: '2023-11-03' },
];

const liveCallsData = [
  { agent: 'Agent A', customer: 'Dana R.', duration: '05:12', status: 'In Progress' },
  { agent: 'Agent B', customer: 'Tariq H.', duration: '12:05', status: 'Hold' },
  { agent: 'Agent C', customer: 'Nouf A.', duration: '01:30', status: 'In Progress' },
];

const COLORS = ['#004E42', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'];

// --- Components ---

function KPICards() {
  const cardStyle = { padding: '1rem' };
  
  return (
    <div className="grid grid-5" style={{ marginBottom: '1.5rem' }}>
      <div className="card" style={cardStyle}>
        <div className="stat-card">
          <div className="stat-icon blue">👥</div>
          <div className="stat-info">
            <div className="stat-label">Total Customers</div>
            <div className="stat-value">12,450</div>
            <div className="stat-trend">+24 Today</div>
          </div>
        </div>
      </div>
      <div className="card" style={cardStyle}>
        <div className="stat-card">
          <div className="stat-icon green">📞</div>
          <div className="stat-info">
            <div className="stat-label">Active Calls</div>
            <div className="stat-value">18</div>
            <div className="stat-trend" style={{ color: '#EF4444' }}>High Volume</div>
          </div>
        </div>
      </div>
      <div className="card" style={cardStyle}>
        <div className="stat-card">
          <div className="stat-icon orange">💳</div>
          <div className="stat-info">
            <div className="stat-label">Total Accounts</div>
            <div className="stat-value">18,200</div>
            <div className="stat-trend">+1.2% this week</div>
          </div>
        </div>
      </div>
      <div className="card" style={cardStyle}>
        <div className="stat-card">
          <div className="stat-icon blue">🏦</div>
          <div className="stat-info">
            <div className="stat-label">Total Loans</div>
            <div className="stat-value">3,100</div>
            <div className="stat-trend">12 Pending Approvals</div>
          </div>
        </div>
      </div>
      <div className="card" style={cardStyle}>
        <div className="stat-card">
          <div className="stat-icon green">💎</div>
          <div className="stat-info">
            <div className="stat-label">Total Cards Issued</div>
            <div className="stat-value">25,840</div>
            <div className="stat-trend">120 Blocked</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <main className="main-content">
      <KPICards />

      {/* Row 2: Customer Growth + Loan Trend */}
      <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Customer Growth (Daily)</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowthData} margin={{top: 5, right: 30, left: 20, bottom: 5}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="customers" stroke="#004E42" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Loan Amount Issued Trend ($K)</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={loanTrendData} margin={{top: 5, right: 30, left: 20, bottom: 5}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="amount" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Loan Status + Content Distribution */}
      <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
         <div className="card">
          <div className="card-header"><div className="card-title">Loan Status Pipeline</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={loanStatusData} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" />
                <Bar dataKey="approved" stackId="a" fill="#004E42" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="closed" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="rejected" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Cards Overview</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={cardsOverviewData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">
                  {cardsOverviewData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 4: Account Dist + Calls by Agent */}
      <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Accounts Distribution</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={accountsDistData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value" stroke="none">
                  {accountsDistData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3B82F6', '#004E42', '#F59E0B'][index % 3]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" verticalAlign="bottom"/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header"><div className="card-title">Calls by Agent</div></div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={callsByAgentData} margin={{top: 5, right: 30, left: 20, bottom: 5}}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="calls" fill="#004E42" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 5: Tables */}
      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Recent Customers</div></div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentCustomersData.map((c, i) => (
                  <tr key={i}>
                    <td>{c.name}</td>
                    <td>{c.phone}</td>
                    <td>
                      <span className={`badge badge-${c.status === 'Active' ? 'success' : 'warning'}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Recent Loans</div></div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentLoansData.map((l, i) => (
                  <tr key={i}>
                    <td>{l.customer}</td>
                    <td>{l.amount}</td>
                    <td>
                      <span className={`badge badge-${l.status === 'Approved' ? 'success' : (l.status === 'Pending' ? 'info' : 'warning')}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Live Calls</div></div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Customer</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                {liveCallsData.map((c, i) => (
                  <tr key={i}>
                    <td>{c.agent}</td>
                    <td>{c.customer}</td>
                    <td>
                      <span style={{ color: c.status === 'Hold' ? '#F59E0B' : '#10B981', fontWeight: 600 }}>
                        {c.duration}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </main>
  );
}
