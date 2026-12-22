import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useTranslation } from "i18n/client";
import theme from "styles/theme";

import { Outlet } from "react-router-dom";

import Alert from "@mui/material/Alert";

import ProtectedRoute from "components/layouts/authentication/ProtectedRoute/ProtectedRoute";

import { PLAN_PRICING_OPTIONS, STRIPE_PUBLIC_KEY } from "./config";

const stripePromise = STRIPE_PUBLIC_KEY ? loadStripe(STRIPE_PUBLIC_KEY) : null;

const Layout: React.FC = () => {
  const { t } = useTranslation("common");
  const options = {
    ...PLAN_PRICING_OPTIONS,
    appearance: {
      variables: {
        colorPrimary: theme.palette.primary.main,
        colorDanger: theme.palette.error.main,
        fontFamily: theme.typography.fontFamily,
      },
    },
  };

  return (
    <ProtectedRoute>
      {stripePromise ? (
        <Elements stripe={stripePromise} options={options}>
          <Outlet />
        </Elements>
      ) : (
        <Alert severity="error">
          {t("payment.generalPaymentErrorMessage")}
        </Alert>
      )}
    </ProtectedRoute>
  );
};

export default Layout;
