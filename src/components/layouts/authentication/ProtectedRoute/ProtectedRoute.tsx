import { ReactNode, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import LoadingScreen from "components/loading/LoadingScreen/LoadingScreen";

import useAuth from "infrastructure/services/AuthProvider";

export interface IProtectedRoute {
  children: ReactNode;
}

const ProtectedRoute: React.FC<IProtectedRoute> = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (
      !loading &&
      user &&
      user?.accountInitialized !== true &&
      pathname !== "/onboarding"
    ) {
      navigate("/onboarding");
    }
  }, [loading, user, pathname, navigate]);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/welcome");
    }
  }, [loading, user, navigate]);

  return (
    <>
      {loading ||
      (!loading && !user) ||
      (!loading &&
        user &&
        user?.accountInitialized !== true &&
        pathname !== "/onboarding") ? (
        <LoadingScreen />
      ) : (
        children
      )}
    </>
  );
};

export default ProtectedRoute;
