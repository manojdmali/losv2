import { FormSchema } from '../../types/form';

export const createDefaultForms = () => {
  const defaultForms: FormSchema[] = [
    {
      id: 'comprehensive_test_form',
      title: 'Comprehensive Test Form',
      description: 'Test form showcasing all field types and features',
      fields: [
        { id: 'fullName', type: 'text', label: 'Full Name', required: true, placeholder: 'Enter your full name', validation: { pattern: '^[a-zA-Z\\s]{2,50}$' } },
        { id: 'email', type: 'email', label: 'Email Address', required: true, placeholder: 'Enter your email', validation: { pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' } },
        { id: 'phone', type: 'text', label: 'Phone Number', required: true, placeholder: 'Enter 10-digit phone number', validation: { pattern: '^[0-9]{10}$' } },
        { id: 'dob', type: 'date', label: 'Date of Birth', required: true },
        { id: 'age', type: 'number', label: 'Age', required: true, placeholder: 'Enter your age', validation: { min: 18, max: 100 } },
        { id: 'state', type: 'api-select', label: 'State', required: true, apiUrl: 'https://api.example.com/states' },
        { id: 'city', type: 'api-select', label: 'City', required: true, apiUrl: 'https://api.example.com/cities', conditionalLogic: { showIf: 'state', value: 'Maharashtra' } },
        { id: 'gender', type: 'radio', label: 'Gender', required: true, options: ['Male', 'Female', 'Other', 'Prefer not to say'] },
        { id: 'maritalStatus', type: 'select', label: 'Marital Status', required: true, options: ['Single', 'Married', 'Divorced', 'Widowed'] },
        { id: 'hasChildren', type: 'radio', label: 'Do you have children?', required: true, options: ['Yes', 'No'] },
        { id: 'numberOfChildren', type: 'number', label: 'Number of Children', required: true, placeholder: 'Enter number', conditionalLogic: { showIf: 'hasChildren', value: 'Yes' } },
        { id: 'hobbies', type: 'checkbox', label: 'I enjoy outdoor activities', required: false },
        { id: 'skills', type: 'checkbox', label: 'I have technical skills', required: false },
        { id: 'idProof', type: 'file', label: 'Upload ID Proof', required: true, acceptedFiles: '.pdf,.jpg,.jpeg,.png' },
        { id: 'resume', type: 'file', label: 'Upload Resume', required: false, acceptedFiles: '.pdf,.doc,.docx' },
        { id: 'address', type: 'textarea', label: 'Complete Address', required: true, placeholder: 'Enter your complete address with pincode' },
        { id: 'experience', type: 'qa', label: 'Describe your work experience and career goals in detail.', required: true, qaType: 'single' },
        { id: 'preferences', type: 'qa', label: 'What are your preferences for the following?', required: true, qaType: 'multiple', options: ['Remote Work', 'Flexible Hours', 'Team Collaboration', 'Individual Projects', 'Learning Opportunities'] },
        { id: 'additionalInfo', type: 'textarea', label: 'Additional Information', required: false, placeholder: 'Any additional information you would like to share' },
        { id: 'newsletter', type: 'checkbox', label: 'Subscribe to our newsletter for updates', required: false },
        { id: 'terms', type: 'checkbox', label: 'I agree to the terms and conditions', required: true }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'loan_personal_001',
      title: 'Personal Loan Application',
      description: 'Apply for a personal loan with competitive rates',
      fields: [
        { id: 'fullName', type: 'text', label: 'Full Name', required: true, placeholder: 'Enter your full name', validation: { pattern: '^[a-zA-Z\\s]{2,50}$' } },
        { id: 'email', type: 'email', label: 'Email Address', required: true, placeholder: 'Enter your email' },
        { id: 'phone', type: 'text', label: 'Phone Number', required: true, placeholder: 'Enter your phone number', validation: { pattern: '^[0-9]{10}$' } },
        { id: 'dob', type: 'date', label: 'Date of Birth', required: true },
        { id: 'state', type: 'api-select', label: 'State', required: true, apiUrl: 'https://api.example.com/states' },
        { id: 'city', type: 'api-select', label: 'City', required: true, apiUrl: 'https://api.example.com/cities', conditionalLogic: { showIf: 'state', value: 'Maharashtra' } },
        { id: 'income', type: 'number', label: 'Monthly Income', required: true, placeholder: 'Enter monthly income in USD' },
        { id: 'loanAmount', type: 'number', label: 'Loan Amount', required: true, placeholder: 'Enter desired loan amount' },
        { id: 'purpose', type: 'select', label: 'Loan Purpose', required: true, options: ['Debt Consolidation', 'Home Improvement', 'Medical Expenses', 'Education', 'Other'] },
        { id: 'employment', type: 'radio', label: 'Employment Status', required: true, options: ['Full-time Employee', 'Part-time Employee', 'Self-Employed', 'Unemployed'] },
        { id: 'hasCoApplicant', type: 'radio', label: 'Do you have a co-applicant?', required: true, options: ['Yes', 'No'] },
        { id: 'coApplicantName', type: 'text', label: 'Co-Applicant Name', required: true, placeholder: 'Enter co-applicant name', conditionalLogic: { showIf: 'hasCoApplicant', value: 'Yes' } },
        { id: 'loanExperience', type: 'qa', label: 'Have you taken a loan before? Please describe your experience.', required: false, qaType: 'single' }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'kyc_verification_001',
      title: 'KYC Identity Verification',
      description: 'Complete your identity verification process',
      fields: [
        { id: 'firstName', type: 'text', label: 'First Name', required: true, placeholder: 'Enter your first name', validation: { pattern: '^[a-zA-Z]{2,30}$' } },
        { id: 'lastName', type: 'text', label: 'Last Name', required: true, placeholder: 'Enter your last name', validation: { pattern: '^[a-zA-Z]{2,30}$' } },
        { id: 'middleName', type: 'text', label: 'Middle Name', required: false, placeholder: 'Enter your middle name (optional)' },
        { id: 'dob', type: 'date', label: 'Date of Birth', required: true },
        { id: 'nationality', type: 'text', label: 'Nationality', required: true, placeholder: 'Enter your nationality' },
        { id: 'idType', type: 'select', label: 'ID Document Type', required: true, options: ['PAN Card', 'Aadhaar Card', 'Passport', 'Driver License', 'Voter ID'] },
        { id: 'idNumber', type: 'text', label: 'ID Document Number', required: true, placeholder: 'Enter your ID number', validation: { pattern: '^[A-Z0-9]{8,12}$' } },
        { id: 'idProof', type: 'file', label: 'Upload ID Proof', required: true, acceptedFiles: '.pdf,.jpg,.jpeg,.png' },
        { id: 'addressProof', type: 'file', label: 'Upload Address Proof', required: true, acceptedFiles: '.pdf,.jpg,.jpeg,.png' },
        { id: 'salarySlip', type: 'file', label: 'Upload Salary Slip', required: false, acceptedFiles: '.pdf,.jpg,.jpeg,.png' },
        { id: 'address', type: 'textarea', label: 'Residential Address', required: true, placeholder: 'Enter your complete address' },
        { id: 'verificationQuestions', type: 'qa', label: 'Please rate your experience with the following services:', required: true, qaType: 'multiple', options: ['Online Banking', 'Mobile Apps', 'Customer Service', 'ATM Services', 'Branch Services'] },
        { id: 'consent', type: 'checkbox', label: 'I consent to identity verification and data processing', required: true }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'business_registration_001',
      title: 'Business Registration Form',
      description: 'Register your business for loan services',
      fields: [
        { id: 'businessName', type: 'text', label: 'Business Name', required: true, placeholder: 'Enter your business name' },
        { id: 'businessType', type: 'select', label: 'Business Type', required: true, options: ['Sole Proprietorship', 'Partnership', 'LLC', 'Corporation', 'Non-Profit'] },
        { id: 'industry', type: 'api-select', label: 'Industry', required: true, apiUrl: 'https://api.example.com/industries' },
        { id: 'registrationNumber', type: 'text', label: 'Business Registration Number', required: true, placeholder: 'Enter registration number', validation: { pattern: '^[A-Z0-9]{6,15}$' } },
        { id: 'taxId', type: 'text', label: 'Tax ID / EIN', required: true, placeholder: 'Enter tax identification number', validation: { pattern: '^[0-9]{2}-[0-9]{7}$' } },
        { id: 'employees', type: 'number', label: 'Number of Employees', required: true, placeholder: 'Enter number of employees' },
        { id: 'annualRevenue', type: 'number', label: 'Annual Revenue', required: true, placeholder: 'Enter annual revenue in USD' },
        { id: 'businessAddress', type: 'textarea', label: 'Business Address', required: true, placeholder: 'Enter complete business address' },
        { id: 'description', type: 'textarea', label: 'Business Description', required: true, placeholder: 'Describe your business activities' },
        { id: 'businessGoals', type: 'qa', label: 'What are your primary business goals for the next 5 years?', required: false, qaType: 'single' }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'document_upload_001',
      title: 'Document Upload Form',
      description: 'Upload required documents for verification',
      fields: [
        { id: 'applicantName', type: 'text', label: 'Applicant Name', required: true, placeholder: 'Enter applicant name' },
        { id: 'applicationId', type: 'text', label: 'Application ID', required: true, placeholder: 'Enter your application ID', validation: { pattern: '^APP[0-9]{6}$' } },
        { id: 'documentType', type: 'select', label: 'Document Type', required: true, options: ['Identity Proof', 'Address Proof', 'Income Proof', 'Bank Statement', 'Tax Return', 'Business License', 'Other'] },
        { id: 'documentDescription', type: 'textarea', label: 'Document Description', required: false, placeholder: 'Describe the document (optional)' },
        { id: 'uploadConsent', type: 'checkbox', label: 'I confirm that all uploaded documents are authentic and accurate', required: true }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  // Save default forms to localStorage if they don't exist
  defaultForms.forEach(form => {
    const existingForm = localStorage.getItem(`form_${form.id}`);
    if (!existingForm) {
      localStorage.setItem(`form_${form.id}`, JSON.stringify(form));
    }
  });
};

export default createDefaultForms;