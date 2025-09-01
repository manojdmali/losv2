import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { faker } from '@faker-js/faker';

import { AppDispatch } from '../store';
import { addApplication, LoanApplication } from '../store/slices/applicationSlice';
import { mockProducts } from '../data/mockData';

import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Stepper from '../components/applications/add-steps/Stepper';
import Step1PersonalInfo from '../components/applications/add-steps/Step1_PersonalInfo';
import Step2LoanDetails from '../components/applications/add-steps/Step2_LoanDetails';
import Step3DocumentUpload from '../components/applications/add-steps/Step3_DocumentUpload';
import Step4ReviewSubmit from '../components/applications/add-steps/Step4_ReviewSubmit';

export interface ApplicationFormData {
    fullName: string;
    email: string;
    phone: string;
    pan: string;
    panVerified: boolean;
    aadhaar: string;
    aadhaarVerified: boolean;
    productId: string;
    amount: number;
    tenure: number;
    documents: { [key: string]: File | null };
}

const steps = ['Personal Info', 'Loan Details', 'Documents', 'Review & Submit'];

const AddApplication: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<ApplicationFormData>({
        fullName: '',
        email: '',
        phone: '',
        pan: '',
        panVerified: false,
        aadhaar: '',
        aadhaarVerified: false,
        productId: mockProducts[0].id,
        amount: 50000,
        tenure: 12,
        documents: {},
    });

    const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const updateFormData = (data: Partial<ApplicationFormData>) => {
        setFormData(prev => ({ ...prev, ...data }));
    };

    const handleSubmit = () => {
        const product = mockProducts.find(p => p.id === formData.productId);
        if (!product) {
            toast.error("Invalid product selected.");
            return;
        }

        const newApplication: LoanApplication = {
            id: faker.string.uuid(),
            customerId: faker.string.uuid(),
            customerName: formData.fullName,
            productId: formData.productId,
            productName: product.name,
            amount: formData.amount,
            tenure: formData.tenure,
            status: 'submitted',
            submittedAt: new Date().toISOString(),
            assignedTo: 'Unassigned',
        };

        dispatch(addApplication(newApplication));
        toast.success("Application submitted successfully!");
        navigate('/applications');
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1PersonalInfo formData={formData} updateFormData={updateFormData} />;
            case 2:
                return <Step2LoanDetails formData={formData} updateFormData={updateFormData} />;
            case 3:
                return <Step3DocumentUpload formData={formData} updateFormData={updateFormData} />;
            case 4:
                return <Step4ReviewSubmit formData={formData} />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">New Loan Application</h1>
                    <p className="text-gray-600 dark:text-gray-400">Fill out the form to create a new application.</p>
                </div>
            </div>

            <Card>
                <Stepper steps={steps} currentStep={currentStep} />
                <div className="mt-8">
                    {renderStep()}
                </div>
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <Button
                        variant="outline"
                        onClick={handleBack}
                        disabled={currentStep === 1}
                    >
                        Back
                    </Button>
                    {currentStep < steps.length ? (
                        <Button onClick={handleNext}>
                            Next
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit}>
                            Submit Application
                        </Button>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default AddApplication;
