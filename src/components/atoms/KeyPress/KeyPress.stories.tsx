import { Meta, StoryFn } from "@storybook/react";

import KeyPress, { IKeyPress } from "./KeyPress";
import { mockKeyPressProps } from "./KeyPress.mocks";

export default {
  title: "atoms/KeyPress",
  component: KeyPress,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {},
} as Meta<typeof KeyPress>;

// More on component templates: https://storybook.js.org/docs/react/writing-stories/introduction#using-args
const Template: StoryFn<typeof KeyPress> = (args) => <KeyPress {...args} />;

export const Base = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

Base.args = {
  ...mockKeyPressProps.base,
} as IKeyPress;
