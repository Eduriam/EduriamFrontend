import { BasicNavbar } from "@eduriam/ui-core";
import useTransitionNavigationHandler from "util/hooks/useTransitionNavigationHandler";

import { useNavigate } from "react-router-dom";

type BasicNavbarProps = React.ComponentProps<typeof BasicNavbar>;

export interface IBackNavbarProps extends Omit<BasicNavbarProps, "leftButton"> {
  withTransition: boolean;
  route?: string;
  useRouterBack?: boolean;
  leftButtonDataTest?: string;
}

const BackNavbar: React.FC<IBackNavbarProps> = ({
  withTransition,
  route,
  useRouterBack = false,
  leftButtonDataTest,
  ...basicNavbarProps
}) => {
  const navigate = useNavigate();
  const navigateWithTransition = useTransitionNavigationHandler();

  const handleBackClick = () => {
    if (!route || useRouterBack) {
      navigate(-1);
      return;
    }

    if (withTransition) {
      navigateWithTransition(route, { direction: "back" })();
      return;
    }

    navigate(route);
  };

  return (
    <BasicNavbar
      {...basicNavbarProps}
      leftButton={{
        icon: "arrowLeft",
        onClick: handleBackClick,
        dataTest: leftButtonDataTest,
      }}
    />
  );
};

export default BackNavbar;
