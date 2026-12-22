import RouteError from "app/global-error";
import AppLayout from "app/layout";

import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";

import LoadingScreen from "components/loading/LoadingScreen/LoadingScreen";

const lazyRoute =
  (load: () => Promise<{ default: ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: LoadingScreen,
    children: [
      {
        lazy: lazyRoute(() => import("app/(home)/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/(home)/page")) },
        ],
      },
      {
        path: "certificates",
        children: [
          {
            path: ":certificateId",
            lazy: lazyRoute(
              () => import("app/certificates/[certificateId]/page"),
            ),
          },
        ],
      },
      {
        path: "change-email",
        lazy: lazyRoute(() => import("app/change-email/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/change-email/page")),
          },
        ],
      },
      {
        path: "change-email-request",
        lazy: lazyRoute(() => import("app/change-email-request/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/change-email-request/page")),
          },
        ],
      },
      {
        path: "change-password",
        lazy: lazyRoute(() => import("app/change-password/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/change-password/page")),
          },
        ],
      },
      {
        path: "courses",
        lazy: lazyRoute(() => import("app/courses/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/courses/page")) },
          {
            path: ":courseId",
            lazy: lazyRoute(() => import("app/courses/[courseId]/layout")),
            children: [
              {
                index: true,
                lazy: lazyRoute(() => import("app/courses/[courseId]/page")),
              },
              {
                path: "chapters",
                children: [
                  {
                    path: ":chapterId",
                    lazy: lazyRoute(
                      () =>
                        import(
                          "app/courses/[courseId]/chapters/[chapterId]/page"
                        ),
                    ),
                  },
                ],
              },
            ],
          },
          {
            path: "recommended",
            children: [
              {
                index: true,
                lazy: lazyRoute(() => import("app/courses/recommended/page")),
              },
              {
                path: "quiz",
                lazy: lazyRoute(
                  () => import("app/courses/recommended/quiz/page"),
                ),
              },
            ],
          },
        ],
      },
      {
        path: "edit-avatar",
        lazy: lazyRoute(() => import("app/edit-avatar/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/edit-avatar/page")),
          },
        ],
      },
      {
        path: "feed",
        lazy: lazyRoute(() => import("app/feed/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/feed/page")) },
        ],
      },
      {
        path: "forgot-password",
        lazy: lazyRoute(() => import("app/forgot-password/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/forgot-password/page")),
          },
        ],
      },
      {
        path: "free-trial",
        lazy: lazyRoute(() => import("app/free-trial/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/free-trial/page")) },
        ],
      },
      {
        path: "leaderboard",
        lazy: lazyRoute(() => import("app/leaderboard/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/leaderboard/page")),
          },
        ],
      },
      {
        path: "learning-paths",
        children: [
          {
            path: ":learningPathId",
            lazy: lazyRoute(
              () => import("app/learning-paths/[learningPathId]/layout"),
            ),
            children: [
              {
                index: true,
                lazy: lazyRoute(
                  () => import("app/learning-paths/[learningPathId]/page"),
                ),
              },
            ],
          },
        ],
      },
      {
        path: "login-callback",
        lazy: lazyRoute(() => import("app/login-callback/page")),
      },
      {
        path: "logout",
        lazy: lazyRoute(() => import("app/logout/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/logout/page")) },
        ],
      },
      {
        path: "manage-subscription",
        lazy: lazyRoute(() => import("app/manage-subscription/layout")),
        children: [
          {
            index: true,
            lazy: lazyRoute(() => import("app/manage-subscription/page")),
          },
        ],
      },
      {
        path: "onboarding",
        lazy: lazyRoute(() => import("app/onboarding/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/onboarding/page")) },
        ],
      },
      {
        path: "payment",
        lazy: lazyRoute(() => import("app/payment/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/payment/page")) },
        ],
      },
      {
        path: "premium",
        lazy: lazyRoute(() => import("app/premium/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/premium/page")) },
        ],
      },
      {
        path: "registration-confirmation",
        lazy: lazyRoute(() => import("app/registration-confirmation/page")),
      },
      {
        path: "review",
        lazy: lazyRoute(() => import("app/review/page")),
      },
      {
        path: "search",
        lazy: lazyRoute(() => import("app/search/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/search/page")) },
        ],
      },
      {
        path: "settings",
        lazy: lazyRoute(() => import("app/settings/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/settings/page")) },
          {
            path: "courses",
            lazy: lazyRoute(() => import("app/settings/courses/page")),
          },
          {
            path: "help",
            children: [
              {
                index: true,
                lazy: lazyRoute(() => import("app/settings/help/page")),
              },
              {
                path: ":articleId",
                lazy: lazyRoute(
                  () => import("app/settings/help/[articleId]/page"),
                ),
              },
            ],
          },
          {
            path: "legal",
            children: [
              {
                index: true,
                lazy: lazyRoute(() => import("app/settings/legal/page")),
              },
              {
                path: ":articleId",
                lazy: lazyRoute(
                  () => import("app/settings/legal/[articleId]/page"),
                ),
              },
            ],
          },
          {
            path: "notifications",
            lazy: lazyRoute(() => import("app/settings/notifications/page")),
          },
          {
            path: "preferences",
            lazy: lazyRoute(() => import("app/settings/preferences/page")),
          },
          {
            path: "profile",
            lazy: lazyRoute(() => import("app/settings/profile/page")),
          },
        ],
      },
      {
        path: "shop",
        lazy: lazyRoute(() => import("app/shop/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/shop/page")) },
          {
            path: ":category",
            lazy: lazyRoute(() => import("app/shop/[category]/page")),
          },
        ],
      },
      {
        path: "signin",
        lazy: lazyRoute(() => import("app/signin/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/signin/page")) },
        ],
      },
      {
        path: "signup",
        lazy: lazyRoute(() => import("app/signup/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/signup/page")) },
        ],
      },
      {
        path: "study",
        lazy: lazyRoute(() => import("app/study/page")),
      },
      {
        path: "study-plan",
        lazy: lazyRoute(() => import("app/study-plan/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/study-plan/page")) },
        ],
      },
      {
        path: "subscribed",
        lazy: lazyRoute(() => import("app/subscribed/layout")),
        children: [
          { index: true, lazy: lazyRoute(() => import("app/subscribed/page")) },
        ],
      },
      {
        path: "users",
        children: [
          {
            path: ":userId",
            lazy: lazyRoute(() => import("app/users/[userId]/layout")),
            children: [
              {
                index: true,
                lazy: lazyRoute(() => import("app/users/[userId]/page")),
              },
              {
                path: "achievements",
                lazy: lazyRoute(
                  () => import("app/users/[userId]/achievements/layout"),
                ),
                children: [
                  {
                    index: true,
                    lazy: lazyRoute(
                      () => import("app/users/[userId]/achievements/page"),
                    ),
                  },
                ],
              },
              {
                path: "courses",
                lazy: lazyRoute(
                  () => import("app/users/[userId]/courses/layout"),
                ),
                children: [
                  {
                    index: true,
                    lazy: lazyRoute(
                      () => import("app/users/[userId]/courses/page"),
                    ),
                  },
                ],
              },
              {
                path: "followers",
                lazy: lazyRoute(
                  () => import("app/users/[userId]/followers/layout"),
                ),
                children: [
                  {
                    index: true,
                    lazy: lazyRoute(
                      () => import("app/users/[userId]/followers/page"),
                    ),
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: "welcome",
        lazy: lazyRoute(() => import("app/welcome/page")),
      },
      { path: "*", lazy: lazyRoute(() => import("app/not-found")) },
    ],
  },
]);
