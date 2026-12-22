import { Meta, StoryFn } from "@storybook/react";

import { NoticeType } from "infrastructure/api/generated/models";

import FreeTrialEndNotice, {
  type FreeTrialEndNoticeProps,
} from "./FreeTrialEndNotice";

export default {
  title: "notices/FreeTrialEndNotice",
  component: FreeTrialEndNotice,
} as Meta<typeof FreeTrialEndNotice>;

const Template: StoryFn<typeof FreeTrialEndNotice> = (args) => (
  <FreeTrialEndNotice {...args} />
);

export const Base = Template.bind({});

Base.args = {
  notice: {
    id: 1,
    type: NoticeType.FreeTrialEnd,
    daysLeft: 3,
  },
} as FreeTrialEndNoticeProps;
