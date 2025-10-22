import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, requiredPermission = null, layout: Layout }) => {
  const { user, hasAccess } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredPermission && !hasAccess(requiredPermission)) {
    return <Navigate to="/" replace />;
  }
  
  return Layout ? <Layout>{children}</Layout> : children;
};

export default ProtectedRoute;
