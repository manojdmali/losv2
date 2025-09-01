import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { LoanApplication } from '../../store/slices/applicationSlice';

interface ApplicationTableProps {
  applications: LoanApplication[];
  onEdit: (application: LoanApplication) => void;
  onDelete: (application: LoanApplication) => void;
}

const ApplicationTable: React.FC<ApplicationTableProps> = ({ applications, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const statusColors: { [key: string]: string } = {
    draft: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    submitted: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'under-review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    approved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    disbursed: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Submitted</th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider border-l border-gray-200 dark:border-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="px-6 py-4 whitespace-nowrap">
                <Link to={`/applications/${app.id}`} className="hover:underline">
                  <div className="text-sm font-medium text-blue-600 dark:text-blue-400">{app.customerName}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">ID: ...{app.customerId.slice(-6)}</div>
                </Link>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{app.productName}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                ₹{app.amount.toLocaleString('en-IN')}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${statusColors[app.status]}`}>
                  {app.status.replace('-', ' ')}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{app.assignedTo}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                {new Date(app.submittedAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium border-l border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-center space-x-1">
                  <button onClick={() => navigate(`/applications/${app.id}`)} className="group p-2 rounded-full text-gray-400 hover:bg-blue-100 dark:hover:bg-gray-700" title="View Details">
                    <Eye className="h-5 w-5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  </button>
                  <button onClick={() => onEdit(app)} className="group p-2 rounded-full text-gray-400 hover:bg-green-100 dark:hover:bg-gray-700" title="Edit Application">
                    <Edit className="h-5 w-5 group-hover:text-green-600 dark:group-hover:text-green-400" />
                  </button>
                  <button onClick={() => onDelete(app)} className="group p-2 rounded-full text-gray-400 hover:bg-red-100 dark:hover:bg-gray-700" title="Delete Application">
                    <Trash2 className="h-5 w-5 group-hover:text-red-600 dark:group-hover:text-red-400" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
