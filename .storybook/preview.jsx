import axios from "axios";
import { SnackbarProvider } from "notistack";

import { MemoryRouter } from "react-router-dom";

import ThemeProvider from "@mui/material/styles/ThemeProvider";

import AuthDecorator from "../src/decorators/authDecorator";
import NoticeDecorator from "../src/decorators/noticeDecorator";
import "../src/i18n/client";
import "../src/styles/globals.css";
import theme from "../src/styles/theme";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;

export const decorators = [
  (Story, context) => (
    <ThemeProvider theme={theme}>
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <MemoryRouter key={context.id}>
          <Story />
        </MemoryRouter>
      </SnackbarProvider>
    </ThemeProvider>
  ),
  AuthDecorator,
  NoticeDecorator,
];

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  layout: "centered",
};
