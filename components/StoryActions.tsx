"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Check } from "lucide-react";

export type Memory = { title: string; place: string; href: string; note: string };
const storageKey = "geofroggy.memories";

export function readMemories(): Memory[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(data) ? data.filter(item => item && typeof item.title === "string" &&
      typeof item.note === "string" && typeof item.place === "string" &&
      typeof item.href === "string" && /^\/(?:\?place=|explore\/)/.test(item.href)) : [];
  } catch {
    return [];
  }
}

export function StoryActions({ title, place, href, related, onRelated }: {
  title: string;
  place: string;
  href: string;
  related?: string[];
  onRelated?: () => void;
}) {
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const existing = readMemories().find(item => item.href === href)?.note ?? "";
    setNote(existing);
    setSaved(existing);
    setError(false);
  }, [href]);

  function save(value: string) {
    const entries = readMemories().filter(item => item.href !== href);
    if (value) entries.unshift({ title, place, href, note: value });
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries));
      setSaved(value);
      setNote(value);
      setError(false);
    } catch {
      setError(true);
    }
  }

  const prompt = href.endsWith("#timkat") ? "Where does your community gather for a celebration?" : related ? "How does your community celebrate with light?" : "What tradition would you share from your community?";
  return (
    <div className="mt-6 border-t border-[#175883]/20 pt-5 text-base">
      <label className="block font-semibold text-primary">
        What will you remember?
        <textarea className="mt-2 block w-full rounded-xl border border-[#175883]/30 bg-white p-3 font-normal text-sm"
          rows={2} maxLength={320} placeholder="A phrase, a detail, or a tradition…" value={note}
          onChange={event => setNote(event.target.value)} />
      </label>
      <div className="mt-3 flex flex-wrap gap-4">
        <button type="button" className="inline-flex gap-2 text-primary font-semibold disabled:opacity-60"
          disabled={!note.trim() || note.trim() === saved} onClick={() => save(note.trim())}>
          {saved && saved === note.trim() ? <><Check size={18}/> Saved to passport</> : <><Bookmark size={18}/> Save memory</>}
        </button>
        {saved && <button type="button" className="text-sm underline" onClick={() => save("")}>Remove</button>}
      </div>
      {error && <p role="alert">This browser couldn’t save your memory.</p>}
      {related && <button type="button" className="mt-5 font-semibold text-primary underline" onClick={onRelated}>
        Continue to {related[0]} · {related[2]} →
      </button>}
      <p className="mt-4">{prompt}</p>
      <Link href={`/submit-story?prompt=${encodeURIComponent(prompt)}`} className="font-semibold text-primary underline">Share your story →</Link>
    </div>
  );
}
