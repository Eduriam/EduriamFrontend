import type { Decorator } from "@storybook/react";

import {
  NoticeContext,
  NoticeContextType,
} from "../infrastructure/services/NoticeProvider";

const NoticeDecorator: Decorator = (Story) => {
  const mock: NoticeContextType = {
    fetchNotices: async () => [],
    markNoticeAsRead: async () => console.log("markNoticeAsRead"),
    notices: [],
  };

  return (
    <div>
      <NoticeContext.Provider value={mock}>
        <Story />
      </NoticeContext.Provider>
    </div>
  );
};

export default NoticeDecorator;
