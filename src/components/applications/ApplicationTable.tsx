import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Edit, Trash2, CreditCard } from 'lucide-react';
import { LoanApplication } from '../../store/slices/applicationSlice';
import StatusBadge from '../common/StatusBadge';
import ActionButton from '../common/ActionButton';
import ApplicationCard from '../common/ApplicationCard';

interface ApplicationTableProps {
  applications: LoanApplication[];
  onEdit: (application: LoanApplication) => void;
  onDelete: (application: LoanApplication) => void;
}

const ApplicationTable: React.FC<ApplicationTableProps> = ({ applications, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const handleView = (app: LoanApplication) => {
    navigate(`/applications/${app.id}`);
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <CreditCard className="h-8 w-8 text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No applications found</h3>
        <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or create a new application.</p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Submitted</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td className="px-6 py-4">
                  <Link to={`/applications/${app.id}`} className="hover:underline">
                    <div className="text-sm font-medium text-blue-600 dark:text-blue-400">{app.customerName}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">ID: ...{app.customerId.slice(-6)}</div>
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{app.productName}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                  ₹{app.amount.toLocaleString('en-IN')}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={app.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{app.assignedTo}</td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {new Date(app.submittedAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center space-x-1">
                    <ActionButton icon={Eye} onClick={() => handleView(app)} variant="view" tooltip="View Details" />
                    <ActionButton icon={Edit} onClick={() => onEdit(app)} variant="edit" tooltip="Edit Application" />
                    <ActionButton icon={Trash2} onClick={() => onDelete(app)} variant="delete" tooltip="Delete Application" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
        {applications.map((app) => (
          <ApplicationCard
            key={app.id}
            application={app}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={handleView}
          />
        ))}
      </div>
    </>
  );
};

export default ApplicationTable;
