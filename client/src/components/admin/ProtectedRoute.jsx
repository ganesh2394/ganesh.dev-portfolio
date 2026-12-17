import { Navigate, Outlet } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAdminAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#070d19]">
        <p className="text-slate-400">Checking admin authentication...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/secure-admin-login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
