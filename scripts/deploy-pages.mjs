// Builds the site and publishes dist/ to the gh-pages branch, which GitHub
// Pages serves at the custom domain in public/CNAME.
//
//   pnpm deploy:pages
//
// The repository credential helper must already be able to push to origin.
import { execFileSync, execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

console.log("building …");
execSync("pnpm build", { stdio: "inherit" });

const remote = execFileSync("git", ["-c", "safe.directory=*", "remote", "get-url", "origin"], {
  encoding: "utf8",
}).trim();

const dir = mkdtempSync(join(tmpdir(), "homepage-pages-"));
try {
  cpSync("dist", dir, { recursive: true });
  writeFileSync(join(dir, ".nojekyll"), "");

  const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: "inherit" });
  git("init", "-b", "gh-pages");
  git("config", "user.name", "XiaotianC");
  git("config", "user.email", "157281571+xiaotian7196@users.noreply.github.com");
  git("config", "core.autocrlf", "false");
  git("add", "-A");
  git("commit", "-m", `Deploy ${new Date().toISOString()}`);
  git("push", "--force", remote, "gh-pages");
  console.log("published dist/ -> gh-pages");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
