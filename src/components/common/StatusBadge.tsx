import React from 'react';

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'large';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, variant = 'default' }) => {
  const statusConfig: { [key: string]: { color: string; label: string } } = {
    draft: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300', label: 'Draft' },
    submitted: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', label: 'Submitted' },
    'under-review': { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', label: 'Under Review' },
    approved: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', label: 'Approved' },
    rejected: { color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', label: 'Rejected' },
    disbursed: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300', label: 'Disbursed' },
  };

  const config = statusConfig[status] || statusConfig.draft;
  const sizeClass = variant === 'large' ? 'px-3 py-1 text-sm' : 'px-2 py-1 text-xs';

  return (
    <span className={`inline-flex font-semibold rounded-full ${config.color} ${sizeClass}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;