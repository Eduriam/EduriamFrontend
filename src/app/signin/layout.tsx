import { Outlet } from "react-router-dom";

import UnauthenticatedOnlyRoute from "components/layouts/authentication/UnauthenticatedOnlyRoute/UnauthenticatedOnlyRoute";

const Layout: React.FC = () => {
  return (
    <UnauthenticatedOnlyRoute>
      <Outlet />
    </UnauthenticatedOnlyRoute>
  );
};

export default Layout;
