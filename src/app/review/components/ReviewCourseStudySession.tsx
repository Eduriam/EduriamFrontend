import type { Id } from "domain/models/types/core";
import { useTranslation } from "i18n/client";

import { lazy, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdvertisementDialog from "components/advertisement/AdvertisementDialog/AdvertisementDialog";

import {
  ApplicationProblemDetailsCode,
  StudyBlockMode,
  type StudySessionModel,
  UserRole,
} from "infrastructure/api/generated/models";
import useAuth from "infrastructure/services/AuthProvider";
import useErrorHandler from "infrastructure/services/ErrorHandler";
import { StudySessionService } from "infrastructure/services/users/StudySessionService";

export interface IReviewCourseStudySession {
  courseId: Id;
}

const StudySessionContainer = lazy(
  () =>
    import("components/organisms/StudySessionContainer/StudySessionContainer"),
);

const ReviewCourseStudySession: React.FC<IReviewCourseStudySession> = ({
  courseId,
}) => {
  const navigate = useNavigate();
  const { t: tError } = useTranslation("error-codes");
  const { user } = useAuth();
  const { setError } = useErrorHandler();
  const [isAdvertisementOpen, setIsAdvertisementOpen] = useState(false);
  const [pendingNavigationTarget, setPendingNavigationTarget] = useState<
    "back" | null
  >(null);
  const [studySession, setStudySession] = useState<StudySessionModel | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    setStudySession(null);
    setIsLoading(true);

    const fetchStudySession = async () => {
      try {
        const session = await StudySessionService.createStudySession({
          courseId,
          mode: StudyBlockMode.Review,
        });

        if (isCancelled) {
          return;
        }

        setStudySession(session);
      } catch (err) {
        if (isCancelled) {
          return;
        }

        if (err === ApplicationProblemDetailsCode.INSUFFICIENT_ENERGY) {
          setError(tError("insufficientEnergy"));
        } else {
          setError();
        }
        navigate("/", { replace: true, preventScrollReset: true });
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchStudySession();

    return () => {
      isCancelled = true;
    };
  }, [courseId, navigate, setError, tError]);

  const exitSession = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const runWithAdvertisement = useCallback(
    (target: "back") => {
      if (user?.role === UserRole.PremiumUser) {
        exitSession();
        return;
      }

      setPendingNavigationTarget(target);
      setIsAdvertisementOpen(true);
    },
    [exitSession, user?.role],
  );

  const handleAdvertisementContinue = useCallback(() => {
    if (!pendingNavigationTarget) {
      return;
    }

    setIsAdvertisementOpen(false);
    setPendingNavigationTarget(null);
    exitSession();
  }, [exitSession, pendingNavigationTarget]);

  if (isLoading || !studySession) {
    return null;
  }

  const handleQuitOrExit = () => runWithAdvertisement("back");

  return (
    <>
      <StudySessionContainer
        studySession={studySession}
        onQuit={handleQuitOrExit}
        onExit={handleQuitOrExit}
      />

      <AdvertisementDialog
        open={isAdvertisementOpen}
        onContinue={handleAdvertisementContinue}
      />
    </>
  );
};

export default ReviewCourseStudySession;
