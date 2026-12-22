import { Outlet } from "react-router-dom";

import ProtectedRoute from "components/layouts/authentication/ProtectedRoute/ProtectedRoute";

const StudyPlanLayout: React.FC = () => {
  return (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  );
};

export default StudyPlanLayout;
