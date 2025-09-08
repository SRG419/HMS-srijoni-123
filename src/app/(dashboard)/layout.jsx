'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Top Navigation Bar */}
      <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      
      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} />
      
      {/* Main Content Area */}
      <main className={`
        pt-16 transition-all duration-300
        ${isSidebarOpen ? 'lg:pl-64' : ''}
      `}>
        <div className="p-6 max-w-7xl mx-auto">
          {/* Hospital Welcome Banner */}
          <div className="mb-8 bg-white rounded-2xl p-6 shadow-sm border border-blue-100">
            <h1 className="text-2xl font-bold text-blue-900 mb-2">
              Welcome to Srijoni Healing Home
            </h1>
            <p className="text-blue-600">
              Providing Quality Healthcare Since 2025
            </p>
          </div>

          {/* Page Content */}
          {children}
        </div>
      </main>
    </div>
  );
}
