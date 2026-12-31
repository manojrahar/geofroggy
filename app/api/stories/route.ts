import { randomUUID } from "node:crypto";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { inboxDirectory } from "@/lib/editorialInbox";
import { NextResponse } from "next/server";
import { attachmentFormats, categories, maxAttachmentBytes } from "@/lib/storySubmission";

export const runtime = "nodejs";

function error(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

async function readSubmission(request: Request) {
  const limit = maxAttachmentBytes + 128 * 1024;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new Response(Buffer.concat(chunks), {
    headers: { "content-type": request.headers.get("content-type") || "" },
  }).formData();
}

export async function POST(request: Request) {
  const inbox = inboxDirectory();
  if (!inbox) return error("The editorial inbox is unavailable. Please use the email option.", 503);
  const data = await readSubmission(request).catch(() => null);
  if (!data) return error("Please check your submission and keep attachments under 4 MB in total.");
  const text = (key: string) => String(data.get(key) || "").trim();
  const title = text("title");
  const category = text("category");
  const country = text("country");
  const content = text("content");
  const email = text("email");
  const tags = text("tags");
  if (!title || title.length > 180 || !country || country.length > 100 ||
      !content || content.length > 30000 || !categories.includes(category) ||
      tags.length > 500 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      text("consent") !== "yes") {
    return error("Check your story, email address, and agreement before submitting.");
  }
  const files = data.getAll("attachments");
  if (files.length > 4 || !files.every(file => typeof file !== "string" && file.size &&
      attachmentFormats.includes(file.type))) {
    return error("Choose up to four JPG, PNG, MP3, or MP4 files.");
  }
  const attachments = files as File[];
  if (attachments.reduce((sum, file) => sum + file.size, 0) > maxAttachmentBytes) {
    return error("Attachments must total 4 MB or less.");
  }

  const id = randomUUID();
  const staging = join(inbox, "." + id);
  try {
    await mkdir(inbox, { recursive: true, mode: 0o700 });
    await mkdir(staging, { mode: 0o700 });
    const media = [];
    for (let index = 0; index < attachments.length; index++) {
      const file = attachments[index];
      const filename = `attachment-${index + 1}`;
      await writeFile(join(staging, filename), Buffer.from(await file.arrayBuffer()), { mode: 0o600 });
      media.push({ filename, originalName: file.name, type: file.type, bytes: file.size });
    }
    await writeFile(join(staging, "story.json"), JSON.stringify({
      id, received: new Date().toISOString(), title, category, country, content, email, tags, media,
      permissionConfirmed: true,
    }, null, 2), { mode: 0o600 });
    await rename(staging, join(inbox, id));
    return NextResponse.json({ id }, { status: 201 });
  } catch {
    await rm(staging, { recursive: true, force: true }).catch(() => {});
    return error("The editorial inbox is unavailable. Please use the email option.", 503);
  }
}
