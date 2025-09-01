import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { mockApplications } from '../../data/mockData';

export interface LoanApplication {
  id: string;
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  amount: number;
  tenure: number;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected' | 'disbursed';
  submittedAt: string;
  assignedTo: string;
}

interface ApplicationState {
  applications: LoanApplication[];
  selectedApplication: LoanApplication | null;
  loading: boolean;
}

const initialState: ApplicationState = {
  applications: mockApplications,
  selectedApplication: null,
  loading: false,
};

const applicationSlice = createSlice({
  name: 'application',
  initialState,
  reducers: {
    setApplications: (state, action: PayloadAction<LoanApplication[]>) => {
      state.applications = action.payload;
    },
    addApplication: (state, action: PayloadAction<LoanApplication>) => {
      state.applications.unshift(action.payload);
    },
    updateApplication: (state, action: PayloadAction<LoanApplication>) => {
      const index = state.applications.findIndex(a => a.id === action.payload.id);
      if (index !== -1) {
        state.applications[index] = action.payload;
      }
    },
    deleteApplication: (state, action: PayloadAction<string>) => {
      state.applications = state.applications.filter(a => a.id !== action.payload);
    },
    selectApplication: (state, action: PayloadAction<LoanApplication | null>) => {
      state.selectedApplication = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { 
  setApplications, 
  addApplication, 
  updateApplication, 
  deleteApplication,
  selectApplication, 
  setLoading 
} = applicationSlice.actions;

export default applicationSlice.reducer;
