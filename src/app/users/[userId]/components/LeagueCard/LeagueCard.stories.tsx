import { Meta, StoryFn } from "@storybook/react";

import LeagueCard, { type ILeagueCard } from "./LeagueCard";
import { mockLeagueCardProps } from "./LeagueCard.mocks";

export default {
  title: "pages/users/[userId]/LeagueCard",
  component: LeagueCard,
  argTypes: {},
} as Meta<typeof LeagueCard>;

const Template: StoryFn<typeof LeagueCard> = (args) => <LeagueCard {...args} />;

export const Base = Template.bind({});

Base.args = {
  ...mockLeagueCardProps,
} as ILeagueCard;
