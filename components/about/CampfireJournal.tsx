"use client";

import { type ReactNode } from "react";
import Link from "next/link";

const prompts = [
  ["A sound from home", "Close your eyes and picture your street at dusk. What’s the first sound you hear? Tell us who makes it and what you know is about to happen."],
  ["A recipe without measurements", "Think of someone who cooks by feel. How do they know when the dough is ready or the spices have toasted just enough? Write down the part a recipe would miss."],
  ["The long way back", "Imagine taking a visitor home by the longest route. Where would you stop along the way, and whose story would you tell there?"],
];

// Each stroke is a chain of stars in the clear sky above the tent.
export default function CampfireJournal({ children }: {children: ReactNode}) {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <blockquote>{children}</blockquote>
      <details className="mt-6 border-t pt-5">
        <summary className="cursor-pointer font-semibold text-[#175883]">Ideas for your own story</summary>
        {prompts.map(([title, prompt]) => (
          <div key={title} className="mt-5">
            <h3 className="font-semibold">{title}</h3>
            <p className="font-prose leading-7">{prompt}</p>
          </div>
        ))}
        <Link href="/submit-story" className="inline-block mt-5 font-semibold text-[#175883]">Share your story →</Link>
      </details>
    </div>
  );
}
