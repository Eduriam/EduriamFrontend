import { Meta, StoryFn } from "@storybook/react";

import NotificationsDisabledNotice, {
  NOTIFICATIONS_DISABLED_NOTICE_TYPE,
  type NotificationsDisabledNoticeProps,
} from "./NotificationsDisabledNotice";

export default {
  title: "notices/NotificationsDisabledNotice",
  component: NotificationsDisabledNotice,
} as Meta<typeof NotificationsDisabledNotice>;

const Template: StoryFn<typeof NotificationsDisabledNotice> = (args) => (
  <NotificationsDisabledNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NOTIFICATIONS_DISABLED_NOTICE_TYPE,
    notificationsDisabled: true,
  },
} as NotificationsDisabledNoticeProps;
