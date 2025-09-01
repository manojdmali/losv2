import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import customerSlice from './slices/customerSlice';
import leadSlice from './slices/leadSlice';
import loanSlice from './slices/loanSlice';
import applicationSlice from './slices/applicationSlice';
import notificationSlice from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    customer: customerSlice,
    lead: leadSlice,
    loan: loanSlice,
    application: applicationSlice,
    notification: notificationSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
