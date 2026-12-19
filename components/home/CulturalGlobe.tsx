"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import styles from "./CulturalGlobe.module.css";

const scenes = [
  { country: "Finland", label: "Lapland", sky: "#103458", weather: "Snow falls beneath the northern lights", crop: "" },
  { country: "Japan", label: "Kyoto", sky: "#ace2ff", weather: "Cherry blossoms drift past the pagoda", crop: "578 86 558 333" },
  { country: "India", label: "Jaipur", sky: "#244470", weather: "Golden lights float above the market", crop: "4 492 560 348" },
  { country: "Italy", label: "Venice", sky: "#82bbdc", weather: "Rain falls across the canal", crop: "5 970 558 306" },
  { country: "Kenya", label: "Maasai Mara", sky: "#ffce85", weather: "Birds cross the savannah at sunset", crop: "580 958 556 318" },
];

function Lapland() {
  return <>
    <path className={styles.aurora} fill="url(#northern-light)" d="M60 30H1040V358Q810 97 597 284T60 328Z"/>
    <circle cx="700" cy="187" r="62" fill="#fffcda"/>
    <path fill="#c3deec" d="M80 500L348 260 451 380 587 228 811 441 949 290 1020 730H80Z"/>
    <path fill="#7ba2ba" d="M348 260L310 439 450 382ZM587 228L516 459 800 431Z"/>
    <path fill="#effaff" d="M62 460Q363 372 544 515T1042 427V780H62Z"/>
    {Array.from({length:21},(_,i)=><use key={i} href="#snow-pine" transform={`translate(${140+i*41} ${483+Math.sin(i)*22}) scale(${.46+(i*17%9)/18})`}/>)}
    <g transform="translate(386 432)">
      <path fill="#843f23" d="M0 70L102 5 294 27V158H0Z"/>
      <path stroke="#512c20" strokeWidth="9" d="M200 93V159M0 112H294M0 136H294"/>
      <path fill="#352d34" d="M-29 92L96 -12H225L321 92H197L96 24 0 105Z"/>
      <path fill="white" d="M-35 85L93 -25H231L325 77H191L96 6 -14 96Z"/>
      <path fill="#422f2a" d="M76 78H125V158H76Z"/>
      {[17,143,222].map(x=><g key={x} transform={`translate(${x} 103)`}><rect width="39" height="34" fill="#ffcf56"/><path stroke="#784a29" strokeWidth="4" d="M19 0V34M0 17H39"/></g>)}
    </g>
    <path fill="#d2e9f8" d="M100 566Q260 508 504 600Q675 555 1010 570V785H100Z"/>
    <path fill="#f6fbff" d="M400 740Q640 685 481 586Q710 684 615 748Z"/>
    <use href="#snow-pine" transform="translate(293 672) scale(1.65)"/>
    <use href="#snow-pine" transform="translate(779 655) scale(1.28)"/>
  </>;
}

