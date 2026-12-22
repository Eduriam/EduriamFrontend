import {
  ContentContainer,
  Header,
  Illustration,
  LargeButton,
  PageRoot,
} from "@eduriam/ui-core";
import { useTranslation } from "i18n/client";
import useTransitionNavigationHandler from "util/hooks/useTransitionNavigationHandler";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import useAuth from "infrastructure/services/AuthProvider";

export interface IWelcomePage {}

const WelcomePage: React.FC<IWelcomePage> = () => {
  const { user, loading } = useAuth();
  const { t } = useTranslation("common");
  const navigate = useNavigate();
  const navigateWithTransition = useTransitionNavigationHandler();

  useEffect(() => {
    if (!loading && user) {
      navigate("/", { replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <PageRoot data-test="welcome-page">
      <ContentContainer width="small" justifyContent="space-between">
        <Box
          data-test="welcome-branding-section"
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flexGrow: 1,
            gap: { xs: 3, sm: 4.5 },
          }}
        >
          <Illustration name="eduriam-logo" width={128} height={128} />

          <Header
            variant="page"
            text={t("navigation.eduriamTitle")}
            align="center"
          />

          <Box
            data-test="welcome-value-proposition-section"
            sx={{ width: "100%" }}
          >
            <Typography
              variant="subtitle1"
              color="text.secondary"
              align="center"
              sx={{ lineHeight: 1.35 }}
            >
              {t("welcome.valuePropositionLine1")}
              <br />
              {t("welcome.valuePropositionLine2")}
            </Typography>
          </Box>
        </Box>

        <Box
          data-test="welcome-actions-section"
          sx={{ width: "100%", pb: { xs: 2, sm: 0 } }}
        >
          <Stack spacing={2}>
            <LargeButton
              data-test="signup-button"
              variant="contained"
              fullWidth
              onClick={navigateWithTransition("/signup")}
            >
              {t("userActions.continue")}
            </LargeButton>
            <LargeButton
              data-test="signin-button"
              variant="outlined"
              color="primary"
              fullWidth
              onClick={navigateWithTransition("/signin")}
            >
              {t("signin")}
            </LargeButton>
          </Stack>
        </Box>
      </ContentContainer>
    </PageRoot>
  );
};

export default WelcomePage;
