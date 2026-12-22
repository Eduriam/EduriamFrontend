import { Meta, StoryFn } from "@storybook/react";

import NotificationNotice from "./NotificationNotice";

export default {
  title: "notices/NotificationNotice",
  component: NotificationNotice,
} as Meta<typeof NotificationNotice>;

const Template: StoryFn<typeof NotificationNotice> = (args) => (
  <NotificationNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  onDismiss: () => undefined,
  onEnabled: () => undefined,
};
