export const mockFormEngineSchema = {
    fields: [
        { id: 'header_1', type: 'Header', label: 'Client Intake Form', name: 'header_1' },
        { id: 'full_name', type: 'Input', label: 'Full Name', required: true, placeholder: 'John Doe', name: 'full_name' },
        { id: 'email', type: 'Input', inputType: 'email', label: 'Email Address', required: true, name: 'email' },
        { 
            id: 'inquiry_type', 
            type: 'Select', 
            label: 'Inquiry Type', 
            required: true, 
            options: ['General', 'Loan Application', 'Support'],
            name: 'inquiry_type' 
        },
        { id: 'details', type: 'Textarea', label: 'Details', placeholder: 'Please provide more details...', name: 'details' },
        { id: 'terms', type: 'Checkbox', label: 'I agree to the terms and conditions', required: true, name: 'terms' },
    ]
};
