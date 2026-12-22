import { useEffect, useRef } from "react";

import useAuth from "infrastructure/services/AuthProvider";

export interface ILogoutPage {}

const LogoutPage: React.FC<ILogoutPage> = () => {
  const { signout } = useAuth();
  const signedOut = useRef(false);
  useEffect(() => {
    if (!signedOut.current) {
      signedOut.current = true;
      signout();
    }
  }, [signout]);

  return <></>;
};

export default LogoutPage;
