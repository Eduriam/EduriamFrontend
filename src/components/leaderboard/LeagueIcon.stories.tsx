import type { Meta, StoryFn } from "@storybook/react";

import LeagueIcon, {
  type LeagueIconProps,
  type LeagueIconSize,
  type LeagueIconVariant,
} from "./LeagueIcon";
import { mockLeagueIconProps } from "./LeagueIcon.mocks";

export default {
  title: "leaderboard/LeagueIcon",
  component: LeagueIcon,
  argTypes: {
    variant: {
      control: {
        type: "select",
        options: [
          "empty",
          "locked",
          "iron",
          "bronze",
          "silver",
          "gold",
          "platinum",
          "emerald",
          "ruby",
          "sapphire",
          "diamond",
          "mythic",
        ] satisfies LeagueIconVariant[],
      },
    },
    size: {
      control: {
        type: "inline-radio",
        options: ["small", "medium", "large"] satisfies LeagueIconSize[],
      },
    },
  },
} as Meta<typeof LeagueIcon>;

const Template: StoryFn<typeof LeagueIcon> = (args) => <LeagueIcon {...args} />;

export const Default: StoryFn<typeof LeagueIcon> = Template.bind({});
Default.args = {
  ...mockLeagueIconProps.base,
} as LeagueIconProps;
