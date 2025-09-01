import React from 'react';
import { ApplicationFormData } from '../../../pages/AddApplication';
import { mockProducts } from '../../../data/mockData';
import { CheckCircle, FileText } from 'lucide-react';

interface Step4Props {
    formData: ApplicationFormData;
}

const ReviewItem: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
    </div>
);

const Step4ReviewSubmit: React.FC<Step4Props> = ({ formData }) => {
    const productName = mockProducts.find(p => p.id === formData.productId)?.name || 'N/A';
    const uploadedDocuments = Object.entries(formData.documents).filter(([, file]) => file !== null);

    return (
        <div className="space-y-8 max-w-3xl mx-auto">
            <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Review & Submit</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Please review all the information before submitting.</p>
            </div>

            <div className="space-y-6">
                {/* Personal Information */}
                <section>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Personal Information</h3>
                    <div className="p-4 border rounded-lg grid grid-cols-1 md:grid-cols-2 gap-4">
                        <ReviewItem label="Full Name" value={formData.fullName} />
                        <ReviewItem label="Email" value={formData.email} />
                        <ReviewItem label="Phone" value={formData.phone} />
                        <ReviewItem label="PAN" value={
                            <span className="flex items-center">{formData.pan} {formData.panVerified && <CheckCircle className="h-4 w-4 text-green-500 ml-2" />}</span>
                        } />
                        <ReviewItem label="Aadhaar" value={
                             <span className="flex items-center">{formData.aadhaar} {formData.aadhaarVerified && <CheckCircle className="h-4 w-4 text-green-500 ml-2" />}</span>
                        } />
                    </div>
                </section>

                {/* Loan Details */}
                <section>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Loan Details</h3>
                    <div className="p-4 border rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4">
                        <ReviewItem label="Product" value={productName} />
                        <ReviewItem label="Amount" value={`₹${formData.amount.toLocaleString('en-IN')}`} />
                        <ReviewItem label="Tenure" value={`${formData.tenure} months`} />
                    </div>
                </section>

                {/* Documents */}
                <section>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Uploaded Documents</h3>
                    <div className="p-4 border rounded-lg">
                        {uploadedDocuments.length > 0 ? (
                            <ul className="space-y-2">
                                {uploadedDocuments.map(([id, file]) => (
                                    <li key={id} className="flex items-center text-sm">
                                        <FileText className="h-4 w-4 mr-2 text-gray-500" />
                                        <span className="text-gray-900 dark:text-white">{file?.name}</span>
                                        <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-gray-500">No documents uploaded.</p>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Step4ReviewSubmit;
