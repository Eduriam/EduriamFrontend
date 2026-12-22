import type { Meta, StoryFn } from "@storybook/react";

import StudyCard, { type IStudyCardProps } from "./StudyCard";

export default {
  title: "home/StudyCard",
  component: StudyCard,
  argTypes: {
    onStartClick: { action: "start clicked" },
  },
} as Meta<typeof StudyCard>;

const Template: StoryFn<typeof StudyCard> = (args) => <StudyCard {...args} />;

export const Base = Template.bind({});

Base.args = {
  subtitle: "Next lesson",
  title: "Basic variables",
  buttonLabel: "Start lesson",
} as IStudyCardProps;
