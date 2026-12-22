import { execFileSync } from "node:child_process";
import { get } from "node:https";
import { setTimeout as delay } from "node:timers/promises";
import { getEnvironment } from "./environments.mjs";

const environment = process.env.DEPLOY_ENV;
const config = getEnvironment(environment);
const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
function checkRoute(route) {
  return new Promise((resolve, reject) => {
    const isAsset = route.includes(".");
    const request = get(config.frontend + route, {
      headers: {
        Accept: isAsset ? "*/*" : "text/html",
        "Sec-Fetch-Mode": isAsset ? "no-cors" : "navigate",
      },
      timeout: 15000,
    }, (response) => {
      response.resume();
      const type = response.headers["content-type"] ?? "";
      if (response.statusCode !== 200 || type.includes("text/html") === isAsset) {
        reject(new Error(`${route}: unexpected status ${response.statusCode} or type ${type}`));
        return;
      }
      resolve();
    });
    request.on("timeout", () => request.destroy(new Error(`${route}: timed out`)));
    request.on("error", reject);
  });
}

let error;
for (let attempt = 0; attempt < 30; attempt++) {
  try {
    const response = await fetch(`${config.frontend}/version.json?check=${Date.now()}`, { signal: AbortSignal.timeout(15000), cache: "no-store" });
    if (!response.ok) throw new Error(`Version HTTP ${response.status}`);
    const version = await response.json();
    if (version.environment !== environment || version.sha !== sha || (process.env.RELEASE_VERSION && version.release !== process.env.RELEASE_VERSION)) throw new Error("Unexpected deployed version");
    for (const route of ["/", "/login-callback", "/registration-confirmation", "/change-password", "/subscribed", "/manifest.webmanifest", "/sw.js", "/locales/cs/common.json"]) {
      await checkRoute(route);
    }
    console.log("Verified", version);
    process.exit(0);
  } catch (failure) {
    error = failure;
    await delay(10000);
  }
}
throw error;
