import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, XCircle, User, Calendar, Hash, FileText, MessageSquare, Save, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface FormSubmission {
  id: string;
  formId: string;
  formTitle: string;
  category: string;
  status: 'pending' | 'completed' | 'rejected';
  submittedAt: string;
  data: any;
  comments?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

const SubmissionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState<FormSubmission | null>(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSubmission();
  }, [id]);

  const loadSubmission = () => {
    const savedSubmissions = localStorage.getItem('form_submissions');
    if (savedSubmissions) {
      const submissions = JSON.parse(savedSubmissions);
      const found = submissions.find((sub: FormSubmission) => sub.id === id);
      if (found) {
        setSubmission(found);
        setComments(found.comments || '');
      }
    }
    setLoading(false);
  };

  const updateSubmissionStatus = async (newStatus: 'pending' | 'completed' | 'rejected') => {
    if (!submission) return;

    setSaving(true);
    try {
      const savedSubmissions = localStorage.getItem('form_submissions');
      if (savedSubmissions) {
        const submissions = JSON.parse(savedSubmissions);
        const updatedSubmissions = submissions.map((sub: FormSubmission) =>
          sub.id === submission.id
            ? {
                ...sub,
                status: newStatus,
                comments,
                reviewedBy: 'Admin User', // In real app, get from auth context
                reviewedAt: new Date().toISOString()
              }
            : sub
        );
        
        localStorage.setItem('form_submissions', JSON.stringify(updatedSubmissions));
        
        setSubmission({
          ...submission,
          status: newStatus,
          comments,
          reviewedBy: 'Admin User',
          reviewedAt: new Date().toISOString()
        });
        
        toast.success(`Application ${newStatus === 'completed' ? 'approved' : newStatus === 'rejected' ? 'rejected' : 'updated'} successfully`);
      }
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setSaving(false);
    }
  };

  const saveComments = async () => {
    if (!submission) return;

    setSaving(true);
    try {
      const savedSubmissions = localStorage.getItem('form_submissions');
      if (savedSubmissions) {
        const submissions = JSON.parse(savedSubmissions);
        const updatedSubmissions = submissions.map((sub: FormSubmission) =>
          sub.id === submission.id ? { ...sub, comments } : sub
        );
        
        localStorage.setItem('form_submissions', JSON.stringify(updatedSubmissions));
        setSubmission({ ...submission, comments });
        toast.success('Comments saved successfully');
      }
    } catch (error) {
      toast.error('Failed to save comments');
    } finally {
      setSaving(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-6 w-6 text-green-500" />;
      case 'rejected': return <XCircle className="h-6 w-6 text-red-500" />;
      default: return <Clock className="h-6 w-6 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  const renderFieldValue = (key: string, value: any) => {
    if (value === null || value === undefined || value === '') return 'Not provided';
    
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    
    return String(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading submission...</p>
        </div>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Submission Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">The requested submission could not be found.</p>
          <button
            onClick={() => navigate('/submissions')}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Submissions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/submissions')}
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Submissions
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{submission.formTitle}</h1>
              <div className="flex items-center mt-2 space-x-4">
                <div className="flex items-center">
                  <Hash className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">ID: {submission.id.slice(-8)}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(submission.submittedAt).toLocaleDateString()} at {new Date(submission.submittedAt).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 lg:mt-0 flex items-center space-x-3">
              <div className="flex items-center">
                {getStatusIcon(submission.status)}
                <span className={`ml-2 px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(submission.status)}`}>
                  {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Form Data */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Submitted Data
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {Object.entries(submission.data).map(([key, value]) => (
                    <div key={key} className="border-b border-gray-100 dark:border-gray-700 pb-4 last:border-b-0">
                      <div className="flex flex-col sm:flex-row sm:items-start">
                        <div className="sm:w-1/3">
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </label>
                        </div>
                        <div className="sm:w-2/3 mt-1 sm:mt-0">
                          <div className="text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                            {renderFieldValue(key, value)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Review Comments
                </h2>
              </div>
              <div className="p-6">
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Add your review comments here..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={saveComments}
                    disabled={saving}
                    className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {saving ? 'Saving...' : 'Save Comments'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Actions</h3>
              </div>
              <div className="p-6 space-y-3">
                {submission.status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateSubmissionStatus('completed')}
                      disabled={saving}
                      className="w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {saving ? 'Processing...' : 'Approve Application'}
                    </button>
                    <button
                      onClick={() => updateSubmissionStatus('rejected')}
                      disabled={saving}
                      className="w-full inline-flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      {saving ? 'Processing...' : 'Reject Application'}
                    </button>
                  </>
                )}
                
                {submission.status !== 'pending' && (
                  <button
                    onClick={() => updateSubmissionStatus('pending')}
                    disabled={saving}
                    className="w-full inline-flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors"
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    {saving ? 'Processing...' : 'Mark as Pending'}
                  </button>
                )}
              </div>
            </div>

            {/* Submission Info */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Submission Info</h3>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Category</label>
                  <p className="text-sm text-gray-900 dark:text-white mt-1">
                    {(() => {
                      const categories = JSON.parse(localStorage.getItem('categories') || '[]');
                      const category = categories.find((c: any) => c.id === submission.category);
                      return category?.name || 'Uncategorized';
                    })()}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Submitted At</label>
                  <p className="text-sm text-gray-900 dark:text-white mt-1">
                    {new Date(submission.submittedAt).toLocaleString()}
                  </p>
                </div>
                
                {submission.reviewedBy && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Reviewed By</label>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">{submission.reviewedBy}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Reviewed At</label>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">
                        {submission.reviewedAt ? new Date(submission.reviewedAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionDetail;