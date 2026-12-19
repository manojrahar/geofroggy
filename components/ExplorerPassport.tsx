"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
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

function Officer() {
  const id = useId().replace(/:/g,"");
  return (
    <svg className={styles.officer} viewBox="0 0 1312 1199" aria-hidden="true">
      <defs>
        <image id={id+"-officer"} href="/explorer/passport.png" width="1312" height="1199"/>
        <clipPath id={id+"-hand"}><path d="M274 469H520L619 552V680L556 713L606 877Q485 988 294 900L302 780L353 762L276 728Z"/></clipPath>
        <clipPath id={id+"-body"}><path fillRule="evenodd" clipRule="evenodd" d="M0 0H1312V1199H0ZM280 490H505L567 544V690L554 701L590 880Q477 978 302 891L310 783L367 757L280 731Z"/></clipPath>
      </defs>
      <use href={"#"+id+"-officer"} clipPath={"url(#"+id+"-body)"}/>
      <path fill="#f4dfba" d="M313 768L561 797L578 888Q459 954 309 895Z"/>
      <g className={styles.arm}><use href={"#"+id+"-officer"} clipPath={"url(#"+id+"-hand)"}/></g>
    </svg>
  );
}

type Passport = ReturnType<typeof usePassport>;
export function StampReceipt({ passport, name }: { passport: Passport; name: string }) {
  const Icon = stamps.find(s => s.name === name)?.icon ?? Globe2;
  const fresh = passport.recent === name;
  return <div className={styles.receipt} role="status">
    {fresh && <Officer/>}
    <span className={fresh ? styles.ink : ""}><Icon size={23}/></span>
    <div>{fresh ? "Passport stamped!" : "Stamp collected"}<small>{name} · {passport.earned.length} of {stamps.length}</small></div>
  </div>;
}

export function ExplorerPassport({ passport, home = false }: { passport: Passport; home?: boolean }) {
  const book = useRef<HTMLDialogElement>(null);
  const count = passport.earned.length;
  return <>
    <button type="button" aria-haspopup="dialog" onClick={()=>book.current?.showModal()} className={styles.trigger}>
      <Officer/>
      <span>My explorer passport<small>{count} of {stamps.length} stamps</small></span>
      <ArrowRight size={17}/>
    </button>
    <dialog ref={book} aria-labelledby="passport-title" className={styles.book}>
      <button type="button" className={styles.close} aria-label="Close passport" onClick={()=>book.current?.close()}><X size={20}/></button>
      <header><Officer/><div><h3 id="passport-title">My explorer passport</h3>
        <p>{count === stamps.length ? "All 11 stamps collected!" : `${count} of ${stamps.length} stamps collected`}</p></div>
      </header>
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
