import { execFileSync } from "node:child_process";

const tag = process.env.RELEASE_VERSION;
if (!/^v\d+\.\d+\.\d+$/.test(tag ?? "")) throw new Error("Expected a stable vX.Y.Z tag");
const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
execFileSync("git", ["merge-base", "--is-ancestor", sha, "origin/main"]);
const release = JSON.parse(execFileSync("gh", ["release", "view", tag, "--json", "isDraft,isPrerelease"], { encoding: "utf8" }));
if (release.isDraft || release.isPrerelease) throw new Error("Expected a published stable release");
const runs = JSON.parse(execFileSync("gh", ["run", "list", "--workflow", "stage.yml", "--commit", sha, "--status", "success", "--limit", "1", "--json", "databaseId"], { encoding: "utf8" }));
if (!runs.length) throw new Error("Commit needs a successful staging deployment");
