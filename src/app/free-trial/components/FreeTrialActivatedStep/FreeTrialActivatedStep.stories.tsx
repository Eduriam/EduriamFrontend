import { Meta, StoryFn } from "@storybook/react";

import FreeTrialActivatedStep from "./FreeTrialActivatedStep";

export default {
  title: "free-trial/FreeTrialActivatedStep",
  component: FreeTrialActivatedStep,
} as Meta<typeof FreeTrialActivatedStep>;

const Template: StoryFn<typeof FreeTrialActivatedStep> = (args) => (
  <FreeTrialActivatedStep {...args} />
);

export const Base = Template.bind({});

Base.args = {
  onContinue: () => undefined,
};
