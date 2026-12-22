import { PREMIUM_MESSAGES, getPremiumRoute } from "app/premium/premiumMessages";
import theme from "styles/theme";

import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

import useMediaQuery from "@mui/material/useMediaQuery";

import { UserRole } from "infrastructure/api/generated/models";
import useAuth from "infrastructure/services/AuthProvider";

type TransitionDirection = "forward" | "back";

export type TransitionNavigationOptions = {
  direction?: TransitionDirection;
};

const useTransitionNavigationHandler = () => {
  const mobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const { user } = useAuth();

  const setTransitionDirection = useCallback(
    (direction: TransitionDirection) => {
      document.documentElement.dataset.transitionDirection = direction;
    },
    [],
  );

  const resolveNavigationPath = useCallback(
    (path: string): string => {
      const isStudyOrReviewPath =
        /^\/study($|[/?])/.test(path) || /^\/review($|[/?])/.test(path);
      const isPremiumUser = user?.role === UserRole.PremiumUser;
      const hasNoEnergy = (user?.energy ?? 0) <= 0;

      if (user && isStudyOrReviewPath && !isPremiumUser && hasNoEnergy) {
        return getPremiumRoute(PREMIUM_MESSAGES.noEnergyLeft);
      }

      return path;
    },
    [user],
  );

  return useCallback(
    (path: string, options?: TransitionNavigationOptions) => () => {
      if (mobile) {
        setTransitionDirection(options?.direction ?? "forward");
      }
      void navigate(resolveNavigationPath(path), { viewTransition: mobile });
    },
    [mobile, navigate, resolveNavigationPath, setTransitionDirection],
  );
};

export default useTransitionNavigationHandler;
