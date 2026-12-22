import { SnackbarProvider } from "notistack";

import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

import GoogleAdsense from "components/advertisement/GoogleAdsense/GoogleAdsense";
import GoogleAnalytics from "components/atoms/GoogleAnalytics/GoogleAnalytics";
import LoadingScreen from "components/loading/LoadingScreen/LoadingScreen";

import { configureAxios } from "infrastructure/api/configureAxios";
import { NoticeProvider } from "infrastructure/services/NoticeProvider";
import PwaServiceWorkerRegistration from "infrastructure/services/PwaServiceWorkerRegistration";
import ThemeModeProvider from "infrastructure/services/ThemeModeProvider";
import PushNotificationForegroundHandler from "infrastructure/services/notifications/PushNotificationForegroundHandler";

import { AuthProvider } from "../infrastructure/services/AuthProvider";
import { ErrorHandler } from "../infrastructure/services/ErrorHandler";
import "../styles/globals.css";

configureAxios();

export default function RootLayout() {
  return (
    <>
      <PwaServiceWorkerRegistration />
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <ErrorHandler>
          <AuthProvider>
            <ThemeModeProvider>
              <NoticeProvider>
                <GoogleAnalytics />
                <GoogleAdsense />
                <PushNotificationForegroundHandler />
                <Suspense fallback={<LoadingScreen />}>
                  <Outlet />
                </Suspense>
              </NoticeProvider>
            </ThemeModeProvider>
          </AuthProvider>
        </ErrorHandler>
      </SnackbarProvider>
      <ScrollRestoration />
    </>
  );
}
