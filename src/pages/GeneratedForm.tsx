import React from 'react';
// import { FormParser } from '@form-engine/parser'; // Package not available
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
// import { Button as AntdButton } from 'antd'; // Commented out

import Card from '../components/UI/Card';
// import { mockFormEngineSchema } from '../data/mockFormData'; // Not needed for placeholder

const GeneratedForm: React.FC = () => {
    
    const handleSubmit = (data: any) => {
        console.log('Form Submission Data:', data);
        toast.success('Form submitted successfully! Check the console for the data.');
    };

    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Generated Form</h1>
                    <p className="text-gray-600 dark:text-gray-400">This is an example of a form rendered from a saved JSON schema.</p>
                </div>
                 <Link to="/form-builder" className="text-sm text-blue-600 hover:underline mt-2 sm:mt-0">
                    &larr; Back to Form Generator
                </Link>
            </div>

            <Card>
                <div className="p-8 text-center">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Generated Form Preview</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">This form will be rendered from JSON schema once the @form-engine/parser package is available.</p>
                    <button 
                        onClick={() => handleSubmit({sample: 'data'})} 
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Test Submit
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default GeneratedForm;
