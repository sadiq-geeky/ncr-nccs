import React from 'react';

export default function Tabs({ activeTab, onTabChange }) {
  const tabs = ['Overview', 'Accounts', 'Transactions', 'Documents', 'Activity'];

  return (
    <div className="tabs">
      {tabs.map(tab => (
        <div 
          key={tab}
          className={`tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </div>
      ))}
    </div>
  );
}
