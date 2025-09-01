import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { faker } from '@faker-js/faker';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

import Modal from '../UI/Modal';
import Input from '../UI/Input';
import Select from '../UI/Select';
import Button from '../UI/Button';
import { LoanApplication, addApplication, updateApplication } from '../../store/slices/applicationSlice';
import { AppDispatch } from '../../store';
import { mockCustomers, mockProducts, mockLoanOfficers } from '../../data/mockData';

interface ApplicationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: LoanApplication | null;
}

type FormData = {
    customerId: string;
    productId: string;
    amount: number;
    tenure: number;
    status: LoanApplication['status'];
    assignedTo: string;
};

const schema = yup.object().shape({
  customerId: yup.string().required('Customer is required'),
  productId: yup.string().required('Product is required'),
  amount: yup.number().typeError('Amount must be a number').positive('Amount must be positive').required('Amount is required'),
  tenure: yup.number().typeError('Tenure must be a number').positive('Tenure must be an integer').integer().required('Tenure is required'),
  status: yup.string().oneOf(['draft', 'submitted', 'under-review', 'approved', 'rejected', 'disbursed']).required('Status is required'),
  assignedTo: yup.string().required('Assigned officer is required'),
});

const ApplicationFormModal: React.FC<ApplicationFormModalProps> = ({ isOpen, onClose, application }) => {
  const dispatch = useDispatch<AppDispatch>();
  const isEditMode = !!application;

  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      customerId: '',
      productId: mockProducts[0].id,
      amount: 50000,
      tenure: 12,
      status: 'draft',
      assignedTo: 'Unassigned',
    },
  });

  useEffect(() => {
    if (application) {
      reset({
        customerId: application.customerId,
        productId: application.productId,
        amount: application.amount,
        tenure: application.tenure,
        status: application.status,
        assignedTo: application.assignedTo,
      });
    } else {
      reset({
        customerId: '',
        productId: mockProducts[0].id,
        amount: 50000,
        tenure: 12,
        status: 'draft',
        assignedTo: 'Unassigned',
      });
    }
  }, [application, reset, isOpen]);

  const onSubmit = (data: FormData) => {
    try {
      const customer = mockCustomers.find(c => c.id === data.customerId);
      const product = mockProducts.find(p => p.id === data.productId);

      if (!customer || !product) {
        toast.error('Invalid customer or product selected.');
        return;
      }

      const applicationData = {
        ...data,
        customerName: customer.name,
        productName: product.name,
      };

      if (isEditMode && application) {
        const updatedApplication: LoanApplication = { ...application, ...applicationData };
        dispatch(updateApplication(updatedApplication));
        toast.success('Application updated successfully!');
      } else {
        const newApplication: LoanApplication = {
          id: faker.string.uuid(),
          submittedAt: new Date().toISOString(),
          ...applicationData,
        };
        dispatch(addApplication(newApplication));
        toast.success('Application created successfully!');
      }
      onClose();
    } catch (error) {
      toast.error('An error occurred.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditMode ? 'Edit Application' : 'New Application'}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="customerId"
          control={control}
          render={({ field }) => (
            <Select label="Customer" {...field} error={errors.customerId?.message}>
              <option value="" disabled>Select a customer</option>
              {mockCustomers.map(customer => (
                <option key={customer.id} value={customer.id}>{customer.name}</option>
              ))}
            </Select>
          )}
        />
        <Controller
          name="productId"
          control={control}
          render={({ field }) => (
            <Select label="Loan Product" {...field} error={errors.productId?.message}>
              {mockProducts.map(product => (
                <option key={product.id} value={product.id}>{product.name}</option>
              ))}
            </Select>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <Input label="Loan Amount (₹)" type="number" {...field} error={errors.amount?.message} />
            )}
          />
          <Controller
            name="tenure"
            control={control}
            render={({ field }) => (
              <Input label="Tenure (Months)" type="number" {...field} error={errors.tenure?.message} />
            )}
          />
        </div>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select label="Status" {...field} error={errors.status?.message}>
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
              <option value="under-review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="disbursed">Disbursed</option>
            </Select>
          )}
        />
        <Controller
          name="assignedTo"
          control={control}
          render={({ field }) => (
            <Select label="Assigned To" {...field} error={errors.assignedTo?.message}>
              {mockLoanOfficers.map(officer => (
                <option key={officer} value={officer}>{officer}</option>
              ))}
            </Select>
          )}
        />
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={isSubmitting}>{isEditMode ? 'Save Changes' : 'Create Application'}</Button>
        </div>
      </form>
    </Modal>
  );
};

export default ApplicationFormModal;
