import type { Meta, StoryFn } from "@storybook/react";

import CourseCard, { type ICourseCard } from "./CourseCard";
import { mockCourseCardProps } from "./CourseCard.mocks";

export default {
  title: "courses/CourseCard",
  component: CourseCard,
  argTypes: {},
} as Meta<typeof CourseCard>;

const Template: StoryFn<typeof CourseCard> = (args) => <CourseCard {...args} />;

export const Base = Template.bind({});
Base.args = {
  ...mockCourseCardProps.base,
} as ICourseCard;

export const Enrolled = Template.bind({});
Enrolled.args = {
  ...mockCourseCardProps.enrolled,
} as ICourseCard;

export const Premium = Template.bind({});
Premium.args = {
  ...mockCourseCardProps.premium,
} as ICourseCard;
