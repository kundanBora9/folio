import "server-only";
import fs from "node:fs";
import path from "node:path";
import { profile } from "@/lib/profile";

/**
 * True when the CV PDF exists in /public. "Download CV" links are hidden until
 * the file is added, so visitors never hit a 404. Checked at build time.
 */
export function cvAvailable() {
  const file = profile.cv_path.replace(/^\//, "");
  return Boolean(file) && fs.existsSync(path.join(process.cwd(), "public", "files", path.basename(file)));
}
