import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ActionButtonProps {
  icon: LucideIcon;
  onClick: () => void;
  variant: 'view' | 'edit' | 'delete';
  tooltip: string;
  disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon: Icon, onClick, variant, tooltip, disabled = false }) => {
  const variants = {
    view: 'text-gray-400 hover:bg-blue-100 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400',
    edit: 'text-gray-400 hover:bg-green-100 dark:hover:bg-gray-700 hover:text-green-600 dark:hover:text-green-400',
    delete: 'text-gray-400 hover:bg-red-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group p-2 rounded-full transition-colors ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      title={tooltip}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
};

export default ActionButton;