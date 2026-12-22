import { Meta, StoryFn } from "@storybook/react";

import AdvertisementDialog, {
  type AdvertisementDialogProps,
} from "./AdvertisementDialog";

export default {
  title: "advertisement/AdvertisementDialog",
  component: AdvertisementDialog,
} as Meta<typeof AdvertisementDialog>;

const Template: StoryFn<typeof AdvertisementDialog> = (args) => (
  <AdvertisementDialog {...args} />
);

export const Base = Template.bind({});

Base.args = {
  open: true,
  onContinue: () => undefined,
} as AdvertisementDialogProps;
