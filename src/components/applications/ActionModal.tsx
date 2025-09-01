import React, { useState } from 'react';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import Select from '../UI/Select';
import Textarea from '../UI/Textarea';
import { LoanApplication } from '../../store/slices/applicationSlice';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newStatus: LoanApplication['status'], comments: string) => void;
  application: LoanApplication | null;
}

const ActionModal: React.FC<ActionModalProps> = ({ isOpen, onClose, onConfirm, application }) => {
  const [newStatus, setNewStatus] = useState<LoanApplication['status']>(application?.status || 'under-review');
  const [comments, setComments] = useState('');

  if (!application) return null;

  const handleConfirm = () => {
    onConfirm(newStatus, comments);
  };
  
  const availableActions: { value: LoanApplication['status'], label: string }[] = [
    { value: 'approved', label: 'Approve' },
    { value: 'rejected', label: 'Reject' },
    { value: 'under-review', label: 'Send for Review' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Take Action on Application" size="md">
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Update the status for application <strong className="text-gray-900 dark:text-white">#{application.id.slice(0, 8)}</strong>.
        </p>
        
        <Select 
          label="Action" 
          value={newStatus} 
          onChange={(e) => setNewStatus(e.target.value as LoanApplication['status'])}
        >
          {availableActions.map(action => (
            <option key={action.value} value={action.value}>{action.label}</option>
          ))}
        </Select>

        <Textarea 
          label="Comments (Optional)" 
          placeholder="Add any relevant comments..."
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        />

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={handleConfirm}>Confirm Action</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ActionModal;
