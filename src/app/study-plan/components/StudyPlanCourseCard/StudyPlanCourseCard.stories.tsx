import type { Meta, StoryFn } from "@storybook/react";

import StudyPlanCourseCard, {
  type IStudyPlanCourseCard,
} from "./StudyPlanCourseCard";

export default {
  title: "study-plan/StudyPlanCourseCard",
  component: StudyPlanCourseCard,
  argTypes: {
    onPlayClick: { action: "play clicked" },
    onCourseClick: { action: "course area clicked" },
  },
} as Meta<typeof StudyPlanCourseCard>;

const Template: StoryFn<typeof StudyPlanCourseCard> = (args) => (
  <StudyPlanCourseCard {...args} />
);

export const Base = Template.bind({});

Base.args = {
  title: "JavaScript",
  logoVariant: "javascript",
} as IStudyPlanCourseCard;
