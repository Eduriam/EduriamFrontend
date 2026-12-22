import { ContentContainer, LargeButton, PageRoot } from "@eduriam/ui-core";
import * as Sentry from "@sentry/react";
import { useTranslation } from "i18n/client";

import { useEffect } from "react";
import { useRouteError } from "react-router-dom";

import Typography from "@mui/material/Typography";

export default function RouteError() {
  const error = useRouteError();
  const { t } = useTranslation("snack");
  const { t: common } = useTranslation("common");

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <PageRoot>
      <ContentContainer width="small" justifyContent="center" spacing={4}>
        <Typography variant="h5">{t("general-error-message")}</Typography>
        <LargeButton onClick={() => window.location.assign("/")}>
          {common("404.backToHome")}
        </LargeButton>
      </ContentContainer>
    </PageRoot>
  );
}
