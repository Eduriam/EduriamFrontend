import type { Meta, StoryFn } from "@storybook/react";

import BackNavbar, { type IBackNavbarProps } from "./BackNavbar";

export default {
  title: "components/navigation/BackNavbar",
  component: BackNavbar,
} as Meta<typeof BackNavbar>;

const Template: StoryFn<typeof BackNavbar> = (args) => <BackNavbar {...args} />;

export const Default: StoryFn<typeof BackNavbar> = Template.bind({});
Default.args = {
  withTransition: true,
  route: "/settings",
  header: "Settings",
} as IBackNavbarProps;
