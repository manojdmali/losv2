import React from 'react';
import { X } from 'lucide-react';

interface FilterChipProps {
  label: string;
  value: string;
  onRemove: () => void;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
}

const FilterChip: React.FC<FilterChipProps> = ({ label, value, onRemove, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    green: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    purple: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
    orange: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
    red: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${colorClasses[color]}`}>
      {label}: {value}
      <button
        onClick={onRemove}
        className="ml-1 p-0.5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
};

export default FilterChip;