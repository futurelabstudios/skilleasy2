import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated } = useAuthStore();

  // With automatic authentication, we just render the children directly
  // or could add a loading state if initial auth check takes time.
  return <>{children}</>;
};

export default ProtectedRoute;

