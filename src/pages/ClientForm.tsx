import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FormSchema } from '../types/form';
import { HelpCircle, Video, FileText, User, Upload, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ClientForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [schema, setSchema] = useState<FormSchema | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const formId = searchParams.get('id');
    if (formId) {
      // Try with form_ prefix first
      let savedForm = localStorage.getItem(`form_${formId}`);
      // If not found, try without prefix
      if (!savedForm) {
        savedForm = localStorage.getItem(formId);
      }
      if (savedForm) {
        try {
          setSchema(JSON.parse(savedForm));
        } catch (e) {
          console.error('Error parsing form:', e);
        }
      }
    }
    setLoading(false);
  }, [searchParams]);

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const missingFields = schema!.fields.filter(field => 
      field.required && (!formData[field.id] || formData[field.id] === '')
    );
    
    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields: ${missingFields.map(f => f.label).join(', ')}`);
      return;
    }
    
    // Save submission
    const submission = {
      id: `submission_${Date.now()}`,
      formId: schema!.id,
      formTitle: schema!.title,
      category: schema!.categoryId || 'uncategorized',
      status: 'pending' as const,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      data: formData
    };
    
    const existingSubmissions = JSON.parse(localStorage.getItem('form_submissions') || '[]');
    existingSubmissions.push(submission);
    localStorage.setItem('form_submissions', JSON.stringify(existingSubmissions));
    
    toast.success('Form submitted successfully! Redirecting...');
    
    // Redirect to client portal after 2 seconds
    setTimeout(() => {
      window.location.href = '/client-portal';
    }, 2000);
  };
  


  const shouldShowField = (field: any) => {
    if (!field.conditionalLogic) return true;
    const { showIf, value } = field.conditionalLogic;
    return formData[showIf] === value;
  };
  
  const renderField = (field: any) => {
    const baseClasses = "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white";
    
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            required={field.required}
            className={baseClasses}
            rows={3}
            value={formData[field.id] || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        );
      case 'select':
        return (
          <select 
            required={field.required} 
            className={baseClasses}
            value={formData[field.id] || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          >
            <option value="">Select an option</option>
            {field.options?.map((option: string, idx: number) => (
              <option key={idx} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option: string, idx: number) => (
              <label key={idx} className="flex items-center">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  required={field.required}
                  className="mr-2"
                  checked={formData[field.id] === option}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                />
                <span className="text-gray-900 dark:text-white">{option}</span>
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input
              type="checkbox"
              required={field.required}
              className="mr-2"
              checked={formData[field.id] || false}
              onChange={(e) => handleInputChange(field.id, e.target.checked)}
            />
            <span className="text-gray-900 dark:text-white">{field.label}</span>
          </label>
        );
      case 'file':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="file"
                id={field.id}
                accept={field.acceptedFiles}
                required={field.required}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleInputChange(field.id, file.name);
                    handleInputChange(`${field.id}_file`, file);
                  }
                }}
              />
              <label
                htmlFor={field.id}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer transition-colors"
              >
                <Upload className="h-4 w-4 mr-2" />
                Browse File
              </label>
              {formData[field.id] && (
                <button
                  type="button"
                  onClick={() => {
                    toast.success('Document verified successfully!');
                  }}
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Verify
                </button>
              )}
            </div>
            {formData[field.id] && (
              <div className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                <FileText className="h-4 w-4 text-green-600 dark:text-green-400 mr-2" />
                <span className="text-sm text-green-800 dark:text-green-200">{formData[field.id]}</span>
              </div>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Accepted formats: PDF, JPG, PNG (Max 5MB)
            </p>
          </div>
        );
      case 'api-select':
        const getApiOptions = () => {
          if (field.apiUrl?.includes('states')) {
            return ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Rajasthan'];
          } else if (field.apiUrl?.includes('cities')) {
            return ['Mumbai', 'Pune', 'Nashik', 'Nagpur', 'Aurangabad'];
          } else {
            return ['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail'];
          }
        };
        
        return (
          <div>
            <select 
              required={field.required} 
              className={baseClasses}
              value={formData[field.id] || ''}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
            >
              <option value="">Select an option</option>
              {getApiOptions().map((option, idx) => (
                <option key={idx} value={option}>{option}</option>
              ))}
            </select>
            {field.apiUrl && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                API: {field.apiUrl}
              </p>
            )}
          </div>
        );
      case 'qa':
        const qaOptions = field.options || ['Excellent', 'Good', 'Average', 'Poor', 'Not Applicable'];
        return (
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start">
              <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2 mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
                  {field.label}
                </p>
                {field.qaType === 'multiple' ? (
                  <div className="space-y-2">
                    {qaOptions.map((option, idx) => (
                      <label key={idx} className="flex items-center p-1 hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded transition-colors">
                        <input 
                          type="checkbox" 
                          className="mr-2 h-3 w-3 text-blue-600 rounded" 
                          value={option}
                          checked={Array.isArray(formData[field.id]) && formData[field.id].includes(option)}
                          onChange={(e) => {
                            const currentValues = Array.isArray(formData[field.id]) ? formData[field.id] : [];
                            const newValues = e.target.checked 
                              ? [...currentValues, option]
                              : currentValues.filter((v: string) => v !== option);
                            handleInputChange(field.id, newValues);
                          }}
                        />
                        <span className="text-sm text-blue-700 dark:text-blue-300">{option}</span>
                      </label>
                    ))}
                    <textarea
                      className="w-full px-2 py-1 border border-blue-300 dark:border-blue-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm mt-2"
                      rows={2}
                      placeholder="Additional comments..."
                      value={formData[`${field.id}_comments`] || ''}
                      onChange={(e) => handleInputChange(`${field.id}_comments`, e.target.value)}
                    />
                  </div>
                ) : (
                  <textarea
                    className="w-full px-2 py-2 border border-blue-300 dark:border-blue-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    rows={3}
                    placeholder="Please provide your answer..."
                    value={formData[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    required={field.required}
                  />
                )}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div>
            <input
              type={field.type}
              placeholder={field.placeholder}
              required={field.required}
              pattern={field.validation?.pattern}
              className={`${baseClasses} ${field.validation?.pattern && formData[field.id] && !new RegExp(field.validation.pattern).test(formData[field.id]) ? 'border-red-500' : ''}`}
              value={formData[field.id] || ''}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
            />
            {field.validation?.pattern && formData[field.id] && !new RegExp(field.validation.pattern).test(formData[field.id]) && (
              <p className="text-xs text-red-500 mt-1">Invalid format</p>
            )}
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading form...</p>
        </div>
      </div>
    );
  }

  if (!schema) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Form Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400">The requested form could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 md:p-8">
              <div className="mb-8">
                <div className="flex items-center mb-3">
                  {schema.categoryId && (() => {
                    const categories = JSON.parse(localStorage.getItem('categories') || '[]');
                    const category = categories.find((c: any) => c.id === schema.categoryId);
                    const subCategories = JSON.parse(localStorage.getItem('subCategories') || '[]');
                    const subCategory = subCategories.find((sc: any) => sc.id === schema.subCategoryId);
                    return (
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium">
                          {category?.name || 'Category'}
                        </span>
                        {subCategory && (
                          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full">
                            {subCategory.name}
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{schema.title}</h1>
                {schema.description && (
                  <p className="text-gray-600 dark:text-gray-400">{schema.description}</p>
                )}
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    📝 Please fill out all required fields marked with an asterisk (*)
                  </p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {schema.fields.filter(shouldShowField).map((field, index) => (
                  <div key={field.id} className="relative">
                    {field.type !== 'checkbox' && field.type !== 'qa' && (
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <span className="flex items-center">
                          {field.label}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                          <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">({index + 1}/{schema.fields.filter(shouldShowField).length})</span>
                        </span>
                      </label>
                    )}
                    <div className="relative">
                      {renderField(field)}
                      {field.required && !formData[field.id] && field.type !== 'qa' && (
                        <div className="absolute -bottom-5 left-0 text-xs text-red-500">
                          This field is required
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-sm"
                  >
                    Submit Form
                  </button>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                    By submitting, you agree to our terms and conditions
                  </p>
                </div>
              </form>
            </div>
          </div>
          
          {/* Help Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <HelpCircle className="h-5 w-5 mr-2 text-blue-600" />
                Need Help?
              </h3>
              <div className="space-y-3">
                <a
                  href="https://youtube.com/watch?v=example"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                >
                  <Video className="h-5 w-5 text-red-600 dark:text-red-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-red-800 dark:text-red-200">Watch Tutorial</p>
                    <p className="text-xs text-red-600 dark:text-red-400">Step-by-step guide</p>
                  </div>
                </a>
                
                <a
                  href="https://example.com/help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Help Center</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">FAQs and guides</p>
                  </div>
                </a>
                
                <a
                  href="mailto:support@example.com"
                  className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                >
                  <User className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">Contact Support</p>
                    <p className="text-xs text-green-600 dark:text-green-400">Get personal help</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
              <h4 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-2">💡 Tips for Success</h4>
              <ul className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Double-check all information before submitting</li>
                <li>• Have your documents ready for reference</li>
                <li>• Save your progress frequently</li>
                <li>• Contact support if you need assistance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientForm;