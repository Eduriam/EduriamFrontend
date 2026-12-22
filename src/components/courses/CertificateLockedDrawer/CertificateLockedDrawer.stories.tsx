import { Meta, StoryFn } from "@storybook/react";

import CertificateLockedDrawer, {
  type ICertificateLockedDrawer,
} from "./CertificateLockedDrawer";
import { mockCertificateLockedDrawerProps } from "./CertificateLockedDrawer.mocks";

export default {
  title: "courses/CertificateLockedDrawer",
  component: CertificateLockedDrawer,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the drawer is open",
    },
    onClose: { action: "close" },
  },
} as Meta<typeof CertificateLockedDrawer>;

const Template: StoryFn<typeof CertificateLockedDrawer> = (args) => (
  <CertificateLockedDrawer {...args} />
);

export const Open = Template.bind({});

Open.args = {
  ...mockCertificateLockedDrawerProps,
  open: true,
} as ICertificateLockedDrawer;
