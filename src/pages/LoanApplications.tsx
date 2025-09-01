import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Select from '../components/UI/Select';
import ApplicationTable from '../components/applications/ApplicationTable';
import ApplicationFormModal from '../components/applications/ApplicationFormModal';
import DeleteConfirmationModal from '../components/applications/DeleteConfirmationModal';

import { RootState, AppDispatch } from '../store';
import {
  LoanApplication,
  deleteApplication as deleteApplicationAction,
} from '../store/slices/applicationSlice';
import { useDebounce } from '../hooks/useDebounce';
import { mockProducts, mockLoanOfficers } from '../data/mockData';
import { Plus, Search, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

const LoanApplications: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { applications } = useSelector((state: RootState) => state.application);

  const [isFormModalOpen, setFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<LoanApplication | null>(null);

  // Filter states
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [productFilter, setProductFilter] = useState('all');
  const [assignedToFilter, setAssignedToFilter] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const handleAdd = () => {
    navigate('/applications/new');
  };

  const handleEdit = (app: LoanApplication) => {
    setSelectedApplication(app);
    setFormModalOpen(true);
  };

  const handleDelete = (app: LoanApplication) => {
    setSelectedApplication(app);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedApplication) {
      dispatch(deleteApplicationAction(selectedApplication.id));
      toast.success('Application deleted successfully!');
      setDeleteModalOpen(false);
      setSelectedApplication(null);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setProductFilter('all');
    setAssignedToFilter('all');
    setDateRange({ start: '', end: '' });
    setCurrentPage(1);
  };

  const filteredApplications = useMemo(() => {
    return applications
      .filter(app => statusFilter === 'all' || app.status === statusFilter)
      .filter(app => productFilter === 'all' || app.productId === productFilter)
      .filter(app => assignedToFilter === 'all' || app.assignedTo === assignedToFilter)
      .filter(app => {
        if (!dateRange.start || !dateRange.end) return true;
        const submittedDate = new Date(app.submittedAt);
        const startDate = new Date(dateRange.start);
        const endDate = new Date(dateRange.end);
        endDate.setHours(23, 59, 59, 999); // Include the whole end day
        return submittedDate >= startDate && submittedDate <= endDate;
      })
      .filter(app =>
        app.customerName.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        app.productName.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
  }, [applications, statusFilter, productFilter, assignedToFilter, dateRange, debouncedSearchTerm]);
  
  const paginatedApplications = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredApplications.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApplications, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(startIndex + itemsPerPage - 1, filteredApplications.length);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Loan Applications</h1>
          <p className="text-gray-600 dark:text-gray-400">Track and manage all loan applications.</p>
        </div>
        <Button onClick={handleAdd} className="mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          New Application
        </Button>
      </div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by customer or product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}>
            <option value="all">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="under-review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="disbursed">Disbursed</option>
          </Select>
          <Button variant="outline" onClick={() => setShowAdvancedFilters(prev => !prev)}>
            <Filter className="h-4 w-4 mr-2" />
            {showAdvancedFilters ? 'Hide' : 'More'} Filters
          </Button>
        </div>

        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: '1rem' }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select label="Product" value={productFilter} onChange={(e) => { setProductFilter(e.target.value); setCurrentPage(1); }}>
                    <option value="all">All Products</option>
                    {mockProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </Select>
                  <Select label="Assigned To" value={assignedToFilter} onChange={(e) => { setAssignedToFilter(e.target.value); setCurrentPage(1); }}>
                    <option value="all">All Officers</option>
                    {mockLoanOfficers.map(o => <option key={o} value={o}>{o}</option>)}
                  </Select>
                  <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <Input
                      label="From Date"
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                    />
                    <Input
                      label="To Date"
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                      min={dateRange.start}
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button variant="ghost" onClick={handleResetFilters}>
                    Reset Filters
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <Card padding="none">
        <ApplicationTable
          applications={paginatedApplications}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      {totalPages > 0 && (
        <div className="flex items-center justify-between px-2 py-3">
          <span className="text-sm text-gray-700 dark:text-gray-400">
            Showing <span className="font-medium">{filteredApplications.length > 0 ? startIndex : 0}</span> to <span className="font-medium">{endIndex}</span> of <span className="font-medium">{filteredApplications.length}</span> results
          </span>
          {totalPages > 1 && (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      )}

      <ApplicationFormModal
        isOpen={isFormModalOpen}
        onClose={() => setFormModalOpen(false)}
        application={selectedApplication}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        application={selectedApplication}
      />
    </div>
  );
};

export default LoanApplications;
