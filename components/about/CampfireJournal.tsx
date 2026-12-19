"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Moon, Pause, Play, Sun } from "lucide-react";
import SpiralDiaryCard from "../SpiralDiaryCard";
import styles from "./CampfireJournal.module.css";

const prompts = [
  ["A sound from home", "Close your eyes and picture your street at dusk. What’s the first sound you hear? Tell us who makes it and what you know is about to happen."],
  ["A recipe without measurements", "Think of someone who cooks by feel. How do they know when the dough is ready or the spices have toasted just enough? Write down the part a recipe would miss."],
  ["The long way back", "Imagine taking a visitor home by the longest route. Where would you stop along the way, and whose story would you tell there?"],
];

// Each stroke is a chain of stars in the clear sky above the tent.
const constellations = [
  ["10,44 19,29 19,14 32,5 45,10 50,19 70,19 75,10 88,5 101,14 101,29 110,44 102,59 81,69 39,69 18,59 10,44", "32,22", "88,22", "36,44 47,51 60,53 73,51 84,44"],
  ["37,51 37,17 92,5 92,45 82,41 70,45 66,55 76,60 87,56 92,45", "37,51 26,48 15,54 13,63 22,68 33,63 37,51", "37,27 92,15"],
  ["12,35 108,35 98,55 80,67 40,67 22,55 12,35", "26,35 37,25 54,21 66,21 83,25 94,35", "52,21 52,12 68,12 68,21", "28,20 23,13 29,4", "91,20 86,13 92,4"],
  ["7,63 37,19 57,46 82,10 114,63 7,63", "25,37 36,33 43,38 48,34", "67,32 78,28 86,34 94,30", "57,46 69,63"],
];

function JournalStars({ page }: { page: number }) {
  const strokes = constellations[page];
  const stars = Array.from(new Set(strokes.flatMap(line => line.split(" "))));
  return (
    <svg className={styles.stars} viewBox="0 0 120 76" aria-hidden="true">
      {strokes.map((points, i) => (
        <polyline key={points} points={points} pathLength="1" fill="none" stroke="#c3ebff" strokeWidth="1.2"
          style={{ animationDelay: i * .2 + "s" }} />
      ))}
      {stars.map((point, i) => {
        const [x, y] = point.split(",");
        return <path key={point} transform={`translate(${x} ${y})`} fill="#fff5bd"
          d="M0 -4L1 -1 3.5 0 1 1 0 4 -1 1 -3.5 0 -1 -1Z"
          style={{ animationDelay: i * .05 + "s" }} />;
      })}
    </svg>
  );
}

export default function CampfireJournal({ children }: {children: ReactNode}) {
  const [night, setNight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState(0);
  const total = prompts.length + 1;
  const turn = (step: number) => setPage(i => (i + step + total) % total);
  const light = night ? "Return to dusk" : "Light up the stars";
  return (
    <div id="campfire" className={styles.camp} data-night={night} data-paused={paused}>
      <div className={styles.scene}>
        <div className={styles.sky} aria-hidden="true">
          {Array.from({length: 36}, (_,i) => <i key={i} style={{left:(i*37%98)+"%",top:(i*23%65)+"%",animationDelay:-i*.32+"s"}}/>)}
          <span className={styles.meteor}/>
        </div>
        <svg className={styles.art} viewBox="0 -50 1536 1074" role="img" aria-label="GeoFroggy reads a journal beside a campfire and a lantern-lit tent">
          <defs>
            <image id="camp-art" href="/explorer/campsite.png" width="1536" height="1024"/>
            <clipPath id="camp-body"><path d="M0 0H845V354L980 382 1060 393 1190 390 1240 352H1536V1024H0Z"/></clipPath>
            <clipPath id="camp-head"><path d="M846 0H1450V351H1269Q1178 465 1002 403L968 364H846Z"/></clipPath>
            <radialGradient id="firelight"><stop stopColor="#ffda62" stopOpacity=".75"/><stop offset="1" stopColor="#ffa021" stopOpacity="0"/></radialGradient>
            <linearGradient id="paper"><stop stopColor="#fffdf5"/><stop offset="1" stopColor="#efce98"/></linearGradient>
          </defs>
          <use href="#camp-art" clipPath="url(#camp-body)"/>
          <g className={styles.reader}><use href="#camp-art" clipPath="url(#camp-head)"/></g>
          <g className={styles.heat}>
            <circle cx="637" cy="711" r="236" fill="url(#firelight)"/>
            <path fill="#fff6af" opacity=".7" d="M594 732Q570 706 624 668Q646 651 633 623Q688 662 653 708L631 725Z"/>
          </g>
          <circle className={styles.lamp} cx="372" cy="679" r="144" fill="url(#firelight)"/>
          {Array.from({length:12},(_,i)=><circle key={i} className={styles.ember} cx={568+(i*47)%132} cy={696+i*4} r={3+i%4} fill="#ffea90" style={{animationDelay:-i*.31+"s",animationDuration:2+i%3+"s"}}/>)}
          {[ [90,460],[414,125],[811,441],[1456,473],[765,653],[221,265] ].map(([cx,cy],i)=>
            <g key={cx} className={styles.firefly} style={{animationDelay:-i*1.37+"s"}}>
              <circle cx={cx} cy={cy} r="25" fill="url(#firelight)"/><circle cx={cx} cy={cy} r="6" fill="#ffffba"/>
            </g>)}
          <g key={page} className={styles.leaf}>
            <path fill="url(#paper)" d="M1033 524Q1080 457 1228 447L1201 375Q1089 389 1033 524Z"/>
          </g>
        </svg>
        {night && <JournalStars key={page} page={page} />}
        <button className={styles.lantern} aria-label="Toggle lantern" aria-pressed={night} title={light} onClick={()=>setNight(!night)}/>
        <div className={styles.tools}>
          <button onClick={()=>setNight(!night)}>{night?<Sun size={16}/>:<Moon size={16}/>}{light}</button>
          <button className="motion-reduce:hidden" aria-label={paused?"Resume campfire":"Pause campfire"} onClick={()=>setPaused(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
        </div>
      </div>
      <div className={styles.journal}>
        <SpiralDiaryCard ringCount={9} bodyClassName="px-5 sm:px-8 pt-11 pb-6">
          <div className="flex h-full flex-col justify-between gap-5">
            <div aria-live="polite" className={styles.pages}>
              <div key={page} className={styles.page}>
                {page===0 ? children : <>
                  <h3 className="font-display text-primary text-2xl font-semibold">{prompts[page-1][0]}</h3>
                  <p className="font-prose text-[17px] text-[#4B4B4B] leading-7 my-4">{prompts[page-1][1]}</p>
                  <Link href="/submit-story" className="font-display text-primary font-semibold underline underline-offset-4">Share your story</Link>
                </>}
              </div>
            </div>
            <div className={styles.navigation}>
              <button aria-label="Previous journal page" onClick={()=>turn(-1)}><ArrowLeft size={19}/></button>
              <span>Campfire journal · {page+1} / {total}</span>
              <button aria-label="Next journal page" onClick={()=>turn(1)}><ArrowRight size={19}/></button>
            </div>
          </div>
        </SpiralDiaryCard>
      </div>
    </div>
  );
}
