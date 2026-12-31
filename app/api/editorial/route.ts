import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { inboxDirectory } from "@/lib/editorialInbox";
import { reviewStatuses, type Submission } from "@/lib/editorialReview";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers });

async function authorize(request: Request) {
  const inbox = inboxDirectory();
  if (!inbox) return null;
  let key = process.env.EDITORIAL_REVIEW_KEY;
  if (!key && process.env.NODE_ENV === "development") {
    key = await readFile(join(inbox, ".review-key"), "utf8").catch(() => "");
  }
  if (!key || key.trim().length < 32) return null;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  const provided = request.headers.get("authorization") || "";
  return timingSafeEqual(hash(provided), hash("Bearer " + key.trim())) ? inbox : null;
}

async function readStory(directory: string): Promise<Submission> {
  const story = JSON.parse(await readFile(join(directory, "story.json"), "utf8"));
  const review = await readFile(join(directory, "review.json"), "utf8").catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  return { ...story, review: review ? JSON.parse(review) : { status: "New", permissionsChecked: false, notes: "" } };
}

export async function GET(request: Request) {
  const inbox = await authorize(request);
  if (!inbox) return json({ error: "Access denied" }, 401);
  const params = new URL(request.url).searchParams;
  const id = params.get("id");
  const file = params.get("file");
  try {
    if (id || file) {
      if (!id || !idPattern.test(id) || !file || !/^attachment-[1-4]$/.test(file)) {
        return json({ error: "Invalid attachment" }, 400);
      }
      const directory = join(inbox, id);
      const story = await readStory(directory);
      if (!story.media.some(item => item.filename === file)) return json({ error: "Missing attachment" }, 404);
      const bytes = await readFile(join(directory, file));
      return new Response(new Uint8Array(bytes), {
        headers: { ...headers, "Content-Type": "application/octet-stream", "Content-Disposition": "attachment" },
      });
    }
    const entries = await readdir(inbox, { withFileTypes: true }).catch(error => {
      if (error.code !== "ENOENT") throw error;
      return [];
    });
    const stories = await Promise.all(entries.filter(entry => entry.isDirectory() && idPattern.test(entry.name))
      .map(entry => readStory(join(inbox, entry.name))));
    return json(stories.sort((a, b) => b.received.localeCompare(a.received)));
  } catch {
    return json({ error: "Could not read the inbox." }, 500);
  }
}

export async function PATCH(request: Request) {
  const inbox = await authorize(request);
  if (!inbox) return json({ error: "Access denied" }, 401);
  const data = await request.json().catch(() => null);
  if (!data || typeof data.id !== "string" || !idPattern.test(data.id) ||
      !reviewStatuses.includes(data.status) || typeof data.permissionsChecked !== "boolean" ||
      typeof data.notes !== "string" || data.notes.length > 4000) {
    return json({ error: "Invalid review." }, 400);
  }
  const directory = join(inbox, data.id);
  const staged = join(directory, ".review-" + randomUUID());
  try {
    const story = await readStory(directory);
    if (story.media.length && data.status === "Ready for publication" && !data.permissionsChecked) {
      return json({ error: "Check attachment permissions before marking the story ready." }, 400);
    }
    const review = { status: data.status, permissionsChecked: data.permissionsChecked, notes: data.notes.trim() };
    await writeFile(staged, JSON.stringify(review), { mode: 0o600 });
    await rename(staged, join(directory, "review.json"));
    return json(review);
  } catch {
    await rm(staged, { force: true }).catch(() => {});
    return json({ error: "Could not save this review." }, 500);
  }
}
