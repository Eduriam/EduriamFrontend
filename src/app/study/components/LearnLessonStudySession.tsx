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

export interface ILearnLessonStudySession {
  lessonId: Id;
}

const StudySessionContainer = lazy(
  () =>
    import("components/organisms/StudySessionContainer/StudySessionContainer"),
);

const LearnLessonStudySession: React.FC<ILearnLessonStudySession> = ({
  lessonId,
}) => {
  const navigate = useNavigate();
  const { t: tError } = useTranslation("error-codes");
  const { user } = useAuth();
  const { setError } = useErrorHandler();
  const [isAdvertisementOpen, setIsAdvertisementOpen] = useState(false);
  const [pendingNavigationTarget, setPendingNavigationTarget] = useState<
    "back" | "review" | null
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
          lessonId,
          mode: StudyBlockMode.Learn,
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
  }, [lessonId, navigate, setError, tError]);

  const exitSession = useCallback(
    (target: "back" | "review") => {
      if (target === "review") {
        navigate("/review", { replace: true });
        return;
      }

      navigate(-1);
    },
    [navigate],
  );

  const runWithAdvertisement = useCallback(
    (target: "back" | "review") => {
      if (user?.role === UserRole.PremiumUser) {
        exitSession(target);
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

    const target = pendingNavigationTarget;
    setIsAdvertisementOpen(false);
    setPendingNavigationTarget(null);
    exitSession(target);
  }, [exitSession, pendingNavigationTarget]);

  if (isLoading || !studySession) {
    return null;
  }

  return (
    <>
      <StudySessionContainer
        studySession={studySession}
        onQuit={() => runWithAdvertisement("back")}
        onExit={() => runWithAdvertisement("review")}
      />

      <AdvertisementDialog
        open={isAdvertisementOpen}
        onContinue={handleAdvertisementContinue}
      />
    </>
  );
};

export default LearnLessonStudySession;
