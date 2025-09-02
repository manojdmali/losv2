import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { FileText, CreditCard, User, Building, Upload, XCircle, Hash, ExternalLink, HelpCircle, Video, ExternalLink as LinkIcon } from 'lucide-react';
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

  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    createDefaultForms(); // Initialize default forms
    loadForms();
    loadSubmissions();
    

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

    // Get categories from Category Master
    const savedCategories = JSON.parse(localStorage.getItem('categories') || '[]');
    const activeCategories = savedCategories.filter((c: any) => c.status === 'active');

    const categorizedForms: FormCategory[] = activeCategories.map((category: any) => ({
      id: category.id,
      name: category.name,
      icon: category.name.toLowerCase().includes('loan') ? CreditCard :
            category.name.toLowerCase().includes('kyc') || category.name.toLowerCase().includes('document') ? User :
            category.name.toLowerCase().includes('business') ? Building : FileText,
      description: category.description || `Forms related to ${category.name}`,
      forms: allForms.filter(f => f.categoryId === category.id)
    }));

    // Add uncategorized forms
    const uncategorizedForms = allForms.filter(f => !f.categoryId);
    if (uncategorizedForms.length > 0) {
      categorizedForms.push({
        id: 'uncategorized',
        name: 'Other Forms',
        icon: FileText,
        description: 'Uncategorized forms',
        forms: uncategorizedForms
      });
    }

    setCategories(categorizedForms.filter(category => category.forms.length > 0));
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

      {/* Quick Actions */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate('/submissions')}
          className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          View My Submissions ({submissions.length})
        </button>
      </div>

      {activeTab === 'forms' && (
        <div className="space-y-8">
          {categories.map((category) => (
            <div key={category.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm mr-4">
                    <category.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{category.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {category.forms.length} forms
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Forms Grid */}
              <div className="p-6">
                {category.forms.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.forms.map((form) => (
                      <Link
                        key={form.id}
                        to={`/client-form?id=${form.id}`}
                        className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-700 dark:to-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl p-5 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-1"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex items-center space-x-1">
                            <Hash className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{form.fields.length}</span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {form.title}
                          </h4>
                          {form.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{form.description}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Click to start</span>
                          <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                        </div>
                        
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <FileText className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No forms available</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Forms will appear here once they are created for this category.</p>
                  </div>
                )}
              </div>
            </div>
          ))}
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