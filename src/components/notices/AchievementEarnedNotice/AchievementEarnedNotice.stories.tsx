import { Meta, StoryFn } from "@storybook/react";

import {
  AchievementType,
  NoticeType,
} from "infrastructure/api/generated/models";

import AchievementEarnedNotice, {
  type AchievementEarnedNoticeProps,
} from "./AchievementEarnedNotice";

export default {
  title: "notices/AchievementEarnedNotice",
  component: AchievementEarnedNotice,
} as Meta<typeof AchievementEarnedNotice>;

const Template: StoryFn<typeof AchievementEarnedNotice> = (args) => (
  <AchievementEarnedNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.AchievementEarned,
    achievementId: 1001,
    achievementType: AchievementType.LessonCompletions,
    title: "Great Student",
    description: "You completed 100 lessons.",
    badgeIconName: "achievement-1",
  },
} as AchievementEarnedNoticeProps;
