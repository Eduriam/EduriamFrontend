import { Meta, StoryFn } from "@storybook/react";

import { LeagueType, NoticeType } from "infrastructure/api/generated/models";

import LeagueDemotedNotice, {
  type LeagueDemotedNoticeProps,
} from "./LeagueDemotedNotice";

export default {
  title: "notices/LeagueDemotedNotice",
  component: LeagueDemotedNotice,
} as Meta<typeof LeagueDemotedNotice>;

const Template: StoryFn<typeof LeagueDemotedNotice> = (args) => (
  <LeagueDemotedNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.LeagueDemoted,
    league: LeagueType.Silver,
  },
} as LeagueDemotedNoticeProps;
