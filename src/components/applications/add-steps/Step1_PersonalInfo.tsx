import React, { useState } from 'react';
import Input from '../../UI/Input';
import Button from '../../UI/Button';
import { ApplicationFormData } from '../../../pages/AddApplication';

interface Step1Props {
    formData: ApplicationFormData;
    updateFormData: (data: Partial<ApplicationFormData>) => void;
}

const Step1PersonalInfo: React.FC<Step1Props> = ({ formData, updateFormData }) => {
    const [verifyingPan, setVerifyingPan] = useState(false);
    const [verifyingAadhaar, setVerifyingAadhaar] = useState(false);

    const handleVerify = (type: 'pan' | 'aadhaar') => {
        if (type === 'pan') {
            setVerifyingPan(true);
            setTimeout(() => {
                updateFormData({ panVerified: true });
                setVerifyingPan(false);
            }, 1500);
        } else {
            setVerifyingAadhaar(true);
            setTimeout(() => {
                updateFormData({ aadhaarVerified: true });
                setVerifyingAadhaar(false);
            }, 1500);
        }
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Full Name"
                    value={formData.fullName}
                    onChange={(e) => updateFormData({ fullName: e.target.value })}
                    placeholder="Enter applicant's full name"
                />
                <Input
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData({ email: e.target.value })}
                    placeholder="example@email.com"
                />
            </div>
            <Input
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData({ phone: e.target.value })}
                placeholder="+91 98765 43210"
            />
            <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">PAN Number</label>
                <div className="flex items-center space-x-2">
                    <Input
                        value={formData.pan}
                        onChange={(e) => updateFormData({ pan: e.target.value.toUpperCase() })}
                        placeholder="ABCDE1234F"
                        className="flex-grow"
                        disabled={formData.panVerified}
                    />
                    <Button
                        type="button"
                        variant={formData.panVerified ? 'secondary' : 'outline'}
                        onClick={() => handleVerify('pan')}
                        loading={verifyingPan}
                        disabled={formData.panVerified || !formData.pan}
                    >
                        {formData.panVerified ? 'Verified' : 'Verify'}
                    </Button>
                </div>
            </div>
            <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Aadhaar Number</label>
                <div className="flex items-center space-x-2">
                    <Input
                        value={formData.aadhaar}
                        onChange={(e) => updateFormData({ aadhaar: e.target.value })}
                        placeholder="1234 5678 9012"
                        className="flex-grow"
                        disabled={formData.aadhaarVerified}
                    />
                    <Button
                        type="button"
                        variant={formData.aadhaarVerified ? 'secondary' : 'outline'}
                        onClick={() => handleVerify('aadhaar')}
                        loading={verifyingAadhaar}
                        disabled={formData.aadhaarVerified || !formData.aadhaar}
                    >
                        {formData.aadhaarVerified ? 'Verified' : 'Verify'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step1PersonalInfo;
