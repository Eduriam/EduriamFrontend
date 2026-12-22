import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { getEnvironment } from "./environments.mjs";

const environment = process.env.DEPLOY_ENV ?? "stage";
const config = getEnvironment(environment);
const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
execFileSync("corepack", ["yarn", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: {
    ...process.env,
    VITE_API_URL: config.api,
    VITE_GOOGLE_ADSENSE_ADTEST: environment === "stage" ? "on" : "off",
  },
});
writeFileSync("dist/version.json", JSON.stringify({
  environment,
  sha,
  release: process.env.RELEASE_VERSION || null,
}) + "\n");
