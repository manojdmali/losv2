import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

import { RootState, AppDispatch } from '../store';
import { LoanApplication, updateApplication } from '../store/slices/applicationSlice';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import ApplicationFormModal from '../components/applications/ApplicationFormModal';
import ActionModal from '../components/applications/ActionModal';

import { ArrowLeft, Edit, CheckCircle, XCircle, Clock, User, FileText, DollarSign, Percent, Calendar, Mail, Phone } from 'lucide-react';

const ApplicationDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { applications } = useSelector((state: RootState) => state.application);
    const application = applications.find(app => app.id === id);

    const [isFormModalOpen, setFormModalOpen] = useState(false);
    const [isActionModalOpen, setActionModalOpen] = useState(false);

    const handleTakeAction = (newStatus: LoanApplication['status'], comments: string) => {
        if (application) {
            dispatch(updateApplication({ ...application, status: newStatus }));
            toast.success(`Application status updated to "${newStatus}". ${comments ? 'Comments added.' : ''}`);
            setActionModalOpen(false);
        }
    };

    const statusInfo: { [key: string]: { color: string; icon: React.ReactNode } } = {
        draft: { color: 'text-gray-500', icon: <Clock className="h-5 w-5" /> },
        submitted: { color: 'text-blue-500', icon: <Clock className="h-5 w-5" /> },
        'under-review': { color: 'text-yellow-500', icon: <Clock className="h-5 w-5" /> },
        approved: { color: 'text-green-500', icon: <CheckCircle className="h-5 w-5" /> },
        rejected: { color: 'text-red-500', icon: <XCircle className="h-5 w-5" /> },
        disbursed: { color: 'text-purple-500', icon: <CheckCircle className="h-5 w-5" /> },
    };

    const timeline = [
        { status: 'Submitted', date: application?.submittedAt, user: 'System' },
        { status: 'Assigned', date: new Date(new Date(application?.submittedAt || 0).getTime() + 3600000).toISOString(), user: 'Auto-Assigner', details: `To ${application?.assignedTo}` },
        { status: 'Reviewed', date: new Date(new Date(application?.submittedAt || 0).getTime() + 86400000).toISOString(), user: application?.assignedTo },
        ...(application?.status === 'approved' || application?.status === 'rejected' ? [{ status: application.status, date: new Date(new Date(application?.submittedAt || 0).getTime() + 172800000).toISOString(), user: 'Priya Sharma' }] : []),
    ];
    
    const documents = [
        { name: 'Aadhar Card', status: 'verified' },
        { name: 'PAN Card', status: 'verified' },
        { name: 'Bank Statement (6 Months)', status: 'verified' },
        { name: 'Salary Slips (3 Months)', status: 'pending' },
        { name: 'Address Proof', status: 'rejected', reason: 'Document unclear' },
    ];


    if (!application) {
        return (
            <div className="text-center p-10">
                <h1 className="text-2xl font-bold">Application not found</h1>
                <Link to="/applications" className="text-blue-600 hover:underline mt-4 inline-block">
                    Go back to applications
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <button onClick={() => navigate(-1)} className="flex items-center text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white mb-2">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Back
                    </button>
                    <div className="flex items-center space-x-3">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Application #{application.id.slice(0, 8)}</h1>
                        <span className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full capitalize ${statusInfo[application.status].color.replace('text', 'bg').replace('-500', '-100')} ${statusInfo[application.status].color}`}>
                            {statusInfo[application.status].icon}
                            <span className="ml-2">{application.status.replace('-', ' ')}</span>
                        </span>
                    </div>
                </div>
                <div className="flex space-x-2 mt-4 sm:mt-0">
                    <Button variant="outline" onClick={() => setFormModalOpen(true)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                    </Button>
                    <Button onClick={() => setActionModalOpen(true)}>
                        Take Action
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Loan Summary</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 rounded-full"><FileText className="h-5 w-5 text-blue-600"/></div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Loan Product</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{application.productName}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-green-100 rounded-full"><DollarSign className="h-5 w-5 text-green-600"/></div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Amount</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">₹{application.amount.toLocaleString('en-IN')}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-yellow-100 rounded-full"><Percent className="h-5 w-5 text-yellow-600"/></div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Interest Rate</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">12.5%</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-purple-100 rounded-full"><Calendar className="h-5 w-5 text-purple-600"/></div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Tenure</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{application.tenure} Months</p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Activity Timeline</h3>
                        <div className="space-y-6">
                            {timeline.map((item, index) => (
                                <div key={index} className="flex space-x-4">
                                    <div className="flex flex-col items-center">
                                        <div className={`p-2 rounded-full ${statusInfo[item.status.toLowerCase().replace(' ', '-')]?.color.replace('text', 'bg').replace('-500', '-100') || 'bg-gray-100'}`}>
                                            {statusInfo[item.status.toLowerCase().replace(' ', '-')]?.icon || <Clock className="h-5 w-5 text-gray-500"/>}
                                        </div>
                                        {index < timeline.length - 1 && <div className="w-px h-full bg-gray-300 dark:bg-gray-600" />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">{item.status}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(item.date || 0).toLocaleString()} by {item.user}
                                        </p>
                                        {item.details && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{item.details}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <Card>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Customer Information</h3>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <User className="h-4 w-4 text-gray-500"/>
                                <span className="text-gray-900 dark:text-white">{application.customerName}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="h-4 w-4 text-gray-500"/>
                                <span className="text-gray-900 dark:text-white">customer@example.com</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="h-4 w-4 text-gray-500"/>
                                <span className="text-gray-900 dark:text-white">+91 98765 43210</span>
                            </div>
                            <div className="pt-2 mt-2 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-sm text-gray-500">KYC Status: <span className="font-semibold text-green-600">Verified</span></p>
                                <p className="text-sm text-gray-500">Credit Score: <span className="font-semibold text-green-600">780</span></p>
                            </div>
                        </div>
                    </Card>
                    <Card>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Document Checklist</h3>
                        <div className="space-y-3">
                            {documents.map((doc, index) => (
                                <div key={index}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            {doc.status === 'verified' && <CheckCircle className="h-4 w-4 text-green-500"/>}
                                            {doc.status === 'pending' && <Clock className="h-4 w-4 text-yellow-500"/>}
                                            {doc.status === 'rejected' && <XCircle className="h-4 w-4 text-red-500"/>}
                                            <p className="text-sm text-gray-900 dark:text-white">{doc.name}</p>
                                        </div>
                                        <span className={`text-xs font-medium capitalize ${
                                            doc.status === 'verified' ? 'text-green-600' :
                                            doc.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                                        }`}>{doc.status}</span>
                                    </div>
                                    {doc.status === 'rejected' && <p className="text-xs text-red-500 ml-6">{doc.reason}</p>}
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            <ApplicationFormModal
                isOpen={isFormModalOpen}
                onClose={() => setFormModalOpen(false)}
                application={application}
            />

            <ActionModal
                isOpen={isActionModalOpen}
                onClose={() => setActionModalOpen(false)}
                onConfirm={handleTakeAction}
                application={application}
            />
        </div>
    );
};

export default ApplicationDetails;
