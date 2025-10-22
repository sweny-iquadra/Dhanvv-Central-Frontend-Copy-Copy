import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { LabSelectionProvider } from './contexts/LabSelectionContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Laboratories from './pages/Laboratories';
import Orders from './pages/Orders';
import LabTests from './pages/LabTests';
import Reports from './pages/Reports';
import SampleCollection from './pages/SampleCollection';
import Payments from './pages/Payments';
import Staff from './pages/Staff';
import UserManagement from './pages/UserManagement';
import ViewPermissions from './pages/ViewPermissions';
import EditPermissions from './pages/EditPermissions';
import Communications from './pages/Communications';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <LabSelectionProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/laboratories-list"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Laboratories />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/lab-tests"
                element={
                  <ProtectedRoute layout={Layout}>
                    <LabTests />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Reports />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sample-collection"
                element={
                  <ProtectedRoute layout={Layout}>
                    <SampleCollection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payments"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Payments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/staff"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Staff />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/user-management"
                element={
                  <ProtectedRoute layout={Layout}>
                    <UserManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/user-management/view-permissions/:userId"
                element={
                  <ProtectedRoute layout={Layout}>
                    <ViewPermissions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/user-management/edit-permissions/:userId"
                element={
                  <ProtectedRoute layout={Layout}>
                    <EditPermissions />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/communications"
                element={
                  <ProtectedRoute layout={Layout}>
                    <Communications />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </LabSelectionProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
