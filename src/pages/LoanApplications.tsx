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
import { Plus, Search, ChevronLeft, ChevronRight, Filter, FileText, Clock, CheckCircle, XCircle, DollarSign } from 'lucide-react';
import StatsCard from '../components/common/StatsCard';
import FilterChip from '../components/common/FilterChip';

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

  // Calculate stats
  const stats = useMemo(() => {
    const total = applications.length;
    const pending = applications.filter(app => ['draft', 'submitted', 'under-review'].includes(app.status)).length;
    const approved = applications.filter(app => app.status === 'approved').length;
    const rejected = applications.filter(app => app.status === 'rejected').length;
    const totalAmount = applications.reduce((sum, app) => sum + app.amount, 0);
    
    return { total, pending, approved, rejected, totalAmount };
  }, [applications]);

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

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{stats.total}</p>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Applications</p>
            </div>
          </div>
          <div className="flex items-center text-xs text-blue-600 dark:text-blue-400">
            <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full w-full"></div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-2xl p-6 border border-yellow-200 dark:border-yellow-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-600 rounded-xl shadow-lg">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">{stats.pending}</p>
              <p className="text-sm font-medium text-yellow-700 dark:text-yellow-300">Pending Review</p>
            </div>
          </div>
          <div className="flex items-center text-xs text-yellow-600 dark:text-yellow-400">
            <div className="w-full bg-yellow-200 dark:bg-yellow-800 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full" style={{width: stats.total ? `${(stats.pending / stats.total) * 100}%` : '0%'}}></div>
            </div>
            <span className="ml-2 font-medium">{stats.total ? Math.round((stats.pending / stats.total) * 100) : 0}%</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-2xl p-6 border border-green-200 dark:border-green-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-600 rounded-xl shadow-lg">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-green-900 dark:text-green-100">{stats.approved}</p>
              <p className="text-sm font-medium text-green-700 dark:text-green-300">Approved</p>
            </div>
          </div>
          <div className="flex items-center text-xs text-green-600 dark:text-green-400">
            <div className="w-full bg-green-200 dark:bg-green-800 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{width: stats.total ? `${(stats.approved / stats.total) * 100}%` : '0%'}}></div>
            </div>
            <span className="ml-2 font-medium">{stats.total ? Math.round((stats.approved / stats.total) * 100) : 0}%</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-2xl p-6 border border-red-200 dark:border-red-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-600 rounded-xl shadow-lg">
              <XCircle className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-red-900 dark:text-red-100">{stats.rejected}</p>
              <p className="text-sm font-medium text-red-700 dark:text-red-300">Rejected</p>
            </div>
          </div>
          <div className="flex items-center text-xs text-red-600 dark:text-red-400">
            <div className="w-full bg-red-200 dark:bg-red-800 rounded-full h-2">
              <div className="bg-red-600 h-2 rounded-full" style={{width: stats.total ? `${(stats.rejected / stats.total) * 100}%` : '0%'}}></div>
            </div>
            <span className="ml-2 font-medium">{stats.total ? Math.round((stats.rejected / stats.total) * 100) : 0}%</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-600 rounded-xl shadow-lg">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">₹{(stats.totalAmount / 10000000).toFixed(1)}Cr</p>
              <p className="text-sm font-medium text-purple-700 dark:text-purple-300">Total Amount</p>
            </div>
          </div>
          <div className="text-xs text-purple-600 dark:text-purple-400">
            <p className="font-medium">Avg: ₹{stats.total ? (stats.totalAmount / stats.total / 100000).toFixed(1) : '0'}L</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="space-y-4">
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
          
          {/* Active Filters Indicator */}
          {(searchTerm || statusFilter !== 'all' || productFilter !== 'all' || assignedToFilter !== 'all' || dateRange.start || dateRange.end) && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-600 dark:text-gray-400">Active filters:</span>
              {searchTerm && (
                <FilterChip
                  label="Search"
                  value={`"${searchTerm}"`}
                  onRemove={() => setSearchTerm('')}
                  color="blue"
                />
              )}
              {statusFilter !== 'all' && (
                <FilterChip
                  label="Status"
                  value={statusFilter.replace('-', ' ')}
                  onRemove={() => setStatusFilter('all')}
                  color="green"
                />
              )}
              {productFilter !== 'all' && (
                <FilterChip
                  label="Product"
                  value={mockProducts.find(p => p.id === productFilter)?.name || productFilter}
                  onRemove={() => setProductFilter('all')}
                  color="purple"
                />
              )}
              {assignedToFilter !== 'all' && (
                <FilterChip
                  label="Officer"
                  value={assignedToFilter}
                  onRemove={() => setAssignedToFilter('all')}
                  color="orange"
                />
              )}
              {(dateRange.start || dateRange.end) && (
                <FilterChip
                  label="Date Range"
                  value={`${dateRange.start || 'Start'} - ${dateRange.end || 'End'}`}
                  onRemove={() => setDateRange({ start: '', end: '' })}
                  color="red"
                />
              )}
              <button
                onClick={handleResetFilters}
                className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 underline"
              >
                Clear all
              </button>
            </div>
          )}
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

      {/* Pagination */}
      {filteredApplications.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-sm text-gray-700 dark:text-gray-400">
              Showing <span className="font-medium">{startIndex}</span> to <span className="font-medium">{endIndex}</span> of <span className="font-medium">{filteredApplications.length}</span> results
            </span>
            {totalPages > 1 && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 text-sm rounded-md transition-colors ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  {totalPages > 5 && <span className="text-gray-500">...</span>}
                </div>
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
