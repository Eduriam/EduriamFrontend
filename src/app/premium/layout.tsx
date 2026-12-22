import { Outlet } from "react-router-dom";

import ProtectedRoute from "components/layouts/authentication/ProtectedRoute/ProtectedRoute";

const PremiumLayout: React.FC = () => {
  return (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  );
};

export default PremiumLayout;
