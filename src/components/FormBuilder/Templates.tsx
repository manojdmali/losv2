import React from 'react';
import { FormSchema } from '../../types/form';
import { FileText, User, CreditCard, Building } from 'lucide-react';

const templates: FormSchema[] = [
  {
    id: 'contact-form',
    title: 'Contact Form',
    description: 'Basic contact information form',
    fields: [
      { id: 'name', type: 'text', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
      { id: 'email', type: 'email', label: 'Email Address', required: true, placeholder: 'Enter your email' },
      { id: 'phone', type: 'text', label: 'Phone Number', required: false, placeholder: 'Enter your phone number' },
      { id: 'message', type: 'textarea', label: 'Message', required: true, placeholder: 'Enter your message' }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'loan-application',
    title: 'Loan Application Form',
    description: 'Complete loan application with personal and financial details',
    fields: [
      { id: 'fullName', type: 'text', label: 'Full Name', required: true, placeholder: 'Enter full name' },
      { id: 'email', type: 'email', label: 'Email', required: true, placeholder: 'Enter email address' },
      { id: 'phone', type: 'text', label: 'Phone Number', required: true, placeholder: 'Enter phone number' },
      { id: 'dob', type: 'date', label: 'Date of Birth', required: true },
      { id: 'income', type: 'number', label: 'Monthly Income', required: true, placeholder: 'Enter monthly income' },
      { id: 'loanAmount', type: 'number', label: 'Loan Amount', required: true, placeholder: 'Enter desired loan amount' },
      { id: 'loanPurpose', type: 'select', label: 'Loan Purpose', required: true, options: ['Home Purchase', 'Car Purchase', 'Business', 'Personal', 'Education'] },
      { id: 'employment', type: 'radio', label: 'Employment Status', required: true, options: ['Employed', 'Self-Employed', 'Unemployed', 'Retired'] }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'kyc-form',
    title: 'KYC Verification Form',
    description: 'Know Your Customer verification form',
    fields: [
      { id: 'firstName', type: 'text', label: 'First Name', required: true, placeholder: 'Enter first name' },
      { id: 'lastName', type: 'text', label: 'Last Name', required: true, placeholder: 'Enter last name' },
      { id: 'idType', type: 'select', label: 'ID Type', required: true, options: ['Passport', 'Driver License', 'National ID', 'SSN'] },
      { id: 'idNumber', type: 'text', label: 'ID Number', required: true, placeholder: 'Enter ID number' },
      { id: 'address', type: 'textarea', label: 'Address', required: true, placeholder: 'Enter complete address' },
      { id: 'nationality', type: 'text', label: 'Nationality', required: true, placeholder: 'Enter nationality' },
      { id: 'consent', type: 'checkbox', label: 'I consent to KYC verification process', required: true }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'business-registration',
    title: 'Business Registration Form',
    description: 'Business information and registration details',
    fields: [
      { id: 'businessName', type: 'text', label: 'Business Name', required: true, placeholder: 'Enter business name' },
      { id: 'businessType', type: 'select', label: 'Business Type', required: true, options: ['LLC', 'Corporation', 'Partnership', 'Sole Proprietorship'] },
      { id: 'industry', type: 'select', label: 'Industry', required: true, options: ['Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Other'] },
      { id: 'employees', type: 'number', label: 'Number of Employees', required: true, placeholder: 'Enter number of employees' },
      { id: 'revenue', type: 'number', label: 'Annual Revenue', required: true, placeholder: 'Enter annual revenue' },
      { id: 'description', type: 'textarea', label: 'Business Description', required: true, placeholder: 'Describe your business' }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

interface TemplatesProps {
  onSelectTemplate: (template: FormSchema) => void;
}

const Templates: React.FC<TemplatesProps> = ({ onSelectTemplate }) => {
  const getIcon = (templateId: string) => {
    switch (templateId) {
      case 'contact-form': return User;
      case 'loan-application': return CreditCard;
      case 'kyc-form': return FileText;
      case 'business-registration': return Building;
      default: return FileText;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Form Templates</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Choose a template to get started quickly</p>
      </div>
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {templates.map((template) => {
          const Icon = getIcon(template.id);
          return (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
            >
              <div className="flex items-start">
                <Icon className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{template.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{template.fields.length} fields</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Templates;