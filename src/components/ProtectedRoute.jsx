import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// If nobody is logged in, send the visitor to /login instead of showing the page.
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
