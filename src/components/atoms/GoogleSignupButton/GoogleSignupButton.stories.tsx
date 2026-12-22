import { Meta, StoryFn } from "@storybook/react";

import GoogleSignupButton, { IGoogleSignupButton } from "./GoogleSignupButton";
import { mockGoogleSignupButtonProps } from "./GoogleSignupButton.mocks";

export default {
  title: "atoms/GoogleSignupButton",
  component: GoogleSignupButton,
  argTypes: {},
} as Meta<typeof GoogleSignupButton>;

const Template: StoryFn<typeof GoogleSignupButton> = (args) => (
  <GoogleSignupButton {...args} />
);

export const Base = Template.bind({});

Base.args = {
  ...mockGoogleSignupButtonProps.base,
} as IGoogleSignupButton;
