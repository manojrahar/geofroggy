"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { readMemories, type Memory } from "./StoryActions";
import { useCountryPassport } from "./explore/useCountryPassport";
import { trail, trailHref, type TrailStop } from "@/lib/storyTrail";
import { countriesData } from "@/lib/countriesData";
import { ArrowRight, Camera, Check, Flame, Flower2, Globe2, Leaf, Mic, Palette, Pyramid, Sailboat, Scissors, Trees, Utensils, X } from "lucide-react";
import styles from "./ExplorerPassport.module.css";

const places = [
  { name: "Hội An", icon: Sailboat }, { name: "Kyoto", icon: Flower2 },
  { name: "Jaipur", icon: Flame }, { name: "Giza", icon: Pyramid },
  { name: "Venice", icon: Palette }, { name: "Maasai Mara", icon: Trees },
];
const people = [
  { name: "Diego Rojas", icon: Scissors }, { name: "Adam Watts", icon: Camera },
  { name: "Luca Romano", icon: Utensils }, { name: "Zanele Khoza", icon: Mic },
  { name: "Anaya Patel", icon: Leaf },
];
const stamps = [...places, ...people];
const key = "geofroggy.passport.";
function readStamps() {
  return stamps.filter(({ name }) => localStorage.getItem(key + name) === "1").map(s => s.name);
}

export function usePassport() {
  const [earned, setEarned] = useState<string[]>([]);
  const [recent, setRecent] = useState("");
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function sync() {
      try { setEarned(readStamps()); } catch { setTemporary(true); }
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function collect(name: string) {
    if (earned.includes(name)) { setRecent(""); return; }
    setRecent(name);
    setEarned(prev => [...prev, name]);
    try { localStorage.setItem(key + name, "1"); } catch { setTemporary(true); }
  }
  return { earned, recent, temporary, collect };
}

type Passport = ReturnType<typeof usePassport>;
export function StampReceipt({ passport, name }: { passport: Passport; name: string }) {
  const Icon = stamps.find(s => s.name === name)?.icon ?? Globe2;
  const fresh = passport.recent === name;
  return <div className={styles.receipt} role="status">
    <span className={fresh ? styles.ink : ""}><Icon size={23}/></span>
    <div>{fresh ? "Passport stamped!" : "Stamp collected"}<small>{name} · {passport.earned.length} of {stamps.length}</small></div>
  </div>;
}

export function ExplorerPassport({ passport, home = false }: { passport: Passport; home?: boolean }) {
  const book = useRef<HTMLDialogElement>(null);
  const count = passport.earned.length;
  const { passport: countries } = useCountryPassport();
  const [last, setLast] = useState<TrailStop>();
  const [memories, setMemories] = useState<Memory[]>([]);
  const explored = countriesData.filter(country => countries[country.slug]);
  function openBook() {
    setMemories(readMemories());
    try {
      const id = localStorage.getItem("geofroggy.lastTrailStory");
      setLast(trail.find(stop => stop.id === id));
    } catch {
      setLast(undefined);
    }
    book.current?.showModal();
  }
  return <>
    <button type="button" aria-haspopup="dialog" onClick={openBook} className={styles.trigger}>
      <span>My explorer passport<small>{count} of {stamps.length} stamps · {explored.length} of {countriesData.length} countries explored</small></span>
      <ArrowRight size={17}/>
    </button>
    <dialog ref={book} aria-labelledby="passport-title" className={styles.book}>
      <button type="button" className={styles.close} aria-label="Close passport" onClick={()=>book.current?.close()}><X size={20}/></button>
      <header><div><h3 id="passport-title">My explorer passport</h3>
        <p>{count === stamps.length ? "All 11 stamps collected!" : `${count} of ${stamps.length} stamps collected`}</p></div>
      </header>
      {last && (
        <section className="px-6 py-5 bg-[#eff7e6]">
          <h4>Continue Reading</h4>
          <a className="block mt-2 underline underline-offset-4" href={trailHref(last)} onClick={() => book.current?.close()}>
            {last.name} · {last.title} →
          </a>
          {trail[trail.indexOf(last) + 1] && (
            <a className="block mt-3 text-sm" href={trailHref(trail[trail.indexOf(last) + 1])} onClick={() => book.current?.close()}>
              Next story · {trail[trail.indexOf(last) + 1].name} →
            </a>
          )}
        </section>
      )}
      {memories.length > 0 && (
        <section className="px-6 py-5">
          <h4>Saved memories</h4>
          {memories.map(memory => (
            <a key={memory.href} href={memory.href} className="block border-b border-primary/15 py-3"
              onClick={() => book.current?.close()}>
              {memory.title} · {memory.place} →
              <p className="break-words">{memory.note}</p>
            </a>
          ))}
        </section>
      )}
      {(home || explored.length > 0) && (
        <section className="px-6 py-4">
          <h4>Countries explored · {explored.length} of {countriesData.length}</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {countriesData.map(country => (
              <Link key={country.slug} href={`/explore/${country.slug}`} className={`rounded-full px-3 py-1.5 text-sm ${countries[country.slug] ? "bg-[#e1f2cb] text-[#365d20]" : "border border-[#b9cbd2] bg-white"}`}
                onClick={() => book.current?.close()}>
                {country.name} {countries[country.slug] && (
                  <span>{countries[country.slug] === "stamped" ? "✓ Stamped" : "✓ Viewed"}</span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className={styles.spread}>
        {[places,people].map((entries,i)=><section key={i}>
          <h4>{i ? "The Story Tree" : "The Story Suitcase"}</h4>
          <p>{i ? "Select a portrait to meet a contributor." : "Open a destination story to earn a stamp."}</p>
          <ul>{entries.map(({name,icon:Icon})=>{
            const done = passport.earned.includes(name);
            return <li key={name} data-earned={done}>
              <span><Icon size={25}/>{done && <Check size={15}/>}</span>
              {name}<span className="sr-only">{done ? " collected" : " not collected"}</span>
            </li>;
          })}</ul>
        </section>)}
      </div>
      <footer>
        <p>{passport.temporary ? "Progress is temporary on this page." : "Progress saved in this browser."}</p>
        <Link href={home ? "/about#story-tree" : "/#story-suitcase"} onClick={()=>book.current?.close()}>
          {home ? "Visit the Story Tree" : "Open the Story Suitcase"} <ArrowRight size={17}/>
        </Link>
      </footer>
    </dialog>
  </>;
}