export default function CulturalGlobe() {
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const start = useRef<number | null>(null);
  const swipe = useRef(0);
  const scene = scenes[index];
  const change = (step:number) => setIndex(i=>(i+step+scenes.length)%scenes.length);
  return <section id="cultural-globe" aria-labelledby="globe-heading" className="relative z-[31] scroll-mt-24 bg-[#f8fbff]">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 sm:px-10 lg:grid-cols-[56%_1fr] lg:px-12 lg:py-20">
      <button type="button" className={styles.globe} data-paused={paused} aria-label="Turn the snow globe to the next destination"
        onPointerDown={e=>{start.current=e.clientX;swipe.current=0;e.currentTarget.setPointerCapture(e.pointerId);}}
        onPointerUp={e=>{
          const dx=e.clientX-(start.current??e.clientX);
          start.current=null;
          if(Math.abs(dx)>32){swipe.current=dx;change(dx<0?1:-1);}
        }}
        onPointerCancel={()=>{start.current=null;swipe.current=0;}}
        onClick={e=>{if(!e.detail || !swipe.current)change(1);swipe.current=0;}}
        onKeyDown={e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();change(e.key==="ArrowRight"?1:-1);}}}>
        <svg viewBox="74 0 1430 1024" aria-hidden="true">
          <defs>
            <image id="globe-art" href="/explorer/snow-globe.png" width="1536" height="1024"/>
            <clipPath id="globe-body">
              <path d="M0 0H1018V433L1102 479L1160 472L1225 505L1320 484H1536V1024H0Z"/>
            </clipPath>
            <clipPath id="globe-head">
              <path d="M1022 84H1480V505L1360 504L1341 486Q1260 598 1143 500L1100 464H1022Z"/>
            </clipPath>
            <clipPath id="globe-landscape"><rect x="94" y="172" width="912" height="580"/></clipPath>
            <clipPath id="globe-glass"><path d="M278 717A397 397 0 1 1 815 717Q547 750 278 717Z"/></clipPath>
            <linearGradient id="northern-light" x2=".3" y2="1"><stop stopColor="#175883" stopOpacity="0"/><stop offset=".74" stopColor="#59edbd" stopOpacity=".75"/><stop offset="1" stopColor="#91e8fa" stopOpacity=".07"/></linearGradient>
            <radialGradient id="glass-shade" cx=".47" cy=".45" r=".55"><stop offset=".6" stopColor="white" stopOpacity="0"/><stop offset=".88" stopColor="#175883" stopOpacity=".19"/><stop offset="1" stopColor="white" stopOpacity=".7"/></radialGradient>
            <g id="snow-pine"><path d="M-7 -84H7V23H-7Z" fill="#17495b"/>
              {[0,1,2].map(i=><g key={i} transform={`translate(0 ${-47*i}) scale(${1-i*.18})`}><path fill="#17495b" d="M-62 0L0 -104 62 0Z"/><path fill="white" d="M-54 -18L0 -110 54 -18 13 -40 0 -28 -9 -42Z"/></g>)}
            </g>
          </defs>
          <ellipse cx="826" cy="956" rx="659" ry="54" fill="#175883" opacity=".08"/>
          <use href="#globe-art" clipPath="url(#globe-body)"/>
          <g key={scene.country} className={styles.nod}>
            <g className={styles.look}><use href="#globe-art" clipPath="url(#globe-head)"/></g>
          </g>
          <g clipPath="url(#globe-glass)">
            <rect width="1030" height="790" fill={scene.sky}/>
            <g key={index} className={styles.world}>
              {index===0 ? <Lapland/> : <>
                <circle cx="673" cy="205" r="80" fill="#ffefb8"/>
                <g clipPath="url(#globe-landscape)"><svg x="94" y="171" width="912" height="582" viewBox={scene.crop} preserveAspectRatio="none">
                  <image href="/suitcase/places.png" width="1145" height="1374"/>
                </svg></g>
              </>}
              {Array.from({length:index===4?6:64},(_,i)=><g key={i} transform={`translate(${165+(i*173)%772} ${index===4?212+i*20:(i*83)%730})`}>
                {index===4 ? <path className={styles.bird} style={{animationDelay:-i+"s"}} d="M-20 0Q-8 -9 0 2Q10 -10 20 0" fill="none" stroke="#17354a" strokeWidth="5"/> :
                <ellipse className={styles.drop} fill={["white","#ffb6d1","#ffe192","#e0f6ff"][index]} rx={[5,9,5,2][index]} ry={[5,5,5,17][index]}
                  style={{animationDelay:-i*.73+"s",animationDirection:index===2?"reverse":"normal",animationDuration:(index===3?1.4:5+i%5)+"s"}}/>}
              </g>)}
            </g>
            <rect width="1090" height="820" fill="url(#glass-shade)"/>
            <path d="M218 305Q283 113 495 83" fill="none" stroke="white" strokeWidth="32" strokeLinecap="round" opacity=".38"/>
          </g>
        </svg>
      </button>
      <div className="text-center lg:text-left">
        <p className="font-display text-secondary text-[24px] font-medium">Around the globe</p>
        <h2 className="font-display text-[36px] sm:text-[44px] font-semibold leading-tight text-[#383838]" id="globe-heading">The Cultural Snow Globe</h2>
        <p className="font-prose mt-4 text-[#4B4B4B] text-[17px]">Tap or swipe the globe to discover a new place.</p>
        <div aria-live="polite" className="my-5">
          <h3 className="font-display text-primary text-[24px] font-semibold">{scene.label}, {scene.country}</h3>
          <p className="font-prose text-[#4B4B4B]">{scene.weather}.</p>
        </div>
        <div className={styles.controls}>
          <button aria-label="Previous globe destination" onClick={()=>change(-1)}><ArrowLeft size={18}/></button>
          <span>{index+1} / {scenes.length}</span>
          <button aria-label="Next globe destination" onClick={()=>change(1)}><ArrowRight size={18}/></button>
          <button aria-label={paused?"Resume globe":"Pause globe"} onClick={()=>setPaused(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
        </div>
        <Link href={`/explore/${scene.country.toLowerCase()}`} className="btn-theme">Explore {scene.country} <ArrowRight size={18}/></Link>
      </div>
    </div>
  </section>;
}
