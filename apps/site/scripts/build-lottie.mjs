/**
 * Builds the Lottie files (packages/lottie) and serves them from /lottie/<Name>.json,
 * for the "Lottie" download on each icon page. Generated, not committed.
 */
import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const lottie = join(site, "..", "..", "packages", "lottie");

execFileSync(process.execPath, [join(lottie, "scripts", "build.mjs")], { stdio: "inherit", cwd: lottie });
rmSync(join(site, "public", "lottie"), { recursive: true, force: true });
cpSync(join(lottie, "lottie"), join(site, "public", "lottie"), { recursive: true });
console.log("site: copied Lottie files to public/lottie");
