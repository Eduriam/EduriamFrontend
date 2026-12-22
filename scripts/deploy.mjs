import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { environments } from "./environments.mjs";

function run(command, args, capture = false) {
  return execFileSync(command, args, {
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "inherit"] : "inherit",
  })?.trim();
}

function cleanMain() {
  if (run("git", ["branch", "--show-current"], true) !== "main" || run("git", ["status", "--porcelain"], true)) {
    throw new Error("A clean main checkout is required");
  }
  run("git", ["fetch", "origin", "main", "--tags"]);
  const sha = run("git", ["rev-parse", "HEAD"], true);
  if (sha !== run("git", ["rev-parse", "origin/main"], true)) throw new Error("Synchronize with origin/main first");
  return sha;
}

async function live(name) {
  const response = await fetch(`${environments[name].frontend}/version.json?check=${Date.now()}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const version = await response.json();
  if (version.environment !== name || !version.sha) throw new Error(`${name}: unexpected deployment metadata`);
  return version;
}

async function watchWorkflow(workflow, sha) {
  for (let i = 0; i < 60; i++) {
    const runs = JSON.parse(run("gh", ["run", "list", "--workflow", workflow, "--commit", sha, "--json", "databaseId", "--limit", "1"], true));
    if (runs[0]) {
      run("gh", ["run", "watch", String(runs[0].databaseId), "--exit-status"]);
      return;
    }
    await delay(5000);
  }
  throw new Error("Workflow has not started yet. Check GitHub Actions.");
}

const action = process.argv[2];
const tag = process.env.RELEASE_VERSION;
if (["release", "rollback"].includes(action) && !/^v\d+\.\d+\.\d+$/.test(tag ?? "")) throw new Error("Use VERSION=vX.Y.Z");

switch (action) {
  case "stage": {
    cleanMain();
    run("gh", ["workflow", "run", "stage.yml", "--ref", "main"]);
    break;
  }
  case "release": {
    const sha = cleanMain();
    const stage = await live("stage");
    if (stage.sha !== sha) throw new Error("Deploy this commit successfully to stage first");
    await watchWorkflow("stage.yml", sha);
    if (run("git", ["tag", "--list", tag], true)) throw new Error("Release tag exists. Rerun its workflow if necessary.");
    run("git", ["tag", "-a", tag, "-m", `Eduriam Frontend ${tag}`]);
    run("git", ["push", "origin", tag]);
    run("gh", ["release", "create", tag, "--verify-tag", "--title", tag, "--generate-notes"]);
    await watchWorkflow("production.yml", sha);
    break;
  }
  case "rollback":
    run("gh", ["release", "view", tag]);
    run("gh", ["workflow", "run", "production.yml", "--ref", "main", "-f", `version=${tag}`]);
    break;
  case "status":
    for (const name of Object.keys(environments)) {
      try {
        console.log(name, await live(name));
      } catch (error) {
        console.error(name, error.message);
        process.exitCode = 1;
      }
    }
    break;
  default:
    throw new Error("Unknown deployment command");
}
