import { Meta, StoryFn } from "@storybook/react";

import { NoticeType } from "infrastructure/api/generated/models";

import ChestRewardNotice, {
  type ChestRewardNoticeProps,
} from "./ChestRewardNotice";

export default {
  title: "notices/ChestRewardNotice",
  component: ChestRewardNotice,
} as Meta<typeof ChestRewardNotice>;

const Template: StoryFn<typeof ChestRewardNotice> = (args) => (
  <ChestRewardNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.ChestReward,
    userChestId: 1,
    lessonId: 1001,
    chestId: 1,
    chestName: "Bronze Chest",
    reward: 10,
  },
} as ChestRewardNoticeProps;
