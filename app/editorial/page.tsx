"use client";

import { useState, type FormEvent } from "react";
import { reviewStatuses, type Review, type Submission } from "@/lib/editorialReview";

export default function EditorialInbox() {
  const [key, setKey] = useState("");
  const [stories, setStories] = useState<Submission[]>();
  const [selected, setSelected] = useState<Submission>();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function request(url: string, options: RequestInit = {}) {
    const response = await fetch(url, {
      ...options,
      headers: { Authorization: `Bearer ${key.trim()}` },
      cache: "no-store",
    });
    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.error || "The request failed.");
    }
    return response;
  }

  async function load(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await request("/api/editorial");
      const entries: Submission[] = await response.json();
      setStories(entries);
      setSelected(entries[0]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not open the inbox.");
    } finally {
      setBusy(false);
    }
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await request("/api/editorial", {
        method: "PATCH",
        body: JSON.stringify({ id: selected.id, ...selected.review }),
      });
      const review: Review = await response.json();
      setStories(current => current?.map(item => item.id === selected.id ? { ...item, review } : item));
      setSelected({ ...selected, review });
      setMessage("Review saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save the review.");
    } finally {
      setBusy(false);
    }
  }

  async function download(file: Submission["media"][number]) {
    if (!selected) return;
    try {
      const response = await request(`/api/editorial?id=${selected.id}&file=${file.filename}`);
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = file.originalName;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setMessage("Could not download this attachment.");
    }
  }

  function update(patch: Partial<Review>) {
    if (!selected) return;
    setMessage("");
    setSelected({ ...selected, review: { ...selected.review, ...patch } });
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 text-[#233c4a]">
      <div className="flex justify-between items-center gap-4 mb-8">
        <h1 className="font-display font-semibold text-3xl text-primary">Editorial inbox</h1>
        {stories && <button disabled={busy} className="underline" onClick={() => {
          setKey("");
          setSelected(undefined);
          setStories(undefined);
          setMessage("");
        }}>Lock inbox</button>}
      </div>
      {!stories ? (
        <form onSubmit={load} className="max-w-sm space-y-5">
          <label className="block font-semibold">Editorial access key
            <input type="password" required autoComplete="off" value={key} onChange={e => setKey(e.target.value)}
              className="block mt-2 p-3 border rounded-xl w-full" />
          </label>
          <button disabled={busy} className="btn-theme">Open inbox</button>
        </form>
      ) : !selected ? <p>No submissions yet.</p> : (
        <div className="grid md:grid-cols-[260px_minmax(0,1fr)] gap-8">
          <aside className="space-y-2">
            {stories.map(story => (
              <button key={story.id} disabled={busy} aria-pressed={story.id === selected.id}
                className="block w-full rounded-xl border p-4 text-left aria-pressed:bg-[#eef7e3] break-words"
                onClick={() => { setSelected(story); setMessage(""); }}>
                <strong>{story.title}</strong>
                <span className="block mt-1 text-sm">{story.country} · {story.review.status}</span>
              </button>
            ))}
          </aside>
          <article className="min-w-0 break-words">
            <p className="text-sm">{selected.country} · {selected.category} · {new Date(selected.received).toLocaleDateString()}</p>
            <h2 className="my-3 font-display font-semibold text-2xl">{selected.title}</h2>
            <a className="underline text-primary" href={`mailto:${encodeURIComponent(selected.email)}`}>{selected.email}</a>
            <p className="mt-2 text-xs">{selected.id}</p>
            <p className="mt-5 whitespace-pre-wrap leading-7">{selected.content}</p>
            {selected.tags && <p className="mt-4 text-sm">{selected.tags}</p>}
            <form onSubmit={save} className="mt-8 border-t pt-6 space-y-4">
              {selected.media.length > 0 && <>
                <h3 className="font-semibold">Attachments</h3>
                {selected.media.map(file => (
                  <button key={file.filename} type="button" className="block text-primary underline" onClick={() => download(file)}>
                    Download {file.originalName}
                  </button>
                ))}
                <p className="text-sm">{selected.permissionConfirmed ? "The contributor confirmed permission to share." : "Permission confirmation is missing from this submission."}</p>
                <label className="flex items-center gap-2">
                  <input disabled={busy} type="checkbox" checked={selected.review.permissionsChecked}
                    onChange={e => update({ permissionsChecked: e.target.checked })} />
                  I checked permission to publish each attachment.
                </label>
              </>}
              <label className="block font-semibold">Review status
                <select disabled={busy} value={selected.review.status} onChange={e => update({ status: e.target.value as Review["status"] })}
                  className="block w-full p-3 rounded-xl border mt-2">
                  {reviewStatuses.map(status => <option key={status}>{status}</option>)}
                </select>
              </label>
              <label className="block font-semibold">Editorial notes
                <textarea disabled={busy} rows={4} maxLength={4000} value={selected.review.notes}
                  onChange={e => update({ notes: e.target.value })} className="block w-full p-3 rounded-xl border mt-2 font-normal" />
              </label>
              <button disabled={busy} className="btn-theme">Save review</button>
            </form>
          </article>
        </div>
      )}
      <p className="mt-4 text-primary" role="status">{message}</p>
    </section>
  );
}
