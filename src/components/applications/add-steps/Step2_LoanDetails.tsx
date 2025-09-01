import React from 'react';
import Input from '../../UI/Input';
import Select from '../../UI/Select';
import { ApplicationFormData } from '../../../pages/AddApplication';
import { mockProducts } from '../../../data/mockData';

interface Step2Props {
    formData: ApplicationFormData;
    updateFormData: (data: Partial<ApplicationFormData>) => void;
}

const Step2LoanDetails: React.FC<Step2Props> = ({ formData, updateFormData }) => {
    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Loan Details</h2>
            <Select
                label="Loan Product"
                value={formData.productId}
                onChange={(e) => updateFormData({ productId: e.target.value })}
            >
                {mockProducts.map(product => (
                    <option key={product.id} value={product.id}>{product.name}</option>
                ))}
            </Select>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Loan Amount (₹)"
                    type="number"
                    value={formData.amount}
                    onChange={(e) => updateFormData({ amount: Number(e.target.value) })}
                    placeholder="e.g., 500000"
                />
                <Input
                    label="Tenure (Months)"
                    type="number"
                    value={formData.tenure}
                    onChange={(e) => updateFormData({ tenure: Number(e.target.value) })}
                    placeholder="e.g., 24"
                />
            </div>
        </div>
    );
};

export default Step2LoanDetails;
