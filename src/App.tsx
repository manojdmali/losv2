import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import LeadManagement from './pages/LeadManagement';
import CustomerKYC from './pages/CustomerKYC';
import LoanProducts from './pages/LoanProducts';
import LoanApplications from './pages/LoanApplications';
import ApplicationDetails from './pages/ApplicationDetails';
import AddApplication from './pages/AddApplication';
import UserManagement from './pages/UserManagement';
import DocumentManagement from './pages/DocumentManagement';
import Notifications from './pages/Notifications';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import FormBuilder from './pages/FormBuilder';
import GeneratedForm from './pages/GeneratedForm';
import ClientForm from './pages/ClientForm';
import ClientPortal from './pages/ClientPortal';
import CategoryMaster from './pages/CategoryMaster';
import SubmissionsPage from './pages/SubmissionsPage';
import SubmissionDetail from './pages/SubmissionDetail';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/leads" element={<LeadManagement />} />
              <Route path="/customers" element={<CustomerKYC />} />
              <Route path="/products" element={<LoanProducts />} />
              <Route path="/applications" element={<LoanApplications />} />
              <Route path="/applications/new" element={<AddApplication />} />
              <Route path="/applications/:id" element={<ApplicationDetails />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/documents" element={<DocumentManagement />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/form-builder" element={<FormBuilder />} />
              <Route path="/generated-form" element={<GeneratedForm />} />
              <Route path="/client-form" element={<ClientForm />} />
              <Route path="/client-portal" element={<ClientPortal />} />
              <Route path="/category-master" element={<CategoryMaster />} />
              <Route path="/submissions" element={<SubmissionsPage />} />
              <Route path="/submission-detail/:id" element={<SubmissionDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <Toaster position="top-right" />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
