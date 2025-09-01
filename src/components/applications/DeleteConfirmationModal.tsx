import React from 'react';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import { LoanApplication } from '../../store/slices/applicationSlice';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  application: LoanApplication | null;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ isOpen, onClose, onConfirm, application }) => {
  if (!application) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion" size="sm">
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Are you sure you want to delete the application for <strong className="text-gray-900 dark:text-white">{application.customerName}</strong>?
        </p>
        <p className="text-sm text-red-600 dark:text-red-400">This action cannot be undone.</p>
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="button" variant="danger" onClick={onConfirm}>Delete</Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal;
