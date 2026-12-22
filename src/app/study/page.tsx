import { PageRoot } from "@eduriam/ui-core";
import { PREMIUM_MESSAGES, getPremiumRoute } from "app/premium/premiumMessages";
import { Id } from "domain/models/types/core";
import { parseId } from "util/functions/api";

import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { UserRole } from "infrastructure/api/generated/models";
import useAuth from "infrastructure/services/AuthProvider";
import { StudyProductService } from "infrastructure/services/courses/StudyProductService";

import LearnLessonStudySession from "./components/LearnLessonStudySession";

export interface IStudyPage {}
const StudyPage: React.FC<IStudyPage> = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const lessonIdRaw = searchParams.get("lessonId");
  const courseIdRaw = searchParams.get("courseId");
  const lessonIdParam = parseId(lessonIdRaw);
  const courseIdParam = parseId(courseIdRaw);
  const { user } = useAuth();
  const shouldRedirectToHomeOnInitialLoad = useRef(
    !lessonIdParam && !courseIdParam,
  );
  const [lessonId, setLessonId] = useState<Id | undefined>(() => lessonIdParam);
  const [isResolvingCourseLesson, setIsResolvingCourseLesson] = useState(() =>
    Boolean(courseIdParam && !lessonIdParam),
  );

  useEffect(() => {
    if (shouldRedirectToHomeOnInitialLoad.current) {
      navigate("/", { replace: true, preventScrollReset: true });
    }
  }, [navigate]);

  const hasNoEnergy = (user?.energy ?? 0) <= 0;
  const isPremiumUser = user?.role === UserRole.PremiumUser;
  const hasStudySessionRequest =
    lessonIdParam !== undefined || courseIdParam !== undefined;
  const shouldRedirectToPremiumBecauseNoEnergy = Boolean(
    user && hasStudySessionRequest && !isPremiumUser && hasNoEnergy,
  );

  useEffect(() => {
    if (shouldRedirectToPremiumBecauseNoEnergy) {
      navigate(getPremiumRoute(PREMIUM_MESSAGES.noEnergyLeft), {
        replace: true,
        preventScrollReset: true,
      });
    }
  }, [navigate, shouldRedirectToPremiumBecauseNoEnergy]);

  useEffect(() => {
    let isCancelled = false;

    if (shouldRedirectToPremiumBecauseNoEnergy) {
      return;
    }

    if (lessonIdRaw && lessonIdParam === undefined) {
      navigate("/", { replace: true, preventScrollReset: true });
      return;
    }

    if (courseIdRaw && courseIdParam === undefined) {
      navigate("/", { replace: true, preventScrollReset: true });
      return;
    }

    if (lessonIdParam !== undefined) {
      setLessonId(lessonIdParam);
      setIsResolvingCourseLesson(false);
      navigate("/study", { replace: true, preventScrollReset: true });
      return;
    }

    if (courseIdParam === undefined) {
      setIsResolvingCourseLesson(false);
      return;
    }

    setIsResolvingCourseLesson(true);

    const resolveUpcomingLessonId = async () => {
      try {
        const product = await StudyProductService.getProduct(courseIdParam);
        const resolvedLessonId = parseId(product.upcomingLessonId);
        if (!isCancelled) {
          setLessonId(resolvedLessonId);
          setIsResolvingCourseLesson(false);
          if (resolvedLessonId === undefined) {
            navigate("/", { replace: true, preventScrollReset: true });
            return;
          }
          navigate("/study", { replace: true, preventScrollReset: true });
        }
      } catch {
        if (!isCancelled) {
          setLessonId(undefined);
          setIsResolvingCourseLesson(false);
        }
      }
    };

    resolveUpcomingLessonId();

    return () => {
      isCancelled = true;
    };
  }, [
    courseIdParam,
    courseIdRaw,
    lessonIdParam,
    lessonIdRaw,
    navigate,
    shouldRedirectToPremiumBecauseNoEnergy,
  ]);

  if (isResolvingCourseLesson || shouldRedirectToPremiumBecauseNoEnergy) {
    return null;
  }

  return (
    <PageRoot data-test="study-page">
      {lessonId && <LearnLessonStudySession lessonId={lessonId} />}
    </PageRoot>
  );
};

export default StudyPage;
