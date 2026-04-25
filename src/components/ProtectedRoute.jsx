// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// For demo purposes, also allow demo login via sessionStorage
export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const demoLogin = sessionStorage.getItem('eminence_demo_admin');

  if (!currentUser && !demoLogin) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}
