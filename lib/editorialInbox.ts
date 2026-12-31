import { resolve, sep } from "node:path";

export function inboxDirectory() {
  const configured = process.env.EDITORIAL_INBOX_DIR;
  if (!configured && process.env.NODE_ENV !== "development") return null;
  const directory = resolve(configured || ".editorial-inbox");
  const publicDir = resolve("public");
  return directory === publicDir || directory.startsWith(publicDir + sep) ? null : directory;
}
