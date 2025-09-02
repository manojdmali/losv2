import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, CreditCard, Eye, Edit, Trash2 } from 'lucide-react';
import { LoanApplication } from '../../store/slices/applicationSlice';
import StatusBadge from './StatusBadge';
import ActionButton from './ActionButton';

interface ApplicationCardProps {
  application: LoanApplication;
  onEdit: (app: LoanApplication) => void;
  onDelete: (app: LoanApplication) => void;
  onView: (app: LoanApplication) => void;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({ application, onEdit, onDelete, onView }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <Link 
              to={`/applications/${application.id}`}
              className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate block"
            >
              {application.customerName}
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              ID: ...{application.customerId.slice(-6)}
            </p>
          </div>
          <StatusBadge status={application.status} />
        </div>

        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <CreditCard className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">{application.productName}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <User className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="truncate">{application.assignedTo}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{new Date(application.submittedAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              ₹{application.amount.toLocaleString('en-IN')}
            </div>
            <div className="flex items-center space-x-1">
              <ActionButton
                icon={Eye}
                onClick={() => onView(application)}
                variant="view"
                tooltip="View Details"
              />
              <ActionButton
                icon={Edit}
                onClick={() => onEdit(application)}
                variant="edit"
                tooltip="Edit Application"
              />
              <ActionButton
                icon={Trash2}
                onClick={() => onDelete(application)}
                variant="delete"
                tooltip="Delete Application"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;