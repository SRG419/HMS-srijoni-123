
'use client';
import React, { useState } from 'react';
import IndoorBillingPage from './indoor/page';
import OutdoorBillingPage from './outdoor/page';

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState('indoor');

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Billing Management
        </h2>
        <nav className="flex space-x-8">
          <button 
            onClick={() => setActiveTab('indoor')}
            className={`pb-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'indoor'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Indoor Investigation
          </button>
          <button 
            onClick={() => setActiveTab('outdoor')}
            className={`pb-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'outdoor'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Outdoor Investigation
          </button>
        </nav>
      </div>
      
      <div>
        {activeTab === 'indoor' && <IndoorBillingPage />}
        {activeTab === 'outdoor' && <OutdoorBillingPage />}
      </div>
    </div>
  );
}
