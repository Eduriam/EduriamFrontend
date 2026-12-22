import { Meta, StoryFn } from "@storybook/react";

import FeedCard, { IFeedCard } from "./FeedCard";
import { mockFeedCardProps } from "./FeedCard.mocks";

export default {
  title: "app/feed/components/FeedCard",
  component: FeedCard,
  argTypes: {},
} as Meta<typeof FeedCard>;

const Template: StoryFn<typeof FeedCard> = (args) => <FeedCard {...args} />;

export const Base = Template.bind({});

Base.args = {
  ...mockFeedCardProps.base,
} as IFeedCard;
