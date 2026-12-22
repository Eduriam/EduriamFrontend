import { Meta, StoryFn } from "@storybook/react";

import { Route, Routes } from "react-router-dom";

import Layout from "./layout";
import BaseTemplatePage, { IBaseTemplatePage } from "./page";
import { mockBaseTemplatePageProps } from "./page.mocks";

export default {
  title: "templates/BaseTemplatePage",
  component: BaseTemplatePage,
  // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
  argTypes: {},
} as Meta<typeof BaseTemplatePage>;

// More on component templates: https://storybook.js.org/docs/react/writing-stories/introduction#using-args
const Template: StoryFn<typeof BaseTemplatePage> = (args) => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<BaseTemplatePage {...args} />} />
    </Route>
  </Routes>
);

export const Base = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args

Base.args = {
  ...mockBaseTemplatePageProps.base,
} as IBaseTemplatePage;
