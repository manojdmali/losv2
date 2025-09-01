import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoanProduct {
  id: string;
  name: string;
  type: 'personal' | 'home' | 'auto' | 'business';
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  tenure: number[];
  eligibilityCriteria: string[];
  features: string[];
  active: boolean;
}

interface LoanState {
  products: LoanProduct[];
  selectedProduct: LoanProduct | null;
  loading: boolean;
}

const initialState: LoanState = {
  products: [],
  selectedProduct: null,
  loading: false,
};

const loanSlice = createSlice({
  name: 'loan',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<LoanProduct[]>) => {
      state.products = action.payload;
    },
    addProduct: (state, action: PayloadAction<LoanProduct>) => {
      state.products.push(action.payload);
    },
    updateProduct: (state, action: PayloadAction<LoanProduct>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    selectProduct: (state, action: PayloadAction<LoanProduct>) => {
      state.selectedProduct = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setProducts, addProduct, updateProduct, selectProduct, setLoading } = loanSlice.actions;
export default loanSlice.reducer;
