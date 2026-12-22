import { Meta, StoryFn } from "@storybook/react";

import { NoticeType } from "infrastructure/api/generated/models";

import StreakLostNotice, {
  type StreakLostNoticeProps,
} from "./StreakLostNotice";

export default {
  title: "notices/StreakLostNotice",
  component: StreakLostNotice,
} as Meta<typeof StreakLostNotice>;

const Template: StoryFn<typeof StreakLostNotice> = (args) => (
  <StreakLostNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.StreakLost,
    previousStreakDays: 47,
  },
} as StreakLostNoticeProps;
