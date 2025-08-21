"use client"


import React, { useState } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import UserAnalyticsDashboard from '@/components/UserCard/UserCard';

const TradingDashboard = () => {
  const [activeTab, setActiveTab] = useState('Today');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Generate more mock data for pagination demonstration
  const allMockData = Array.from({ length: 50 }, (_, i) => ({
    id: `E58456${88 + i}`,
    platform: 'MT5',
    plan: '1 Step',
    balance: '$50,000',
    equity: '$50,100',
    status: 'Active',
    created: '31 May 2025, 12:00am',
    rank: 1,
    kyc: i % 5 === 1 ? 'Pending' : 'Verified'
  }));

  const tabs = ['Monthly', 'Weekly', 'Today'];

  // Calculate pagination
  const totalPages = Math.ceil(allMockData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = allMockData.slice(startIndex, endIndex);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    
    return pages;
  };

  const handlePageChange = (page) => {
    if (page !== '...' && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (

    <>
    <UserAnalyticsDashboard />
      <div className="bg-slate-900 text-white p-6">
        <div className="">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">User</h1>
              <div className="flex bg-slate-800 rounded-lg p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-md transition-colors ${
                      activeTab === tab
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg transition-colors">
              <Plus size={16} />
              Add New
            </button>
          </div>

          {/* Table */}
          <div className="bg-slate-800 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-700">
                <tr>
                  <th className="text-left p-4 text-gray-300 font-medium">ID</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Platform</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Plan</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Balance</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Equity/Drawdown</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Status</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Created at</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Rank</th>
                  <th className="text-left p-4 text-gray-300 font-medium">KYC</th>
                  <th className="text-left p-4 text-gray-300 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((row, index) => (
                  <tr key={row.id} className="border-t border-slate-700 hover:bg-slate-750">
                    <td className="p-4 text-green-400 font-mono">{row.id}</td>
                    <td className="p-4">{row.platform}</td>
                    <td className="p-4">{row.plan}</td>
                    <td className="p-4">{row.balance}</td>
                    <td className="p-4 text-green-400">{row.equity}</td>
                    <td className="p-4">
                      <span className="bg-green-500 text-green-100 px-2 py-1 rounded text-xs">
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400">{row.created}</td>
                    <td className="p-4">{row.rank}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        row.kyc === 'Verified' 
                          ? 'bg-green-500 text-green-100' 
                          : 'bg-yellow-500 text-yellow-100'
                      }`}>
                        {row.kyc}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="text-blue-400 hover:text-blue-300 transition-colors">
                          <Edit size={16} />
                        </button>
                        <button className="text-red-400 hover:text-red-300 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={`transition-colors ${
                  currentPage === 1 
                    ? 'text-gray-600 cursor-not-allowed' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Previous
              </button>
              <span className="text-sm text-gray-400">
                Showing {startIndex + 1}-{Math.min(endIndex, allMockData.length)} of {allMockData.length}
              </span>
            </div>
            
            <div className="flex gap-2">
              {getPageNumbers().map((page, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(page)}
                  disabled={page === '...'}
                  className={`w-8 h-8 rounded transition-colors ${
                    page === currentPage
                      ? 'bg-orange-500 text-white'
                      : page === '...'
                      ? 'text-gray-400 cursor-default'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`transition-colors ${
                  currentPage === totalPages 
                    ? 'text-gray-600 cursor-not-allowed' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );  
};

export default TradingDashboard;