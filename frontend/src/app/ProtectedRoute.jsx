import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ children, requiredAccountType }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="auth-loading">Checking authentication...</div>;
  if (!user) {
    const loginPath = requiredAccountType === "VENDOR" ? "/login/vendor" : "/login/staff";
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }
  if (requiredAccountType && user.account_type !== requiredAccountType) {
    return <Navigate to={user.account_type === "STAFF" ? "/app/dashboard" : "/vendor/dashboard"} replace />;
  }
  return children;
}

export default ProtectedRoute;
