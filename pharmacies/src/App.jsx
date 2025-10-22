import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PharmacySelectionProvider } from './contexts/PharmacySelectionContext';
import { ToastProvider } from './contexts/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Employees from './pages/Employees';
import Inventory from './pages/Inventory';
import Prescriptions from './pages/Prescriptions';
import Deliveries from './pages/Deliveries';
import Payments from './pages/Payments';
import Communications from './pages/Communications';
import UserManagement from './pages/UserManagement';
import ViewPermissions from './pages/ViewPermissions';
import EditPermissions from './pages/EditPermissions';
import PharmaciesList from './pages/PharmaciesList';
import OrdersList from './pages/OrdersList';
import PaymentsList from './pages/PaymentsList';
import ActivityLogs from './pages/ActivityLogs';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <PharmacySelectionProvider>
        <ToastProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute layout={Layout}><Overview /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute layout={Layout}><Profile /></ProtectedRoute>} />
              <Route path="/employees" element={<ProtectedRoute layout={Layout}><Employees /></ProtectedRoute>} />
              <Route path="/inventory" element={<ProtectedRoute layout={Layout}><Inventory /></ProtectedRoute>} />
              <Route path="/prescriptions" element={<ProtectedRoute layout={Layout}><Prescriptions /></ProtectedRoute>} />
              <Route path="/deliveries" element={<ProtectedRoute layout={Layout}><Deliveries /></ProtectedRoute>} />
              <Route path="/payments" element={<ProtectedRoute layout={Layout}><Payments /></ProtectedRoute>} />
              <Route path="/communications" element={<ProtectedRoute layout={Layout}><Communications /></ProtectedRoute>} />
              <Route path="/user-management" element={<ProtectedRoute layout={Layout}><UserManagement /></ProtectedRoute>} />
              <Route path="/user-management/view-permissions/:userId" element={<ProtectedRoute layout={Layout}><ViewPermissions /></ProtectedRoute>} />
              <Route path="/user-management/edit-permissions/:userId" element={<ProtectedRoute layout={Layout}><EditPermissions /></ProtectedRoute>} />
              <Route path="/pharmacies-list" element={<ProtectedRoute layout={Layout}><PharmaciesList /></ProtectedRoute>} />
              <Route path="/orders-list" element={<ProtectedRoute layout={Layout}><OrdersList /></ProtectedRoute>} />
              <Route path="/payments-list" element={<ProtectedRoute layout={Layout}><PaymentsList /></ProtectedRoute>} />
              <Route path="/activity-logs" element={<ProtectedRoute layout={Layout}><ActivityLogs /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </ToastProvider>
      </PharmacySelectionProvider>
    </AuthProvider>
  );
}

export default App;
