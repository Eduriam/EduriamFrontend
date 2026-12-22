import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { getEnvironment } from "./environments.mjs";

const environment = process.env.DEPLOY_ENV;
const config = getEnvironment(environment);
const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
let error;
for (let attempt = 0; attempt < 30; attempt++) {
  try {
    const response = await fetch(`${config.frontend}/version.json?check=${Date.now()}`, { signal: AbortSignal.timeout(15000), cache: "no-store" });
    if (!response.ok) throw new Error(`Version HTTP ${response.status}`);
    const version = await response.json();
    if (version.environment !== environment || version.sha !== sha || (process.env.RELEASE_VERSION && version.release !== process.env.RELEASE_VERSION)) throw new Error("Unexpected deployed version");
    for (const route of ["/", "/login-callback", "/registration-confirmation", "/change-password", "/subscribed", "/manifest.webmanifest", "/sw.js"]) {
      const result = await fetch(config.frontend + route, { headers: { Accept: route.includes(".") ? "*/*" : "text/html", "Sec-Fetch-Mode": "navigate" }, signal: AbortSignal.timeout(15000) });
      if (!result.ok) throw new Error(`${route}: HTTP ${result.status}`);
      if (route.includes(".") && result.headers.get("content-type")?.includes("text/html")) throw new Error(`Expected static asset at ${route}`);
    }
    console.log("Verified", version);
    process.exit(0);
  } catch (failure) {
    error = failure;
    await delay(10000);
  }
}
throw error;
