import React from 'react';

const LeadManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Lead Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage and track your leads</p>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Lead Management System</h3>
        <p className="text-gray-600 dark:text-gray-400">This is the lead management page. The sidebar should be working properly now.</p>
      </div>
    </div>
  );
};

export default LeadManagement;