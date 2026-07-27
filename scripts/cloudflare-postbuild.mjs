import { execSync } from "node:child_process";

// On Cloudflare Workers Builds, bundle the Next.js output for Workers after `next build`.
if (process.env.CI) {
  execSync("npx opennextjs-cloudflare build --skipNextBuild", {
    stdio: "inherit",
  });
}
