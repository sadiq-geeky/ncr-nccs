import React, { useState } from 'react';
import CustomerHero from '../components/CustomerHero';
import Tabs from '../components/Tabs';
import StatsGrid from '../components/StatsGrid';
import CustomerInfo from '../components/CustomerInfo';
import ContactInfo from '../components/ContactInfo';
import ActiveAccounts from '../components/ActiveAccounts';
import RecentActivity from '../components/RecentActivity';
import QuickActions from '../components/QuickActions';
import TransactionsView from '../components/TransactionsView';
import DocumentsView from '../components/DocumentsView';

export default function CustomerProfile() {
  const [activeTab, setActiveTab] = useState('Overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <>
            <StatsGrid />
            <div className="grid grid-2">
              <CustomerInfo />
              <ContactInfo />
              <ActiveAccounts />
              <RecentActivity />
            </div>
            <QuickActions />
          </>
        );
      case 'Accounts':
        return (
          <div className="grid grid-2">
            <ActiveAccounts />
            <div className="card">
              <div className="card-header"><div className="card-title">Account Statistics</div></div>
              <p style={{ padding: '1rem', color: '#6B7280' }}>Detailed views of all account types.</p>
            </div>
          </div>
        );
      case 'Transactions':
        return <TransactionsView />;
      case 'Documents':
        return <DocumentsView />;
      case 'Activity':
        return (
          <div className="grid grid-2">
            <RecentActivity />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="main-content">
      {/* Breadcrumb */}
      <div className="page-header">
        <div className="breadcrumb">
          <a href="#" className="breadcrumb-link">Home</a>
          <span>/</span>
          <span>Customer Details</span>
        </div>
        <h1 className="page-title">Customer Profile</h1>
        <p className="page-subtitle">Complete overview of customer information and activity</p>
      </div>

      <CustomerHero />
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      {renderContent()}
    </main>
  );
}
