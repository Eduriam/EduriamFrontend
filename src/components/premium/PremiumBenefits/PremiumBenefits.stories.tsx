import { Meta, StoryFn } from "@storybook/react";

import PremiumBenefits from "./PremiumBenefits";

export default {
  title: "premium/PremiumBenefits",
  component: PremiumBenefits,
} as Meta<typeof PremiumBenefits>;

const Template: StoryFn<typeof PremiumBenefits> = (args) => (
  <PremiumBenefits {...args} />
);

export const Base = Template.bind({});
