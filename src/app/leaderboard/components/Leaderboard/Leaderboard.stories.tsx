import type { Meta, StoryFn } from "@storybook/react";

import Leaderboard, { type ILeaderboard } from "./Leaderboard";
import { mockLeaderboardUsers } from "./Leaderboard.mocks";

export default {
  title: "pages/leaderboard/Leaderboard",
  component: Leaderboard,
} as Meta<typeof Leaderboard>;

const Template: StoryFn<typeof Leaderboard> = (args) => (
  <Leaderboard {...args} />
);

export const League = Template.bind({});
League.args = {
  users: mockLeaderboardUsers,
  promotionEndIndex: 2,
  neutralEndIndex: 4,
  promotionLabel: "Promotion zone",
  neutralLabel: "",
  demotionLabel: "Demotion zone",
  currentUserId: 3,
} as ILeaderboard;
