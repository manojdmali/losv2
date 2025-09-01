import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';
import Button from '../../UI/Button';

interface DocumentUploadItemProps {
    documentName: string;
    onFileChange: (file: File | null) => void;
}

type UploadStatus = 'pending' | 'uploading' | 'uploaded' | 'error';

const DocumentUploadItem: React.FC<DocumentUploadItemProps> = ({ documentName, onFileChange }) => {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<UploadStatus>('pending');
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatus('uploading');
            onFileChange(selectedFile);

            // Simulate upload progress
            setProgress(0);
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setStatus('uploaded');
                        return 100;
                    }
                    return prev + 10;
                });
            }, 100);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
        setStatus('pending');
        setProgress(0);
        onFileChange(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    const statusIcons = {
        pending: <Upload className="h-5 w-5 text-gray-500" />,
        uploading: <Upload className="h-5 w-5 text-blue-500 animate-pulse" />,
        uploaded: <CheckCircle className="h-5 w-5 text-green-500" />,
        error: <XCircle className="h-5 w-5 text-red-500" />,
    };

    return (
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-between">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileSelect}
                accept=".pdf,.jpg,.jpeg,.png"
            />
            <div className="flex items-center space-x-3 flex-grow overflow-hidden">
                <div className="flex-shrink-0">{statusIcons[status]}</div>
                <div className="flex-grow overflow-hidden">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{documentName}</p>
                    {file && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{file.name}</p>}
                </div>
            </div>
            <div className="flex-shrink-0 ml-4">
                {status === 'pending' && (
                    <Button variant="outline" size="sm" onClick={triggerFileSelect}>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload
                    </Button>
                )}
                {status === 'uploading' && (
                    <div className="w-24 text-center">
                        <p className="text-sm text-blue-600">{progress}%</p>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 dark:bg-gray-700">
                            <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                )}
                {status === 'uploaded' && (
                    <button onClick={handleRemoveFile} className="p-2 text-gray-400 hover:text-red-500">
                        <Trash2 className="h-5 w-5" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default DocumentUploadItem;
