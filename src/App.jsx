import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CustomerList from './pages/CustomerList';
import CustomerProfile from './pages/CustomerProfile';
import AccountsList from './pages/AccountsList';
import LoansList from './pages/LoansList';
import CardsList from './pages/CardsList';
import TransactionsList from './pages/TransactionsList';
import ActiveCalls from './pages/ActiveCalls';

export default function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <div className="container">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/:id" element={<CustomerProfile />} />
          <Route path="/calls" element={<ActiveCalls />} />
          <Route path="/accounts" element={<AccountsList />} />
          <Route path="/loans" element={<LoansList />} />
          <Route path="/cards" element={<CardsList />} />
          <Route path="/transactions" element={<TransactionsList />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
