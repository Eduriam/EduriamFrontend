import type { Meta, StoryFn } from "@storybook/react";

import LeaguesShelf, { type ILeaguesShelf } from "./LeaguesShelf";

export default {
  title: "pages/leaderboard/LeaguesShelf",
  component: LeaguesShelf,
} as Meta<typeof LeaguesShelf>;

const Template: StoryFn<typeof LeaguesShelf> = (args) => (
  <LeaguesShelf {...args} />
);

export const NoLeague = Template.bind({});
NoLeague.args = {
  currentLeague: null,
} as ILeaguesShelf;

export const FirstLeague = Template.bind({});
FirstLeague.args = {
  currentLeague: "iron",
} as ILeaguesShelf;

export const MiddleLeague = Template.bind({});
MiddleLeague.args = {
  currentLeague: "gold",
} as ILeaguesShelf;

export const LastLeague = Template.bind({});
LastLeague.args = {
  currentLeague: "mythic",
} as ILeaguesShelf;
