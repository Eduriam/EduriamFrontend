import { ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import LoadingScreen from "components/loading/LoadingScreen/LoadingScreen";

import useAuth from "infrastructure/services/AuthProvider";

export interface IUnauthenticatedOnlyRoute {
  children: ReactNode;
}

const UnauthenticatedOnlyRoute: React.FC<IUnauthenticatedOnlyRoute> = ({
  children,
}) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate(user.accountInitialized ? "/" : "/onboarding");
    }
  }, [loading, user, navigate]);

  return <>{loading || user ? <LoadingScreen /> : children}</>;
};

export default UnauthenticatedOnlyRoute;
