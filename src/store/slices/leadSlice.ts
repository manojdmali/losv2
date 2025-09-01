import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  score: number;
  assignedTo: string;
  createdAt: string;
  lastContact: string;
}

interface LeadState {
  leads: Lead[];
  selectedLead: Lead | null;
  loading: boolean;
  filters: {
    status: string;
    source: string;
    assignedTo: string;
  };
}

const initialState: LeadState = {
  leads: [],
  selectedLead: null,
  loading: false,
  filters: {
    status: '',
    source: '',
    assignedTo: '',
  },
};

const leadSlice = createSlice({
  name: 'lead',
  initialState,
  reducers: {
    setLeads: (state, action: PayloadAction<Lead[]>) => {
      state.leads = action.payload;
    },
    addLead: (state, action: PayloadAction<Lead>) => {
      state.leads.push(action.payload);
    },
    updateLead: (state, action: PayloadAction<Lead>) => {
      const index = state.leads.findIndex(l => l.id === action.payload.id);
      if (index !== -1) {
        state.leads[index] = action.payload;
      }
    },
    selectLead: (state, action: PayloadAction<Lead>) => {
      state.selectedLead = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<typeof initialState.filters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setLeads, addLead, updateLead, selectLead, setFilters, setLoading } = leadSlice.actions;
export default leadSlice.reducer;
