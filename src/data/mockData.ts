import { faker } from '@faker-js/faker';
import { LoanApplication } from '../store/slices/applicationSlice';

export const mockCustomers = Array.from({ length: 20 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
}));

export const mockProducts = [
  { id: 'prod_1', name: 'Quick Personal Loan' },
  { id: 'prod_2', name: 'Home Purchase Loan' },
  { id: 'prod_3', name: 'Car Loan Premium' },
  { id: 'prod_4', name: 'Business Growth Loan' },
  { id: 'prod_5', name: 'Education Loan' },
];

export const mockLoanOfficers = [
    'Rajesh Kumar',
    'Priya Sharma',
    'Amit Singh',
    'Unassigned'
];

export const mockApplications: LoanApplication[] = Array.from({ length: 50 }, () => {
  const customer = faker.helpers.arrayElement(mockCustomers);
  const product = faker.helpers.arrayElement(mockProducts);

  return {
    id: faker.string.uuid(),
    customerId: customer.id,
    customerName: customer.name,
    productId: product.id,
    productName: product.name,
    amount: faker.number.int({ min: 50000, max: 5000000 }),
    tenure: faker.helpers.arrayElement([12, 24, 36, 48, 60]),
    status: faker.helpers.arrayElement(['draft', 'submitted', 'under-review', 'approved', 'rejected', 'disbursed']),
    submittedAt: faker.date.recent({ days: 180 }).toISOString(),
    assignedTo: faker.helpers.arrayElement(mockLoanOfficers),
  };
});
