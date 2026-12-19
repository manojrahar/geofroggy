"use client";

import { ExplorerPassport, StampReceipt, usePassport } from "../ExplorerPassport";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCcw, X } from "lucide-react";
import styles from "./StoryTree.module.css";

const profiles = [
  { name: "Diego Rojas", image: "contributor4", topic: "Oaxaca Weavers", region: "Mexico", bio: "Diego documents Indigenous Zapotec and Mixtec weaving traditions in southern Mexico.", x: 12, y: 33, tilt: -9 },
  { name: "Adam Watts", image: "contributor1", topic: "Colors of Kano", region: "Nigeria", bio: "Adam uses documentary photography to record the work of craftspeople across West Africa.", x: 31, y: 21, tilt: 5 },
  { name: "Luca Romano", image: "contributor2", topic: "Mediterranean Roots", region: "Italy", bio: "Luca explores the recipes families pass down and the seasonal food traditions of coastal Italy.", x: 49, y: 29, tilt: 9 },
  { name: "Zanele Khoza", image: "faces1", topic: "Oral Heritage", region: "Kenya", bio: "Zanele curates recordings of oral histories from communities across southern Africa.", x: 20, y: 58, tilt: 6 },
  { name: "Anaya Patel", image: "contributor3", topic: "Diwali Jaipur", region: "India", bio: "Anaya writes about regional festivals, folk traditions and the people keeping local crafts alive.", x: 44, y: 56, tilt: -7 },
];

export default function StoryTree() {
  const passport = usePassport();
  const stage = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(profiles[0]);
  const [play, setPlay] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .35) {
        setPlay(1);
        observer.disconnect();
      }
    }, { threshold: .35 });
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story-tree" aria-labelledby="tree-title" className="scroll-mt-24 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-12 lg:py-20 grid lg:grid-cols-[32%_68%] items-center gap-y-8">
        <div className="text-center lg:text-left">
          <p className="font-display font-medium text-[28px] text-secondary">Our Community</p>
          <h2 id="tree-title" className="font-display font-semibold text-[36px] lg:text-[42px] text-[#383838] leading-tight">The Magical Story Tree</h2>
          <Image src="/website-images/moreimages/Vector-4.png" alt="" width={212} height={14} className="mt-3 mx-auto lg:ml-0"/>
          <p className="font-prose text-[17px] text-[#4B4B4B] leading-8 my-6">Every story takes root somewhere. Pick a portrait to meet the people helping our community grow.</p>
          <Link className="btn-theme" href="/contributors">Meet our contributors <ArrowRight size={19}/></Link>
          <div><ExplorerPassport passport={passport}/></div>
        </div>
        <div ref={stage} className={styles.stage}>
          <div key={play} className={play ? styles.play : styles.wait}>
            <svg viewBox="0 0 1536 1024" role="img" aria-label="GeoFroggy waters a flowering tree of community portraits">
              <defs>
                <image id="tree-art" href="/explorer/story-tree.png" width="1536" height="1024"/>
                <clipPath id="tree-crown"><path d="M0 0H985V559H883V1024H0Z"/></clipPath>
                <clipPath id="tree-legs"><path d="M1260 686L1450 661 1536 740V1024H1010V780H1199Z"/></clipPath>
                <clipPath id="tree-pour"><path d="M990 130H1536V663L1460 675 1350 721 1238 686 1210 770H883V565H990Z"/></clipPath>
              </defs>
              <ellipse cx="1305" cy="925" rx="213" ry="27" fill="#175883" opacity=".09"/>
              <g className={styles.sprout} fill="#8ac63c">
                <ellipse cx="670" cy="928" rx="80" ry="13" fill="#8ac63c"/>
                <ellipse cx="670" cy="926" rx="42" ry="6" fill="#43731b"/>
                <path d="M670 927Q660 824 594 836Q589 904 670 893Q706 875 738 801Q654 802 663 884Z"/>
                <path d="M670 929Q667 868 695 844" stroke="#43731b" strokeWidth="7" fill="none"/>
              </g>
              <g className={styles.grow}><use href="#tree-art" clipPath="url(#tree-crown)"/></g>
              <use href="#tree-art" clipPath="url(#tree-legs)"/>
              <g className={styles.pour}><use href="#tree-art" clipPath="url(#tree-pour)"/></g>
              <g className={styles.water}>
                {[0,1,2,3,4].map(i => <path key={i} d={`M${896+i*5} ${680+i*11} q${-130+i*18} 0 ${-245+i*35} ${200-i*9}`} fill="none" stroke="#175883" strokeWidth="6" strokeLinecap="round" strokeDasharray="10 23" opacity=".63" style={{animationDelay: `-${i*.071}s`}}/>)}
              </g>
              {[ [120,325],[340,198],[592,84],[764,380],[482,454] ].map(([x,y],i) =>
                <g key={x} transform={`translate(${x} ${y})`}><g className={styles.flower} style={{animationDelay:`${2.5+i*.14}s`}}>
                  {[0,72,144,216,288].map(a=><ellipse key={a} cy="-12" rx="8" ry="14" fill="white" transform={`rotate(${a})`}/>)}
                  <circle r="7" fill="#8ac63c"/>
                </g></g>)}
              {[0,1].map(i => <g key={i} transform={i ? "translate(1020 380)" : "translate(85 240)"}>
                <g className={styles.fly} style={{animationDelay:i ? "2.7s":"2s"}}>
                  <g className={styles.wings} fill={i ? "#175883":"#8ac63c"} stroke="#175883" strokeWidth="2">
                    <path d="M0 0C-65-80-54 2-22 3C-42 24-4 39 0 0M0 0C65-80 54 2 22 3C42 24 4 39 0 0"/>
                  </g>
                </g>
              </g>)}
            </svg>
            {profiles.map((p,i) => <button key={p.name} className={styles.photo} aria-label={`Meet ${p.name}`} aria-haspopup="dialog"
              style={{left:p.x+"%",top:p.y+"%",rotate:p.tilt+"deg",animationDelay:`${2.6+i*.2}s`}}
              onClick={()=>{passport.collect(p.name); setReading(true); setActive(p);modal.current?.showModal();}}>
              <Image src={`/website-images/${p.image}.png`} alt="" width={110} height={110}/>
            </button>)}
          </div>
          <button aria-label="Replay tree growth" title="Replay tree growth" onClick={()=>setPlay(n=>n+1)}
            className="absolute bottom-0 right-[29%] motion-reduce:hidden text-primary bg-white rounded-full p-3 shadow-sm border border-primary/20 hover:bg-[#f8fbff]"><RotateCcw size={18}/></button>
        </div>
      </div>
      <dialog onClose={()=>setReading(false)} ref={modal} aria-labelledby="tree-person" className="m-auto w-[90%] max-w-md p-8 rounded-3xl backdrop:bg-primary/40 text-center">
        <button aria-label="Close profile" className="absolute top-4 right-4 text-primary p-2" onClick={()=>modal.current?.close()}><X/></button>
        <Image src={`/website-images/${active.image}.png`} alt="" width={112} height={112} className="mx-auto rounded-full aspect-square object-cover"/>
        <h3 id="tree-person" className="font-display text-3xl font-semibold mt-4">{active.name}</h3>
        <p className="font-display text-primary text-xl">{active.topic}</p>
        <p className="font-prose my-5 text-[#4B4B4B]">{active.bio}</p>
        <Link className="btn-theme" href={`/explore/${active.region.toLowerCase()}`}>Explore {active.region}</Link>
        {reading && <StampReceipt passport={passport} name={active.name}/>}
      </dialog>
    </section>
  );
}
