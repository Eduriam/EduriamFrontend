import { Meta, StoryFn } from "@storybook/react";

import { LeagueType, NoticeType } from "infrastructure/api/generated/models";

import LeaguePromotedNotice, {
  type LeaguePromotedNoticeProps,
} from "./LeaguePromotedNotice";

export default {
  title: "notices/LeaguePromotedNotice",
  component: LeaguePromotedNotice,
} as Meta<typeof LeaguePromotedNotice>;

const Template: StoryFn<typeof LeaguePromotedNotice> = (args) => (
  <LeaguePromotedNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.LeaguePromoted,
    league: LeagueType.Diamond,
  },
} as LeaguePromotedNoticeProps;
