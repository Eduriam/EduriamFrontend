import { Meta, StoryFn } from "@storybook/react";

import DayStreakCard, { type IDayStreakCard } from "./DayStreakCard";
import { mockDayStreakCardProps } from "./DayStreakCard.mocks";

export default {
  title: "pages/users/[userId]/DayStreakCard",
  component: DayStreakCard,
  argTypes: {},
} as Meta<typeof DayStreakCard>;

const Template: StoryFn<typeof DayStreakCard> = (args) => (
  <DayStreakCard {...args} />
);

export const Base = Template.bind({});

Base.args = {
  ...mockDayStreakCardProps,
} as IDayStreakCard;
