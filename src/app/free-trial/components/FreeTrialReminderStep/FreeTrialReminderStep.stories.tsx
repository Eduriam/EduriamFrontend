import { Meta, StoryFn } from "@storybook/react";

import FreeTrialReminderStep from "./FreeTrialReminderStep";

export default {
  title: "free-trial/FreeTrialReminderStep",
  component: FreeTrialReminderStep,
} as Meta<typeof FreeTrialReminderStep>;

const Template: StoryFn<typeof FreeTrialReminderStep> = (args) => (
  <FreeTrialReminderStep {...args} />
);

export const Base = Template.bind({});

Base.args = {
  onStart: () => undefined,
};
