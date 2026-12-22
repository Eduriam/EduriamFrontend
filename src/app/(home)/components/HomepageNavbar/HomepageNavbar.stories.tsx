import { Meta, StoryFn } from "@storybook/react";

import HomepageNavbar, { type IHomepageNavbar } from "./HomepageNavbar";
import { mockHomepageNavbarProps } from "./HomepageNavbar.mocks";

export default {
  title: "pages/(home)/HomepageNavbar",
  component: HomepageNavbar,
  argTypes: {},
} as Meta<typeof HomepageNavbar>;

const Template: StoryFn<typeof HomepageNavbar> = (args) => (
  <HomepageNavbar {...args} />
);

export const Base = Template.bind({});

Base.args = {
  ...mockHomepageNavbarProps,
  onStudyPlanClick: () => console.log("Study plan clicked"),
} as IHomepageNavbar;
