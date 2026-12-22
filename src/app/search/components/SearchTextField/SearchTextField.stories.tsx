import { Meta, StoryFn } from "@storybook/react";

import SearchTextField, { ISearchTextField } from "./SearchTextField";
import { mockSearchTextFieldProps } from "./SearchTextField.mocks";

export default {
  title: "pages/search/SearchTextField",
  component: SearchTextField,
  argTypes: {},
} as Meta<typeof SearchTextField>;

const Template: StoryFn<typeof SearchTextField> = (args) => (
  <SearchTextField {...args} />
);

export const Base = Template.bind({});

Base.args = {
  ...mockSearchTextFieldProps.base,
} as ISearchTextField;
