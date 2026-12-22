import { Meta, StoryFn } from "@storybook/react";

import FreeTrialPaymentStep from "./FreeTrialPaymentStep";

export default {
  title: "free-trial/FreeTrialPaymentStep",
  component: FreeTrialPaymentStep,
} as Meta<typeof FreeTrialPaymentStep>;

const Template: StoryFn<typeof FreeTrialPaymentStep> = (args) => (
  <FreeTrialPaymentStep {...args} />
);

export const Base = Template.bind({});

Base.args = {
  canConfirm: false,
  onConfirm: () => undefined,
};
