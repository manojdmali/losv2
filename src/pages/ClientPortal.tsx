import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, CreditCard, User, Building, Upload, Clock, CheckCircle, XCircle, Eye, ThumbsUp, ThumbsDown, Calendar, Hash, ExternalLink, HelpCircle, Video, ExternalLink as LinkIcon } from 'lucide-react';
import createDefaultForms from '../components/FormBuilder/DefaultTemplates';
import SubmissionViewer from '../components/FormBuilder/SubmissionViewer';
import toast from 'react-hot-toast';

interface FormCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  forms: any[];
}

interface FormSubmission {
  id: string;
  formId: string;
  formTitle: string;
  category: string;
  status: 'pending' | 'completed' | 'rejected';
  submittedAt: string;
  data: any;
}

const ClientPortal: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<FormCategory[]>([]);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [activeTab, setActiveTab] = useState<'forms' | 'submissions'>('forms');
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);

  useEffect(() => {
    createDefaultForms(); // Initialize default forms
    loadForms();
    loadSubmissions();
    
    // Set active tab from URL parameter
    const tab = searchParams.get('tab');
    if (tab === 'submissions') {
      setActiveTab('submissions');
    } else {
      setActiveTab('forms');
    }
  }, [searchParams]);

  const loadForms = () => {
    const allForms = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('form_')) {
        try {
          const form = JSON.parse(localStorage.getItem(key) || '');
          if (form && form.title && form.fields && Array.isArray(form.fields)) {
            allForms.push(form);
          }
        } catch (e) {
          console.warn('Invalid form data for key:', key);
        }
      }
    }

    const categorizedForms: FormCategory[] = [
      {
        id: 'loan',
        name: 'Loan Applications',
        icon: CreditCard,
        description: 'Apply for various loan products',
        forms: allForms.filter(f => f && f.title && f.title.toLowerCase().includes('loan'))
      },
      {
        id: 'kyc',
        name: 'KYC Verification',
        icon: User,
        description: 'Complete your identity verification',
        forms: allForms.filter(f => f && f.title && (f.title.toLowerCase().includes('kyc') || f.title.toLowerCase().includes('verification')))
      },
      {
        id: 'business',
        name: 'Business Details',
        icon: Building,
        description: 'Business registration and information',
        forms: allForms.filter(f => f && f.title && f.title.toLowerCase().includes('business'))
      },
      {
        id: 'documents',
        name: 'Document Upload',
        icon: Upload,
        description: 'Upload required documents',
        forms: allForms.filter(f => f && f.title && (f.title.toLowerCase().includes('document') || f.title.toLowerCase().includes('upload')))
      },
      {
        id: 'other',
        name: 'Other Forms',
        icon: FileText,
        description: 'Additional forms and applications',
        forms: allForms.filter(f => 
          f && f.title &&
          !f.title.toLowerCase().includes('loan') &&
          !f.title.toLowerCase().includes('kyc') &&
          !f.title.toLowerCase().includes('business') &&
          !f.title.toLowerCase().includes('document') &&
          !f.title.toLowerCase().includes('verification') &&
          !f.title.toLowerCase().includes('upload')
        )
      }
    ].filter(category => category.forms.length > 0);

    setCategories(categorizedForms);
  };

  const loadSubmissions = () => {
    const savedSubmissions = localStorage.getItem('form_submissions');
    if (savedSubmissions) {
      const parsed = JSON.parse(savedSubmissions);
      // Sort by submission date (newest first)
      parsed.sort((a: FormSubmission, b: FormSubmission) => 
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
      setSubmissions(parsed);
    }
  };
  
  const updateSubmissionStatus = (submissionId: string, newStatus: 'pending' | 'completed' | 'rejected') => {
    const updatedSubmissions = submissions.map(sub => 
      sub.id === submissionId 
        ? { ...sub, status: newStatus, updatedAt: new Date().toISOString() }
        : sub
    );
    setSubmissions(updatedSubmissions);
    localStorage.setItem('form_submissions', JSON.stringify(updatedSubmissions));
    toast.success(`Status updated to ${newStatus}`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected': return <XCircle className="h-5 w-5 text-red-500" />;
      default: return <Clock className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Client Portal</h1>
          <p className="text-gray-600 dark:text-gray-400">Access and complete your forms</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <button
            onClick={() => setShowDocumentUpload(true)}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Documents
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => { setActiveTab('forms'); setSearchParams({ tab: 'forms' }); }}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'forms'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            Available Forms
          </button>
          <button
            onClick={() => { setActiveTab('submissions'); setSearchParams({ tab: 'submissions' }); }}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'submissions'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            My Submissions ({submissions.length})
          </button>
        </nav>
      </div>

      {activeTab === 'forms' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg mr-3">
                  <category.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{category.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{category.description}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {category.forms.map((form) => (
                  <Link
                    key={form.id}
                    to={`/client-form?id=${form.id}`}
                    className="group block p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center">
                          <h4 className="font-medium text-gray-900 dark:text-white truncate">{form.title}</h4>
                          <ExternalLink className="h-3 w-3 text-gray-400 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        {form.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{form.description}</p>
                        )}
                      </div>
                      <div className="flex items-center ml-2">
                        <Hash className="h-3 w-3 text-gray-400 mr-1" />
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{form.fields.length}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              {category.forms.length === 0 && (
                <div className="text-center py-6">
                  <FileText className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm">No forms available</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'submissions' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
          {submissions.length > 0 ? (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2" />
                          Form Details
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          Submitted
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {submissions.map((submission) => (
                      <tr key={submission.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {submission.formTitle}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                                <Hash className="h-3 w-3 mr-1" />
                                {submission.id.slice(-8)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {submission.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getStatusIcon(submission.status)}
                            <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(submission.status)}`}>
                              {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">
                            {new Date(submission.submittedAt).toLocaleDateString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(submission.submittedAt).toLocaleTimeString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {submission.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => updateSubmissionStatus(submission.id, 'completed')}
                                  className="inline-flex items-center px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-md hover:bg-green-200 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800 transition-colors"
                                  title="Approve"
                                >
                                  <ThumbsUp className="h-3 w-3 mr-1" />
                                  Approve
                                </button>
                                <button
                                  onClick={() => updateSubmissionStatus(submission.id, 'rejected')}
                                  className="inline-flex items-center px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800 transition-colors"
                                  title="Reject"
                                >
                                  <ThumbsDown className="h-3 w-3 mr-1" />
                                  Reject
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => setSelectedSubmission(submission)}
                              className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800 transition-colors"
                              title="View Details"
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Mobile Card View */}
              <div className="lg:hidden divide-y divide-gray-200 dark:divide-gray-700">
                {submissions.map((submission) => (
                  <div key={submission.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {submission.formTitle}
                        </h3>
                        <div className="flex items-center mt-1">
                          <Hash className="h-3 w-3 text-gray-400 mr-1" />
                          <span className="text-xs text-gray-500 dark:text-gray-400">{submission.id.slice(-8)}</span>
                        </div>
                      </div>
                      <div className="flex items-center ml-2">
                        {getStatusIcon(submission.status)}
                        <span className={`ml-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(submission.status)}`}>
                          {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {submission.category}
                      </span>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(submission.submittedAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {submission.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateSubmissionStatus(submission.id, 'completed')}
                            className="flex-1 inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-md hover:bg-green-200 dark:bg-green-900 dark:text-green-300 transition-colors"
                          >
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            Approve
                          </button>
                          <button
                            onClick={() => updateSubmissionStatus(submission.id, 'rejected')}
                            className="flex-1 inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900 dark:text-red-300 transition-colors"
                          >
                            <ThumbsDown className="h-3 w-3 mr-1" />
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setSelectedSubmission(submission)}
                        className="flex-1 inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 transition-colors"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FileText className="h-8 w-8 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No submissions yet</h3>
              <p className="text-gray-600 dark:text-gray-400">Complete some forms to see your submissions here.</p>
            </div>
          )}
        </div>
      )}
      
      {/* Help Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-start">
          <HelpCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Need Help?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Get assistance with filling out forms and understanding the application process.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://example.com/help"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-lg border border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm"
              >
                <LinkIcon className="h-4 w-4 mr-2" />
                Help Center
              </a>
              <a
                href="https://youtube.com/watch?v=example"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm"
              >
                <Video className="h-4 w-4 mr-2" />
                Video Guide
              </a>
              <a
                href="mailto:support@example.com"
                className="inline-flex items-center px-3 py-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/20 transition-colors text-sm"
              >
                <User className="h-4 w-4 mr-2" />
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      {selectedSubmission && (
        <SubmissionViewer
          submission={selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
      
      {showDocumentUpload && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setShowDocumentUpload(false)}></div>
            
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Upload Documents</h3>
                <button onClick={() => setShowDocumentUpload(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Document Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option>Identity Proof</option>
                    <option>Address Proof</option>
                    <option>Income Proof</option>
                    <option>Bank Statement</option>
                    <option>Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                    <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setShowDocumentUpload(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      toast.success('Document uploaded successfully!');
                      setShowDocumentUpload(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Upload
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientPortal;