import React from 'react';
import { ApplicationFormData } from '../../../pages/AddApplication';
import DocumentUploadItem from './DocumentUploadItem';

interface Step3Props {
    formData: ApplicationFormData;
    updateFormData: (data: Partial<ApplicationFormData>) => void;
}

const requiredDocuments = [
    { id: 'pan_card', name: 'PAN Card' },
    { id: 'aadhaar_card', name: 'Aadhaar Card' },
    { id: 'payslip', name: 'Latest Payslip' },
    { id: 'bank_statement', name: 'Bank Statement (Last 6 months)' },
];

const Step3DocumentUpload: React.FC<Step3Props> = ({ formData, updateFormData }) => {
    const handleFileChange = (id: string, file: File | null) => {
        updateFormData({
            documents: {
                ...formData.documents,
                [id]: file,
            },
        });
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Document Upload</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
                Please upload the required documents. Supported formats: PDF, JPG, PNG. Max size: 5MB.
            </p>
            <div className="space-y-4">
                {requiredDocuments.map(doc => (
                    <DocumentUploadItem
                        key={doc.id}
                        documentName={doc.name}
                        onFileChange={(file) => handleFileChange(doc.id, file)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Step3DocumentUpload;
