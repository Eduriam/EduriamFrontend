import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import ProtectedRoute from "components/layouts/authentication/ProtectedRoute/ProtectedRoute";

import useAuth from "infrastructure/services/AuthProvider";

const Layout: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.accountInitialized === true) {
      navigate("/", { replace: true });
    }
  }, [user?.accountInitialized, navigate]);

  return (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  );
};

export default Layout;
