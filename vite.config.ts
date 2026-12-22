import { sentryVitePlugin } from "@sentry/vite-plugin";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

import manifest from "./src/app/manifest";

function webManifest(): Plugin {
  return {
    name: "eduriam-web-manifest",
    configureServer(server) {
      server.middlewares.use("/manifest.webmanifest", (_request, response) => {
        response.setHeader("Content-Type", "application/manifest+json");
        response.end(JSON.stringify(manifest()));
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "manifest.webmanifest",
        source: JSON.stringify(manifest()),
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    webManifest(),
    ...(process.env.CI === "true" && process.env.SENTRY_AUTH_TOKEN
      ? [
          sentryVitePlugin({
            org: "linguino",
            project: "linguino",
            silent: true,
            sourcemaps: { filesToDeleteAfterUpload: ["dist/**/*.map"] },
          }),
        ]
      : []),
  ],
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT ?? 3000),
    strictPort: true,
    watch: {
      ignored: ["**/tests/reports/**", "**/.yarn/**", "**/storybook-static/**"],
    },
  },
  build: {
    sourcemap:
      process.env.CI === "true" && Boolean(process.env.SENTRY_AUTH_TOKEN)
        ? "hidden"
        : false,
  },
});
