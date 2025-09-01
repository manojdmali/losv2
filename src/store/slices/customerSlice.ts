import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  aadharNumber: string;
  panNumber: string;
  creditScore: number;
  kycStatus: 'pending' | 'in-progress' | 'verified' | 'rejected';
  documents: Document[];
}

interface Document {
  id: string;
  type: string;
  name: string;
  status: 'uploaded' | 'verified' | 'rejected';
  uploadDate: string;
}

interface CustomerState {
  customers: Customer[];
  selectedCustomer: Customer | null;
  loading: boolean;
}

const initialState: CustomerState = {
  customers: [],
  selectedCustomer: null,
  loading: false,
};

const customerSlice = createSlice({
  name: 'customer',
  initialState,
  reducers: {
    setCustomers: (state, action: PayloadAction<Customer[]>) => {
      state.customers = action.payload;
    },
    addCustomer: (state, action: PayloadAction<Customer>) => {
      state.customers.push(action.payload);
    },
    updateCustomer: (state, action: PayloadAction<Customer>) => {
      const index = state.customers.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.customers[index] = action.payload;
      }
    },
    selectCustomer: (state, action: PayloadAction<Customer>) => {
      state.selectedCustomer = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setCustomers, addCustomer, updateCustomer, selectCustomer, setLoading } = customerSlice.actions;
export default customerSlice.reducer;
