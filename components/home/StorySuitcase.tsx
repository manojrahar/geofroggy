"use client";

import { ExplorerPassport, StampReceipt, usePassport } from "../ExplorerPassport";

import { ArrowLeft, ArrowRight, Pause, Play, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { paintLens, paintSuitcase } from "./paintSuitcase";
import styles from "./StorySuitcase.module.css";

import { stops } from "@/lib/suitcaseStories";
import { StoryActions } from "../StoryActions";
export default function StorySuitcase() {
  const passport = usePassport();
  const canvas = useRef<HTMLCanvasElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [zoom, setZoom] = useState(false);
  const lens = useRef(false);
  const pinned = useRef(false);
  const point = useRef<number[] | null>(null);
  const target = useRef(0);
  const stopped = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [place, country, title, text, detail] = stops[index];

  useEffect(() => {
    if (index !== target.current || !zoom) {
      point.current = null;
      pinned.current = false;
    }
    lens.current = zoom;
    target.current = index;
    stopped.current = paused || reading;
    wake.current();
  }, [index, paused, reading, zoom]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) { setFailed(true); return; }
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const loadImages = () => ["kit", "places", "props"].map(name => {
      const img = new Image();
      img.src = "/suitcase/" + name + ".png";
      return img;
    });
    let images: HTMLImageElement[] = [];
    let ready = false, visible = false, disposed = false;
    let frame = 0, last = 0, time = 0, current = 0, opening = 0;
    let pixelWidth = 1120, amount = 0;
    function draw(now: number) {
      frame = 0;
      if (!ready || !visible || document.hidden || disposed) return;
      const still = media.matches || stopped.current;
      // Idle motion needs fewer frames than the opening and folding sequence.
      if (!still && last && opening === 1 && current === target.current && now-last < 32) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const delta = last && !still ? Math.min(65, now - last) : 0;
      last = now;
      time += delta;
      if (still) {
        if (media.matches || target.current !== current || opening < 1) {
          current = target.current;
          time = Math.max(time, 5000);
          opening = 1;
        }
      } else if (current !== target.current) {
        opening = Math.max(0, opening - delta / 1050);
        if (!opening) current = target.current;
      } else if (time > 1250) {
        opening = Math.min(1, opening + delta / 2300);
      }
      const width = pixelWidth;
      if (width && el.width !== width) {
        el.width = width;
        el.height = Math.round(width * 880 / 1120);
      }
      paintSuitcase(ctx!, images, current, time, opening);
      const show = lens.current && opening === 1 && current === target.current;
      amount = !show ? 0 : still ? 1 : Math.min(1, amount + delta / 320);
      if (amount) paintLens(ctx!, current, time, point.current, 1 - (1-amount)**3);
      if (!still) frame = requestAnimationFrame(draw);
    }
    const refresh = () => {
      cancelAnimationFrame(frame);
      last = 0;
      pixelWidth = Math.min(1800, Math.round(el.clientWidth * window.devicePixelRatio));
      setReduced(media.matches);
      if (ready && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    wake.current = refresh;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      refresh();
    }, { threshold: 0.25 });
    observer.observe(el);
    const resize = new ResizeObserver(refresh);
    resize.observe(el);
    media.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || disposed) return;
      loader.disconnect();
      images = loadImages();
      Promise.all(images.map(img => img.decode())).then(() => {
        if (!disposed) { ready = true; refresh(); }
      }).catch(() => { if (!disposed) setFailed(true); });
    }, { rootMargin: "1100px 0px" });
    loader.observe(el);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      loader.disconnect();
      resize.disconnect();
      media.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  function inspect(e: React.MouseEvent<HTMLCanvasElement>) {
    if (!zoom) return;
    const box = e.currentTarget.getBoundingClientRect();
    point.current = [
      Math.max(165, Math.min(915, (e.clientX-box.left)*1120/box.width)),
      Math.max(165, Math.min(638, (e.clientY-box.top)*880/box.height)),
    ];
    if (paused || reduced) wake.current();
  }

  useEffect(() => {
    const destination = new URLSearchParams(window.location.search).get("place");
    const stop = stops.findIndex(([city]) => city === destination);
    if (stop < 0) return;
    setIndex(stop);
    passport.collect(stops[stop][0]);
    dialog.current?.showModal();
    setReading(true);
  }, []);

  const change = (step: number) => setIndex(i => (i + step + stops.length) % stops.length);
  return (
    <section id="story-suitcase" aria-labelledby="suitcase-title" className={styles.section}>
      <div className={`${styles.inner} max-w-7xl mx-auto px-6 sm:px-10 lg:px-12`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} font-display text-secondary`}>Stories Beyond Borders</p>
          <h2 id="suitcase-title" className="font-display font-semibold text-[36px] sm:text-[44px] text-[#383838]">The Story Suitcase</h2>
          <p className={`${styles.tagline} font-prose`}>Unpack a place, one local story at a time.</p>
          <div aria-live="polite">
            <button className={`${styles.explore} font-display`} onClick={() => { passport.collect(place); dialog.current?.showModal(); setReading(true); }}>
              Explore {place} <ArrowRight />
            </button>
          </div>
          <div className={`${styles.controls} font-display`}>
            <button aria-label="Previous destination" onClick={() => change(-1)}><ArrowLeft size={19}/></button>
            <span>0{index + 1} / 0{stops.length}</span>
            <button aria-label="Next destination" onClick={() => change(1)}><ArrowRight size={19}/></button>
            {!reduced && !failed && <button aria-label={paused ? "Play suitcase animation" : "Pause suitcase animation"} onClick={() => setPaused(p => !p)}>
              {paused ? <Play size={15}/> : <Pause size={15}/>}
            </button>}
          </div>
          {!failed && <button className={`${styles.lens} font-display`} aria-pressed={zoom}
            onClick={() => {
              if (!zoom && canvas.current) {
                const box = canvas.current.getBoundingClientRect();
                if (box.top < 85 || box.bottom > window.innerHeight) {
                  canvas.current.scrollIntoView({ block: "center", behavior: reduced ? "instant" : "smooth" });
                }
              }
              setZoom(value => !value);
            }}>
            <Search size={17}/> Explorer’s lens
          </button>}
          {zoom && <p className={`${styles.tip} font-prose`}>Tap to magnify a spot. Tap again to resume tracking.</p>}
          <ExplorerPassport passport={passport} home/>
        </div>
        <canvas className={styles.scene} ref={canvas} width="1120" height="880" role="img"
          data-zoom={zoom}
          onPointerMove={e => {
            if (!zoom || pinned.current || e.pointerType === "touch") return;
            inspect(e);
          }}
          onClick={e => {
            if (!zoom) return;
            pinned.current = !pinned.current;
            if (pinned.current) return inspect(e);
            point.current = null;
            if (paused || reduced) wake.current();
          }}
          onPointerLeave={e => {
            if (!zoom || pinned.current || e.pointerType === "touch") return;
            point.current = null;
            if (paused || reduced) wake.current();
          }}
          aria-label={`A miniature ${place}, ${country}, inside a leather suitcase. ${detail}`}>
        </canvas>
        {failed && <p className={styles.fallback}>{country} · {title}</p>}
      </div>
      <dialog ref={dialog} className={`${styles.story} font-prose`} aria-labelledby="suitcase-story" onClose={() => setReading(false)}>
        <button aria-label="Close story" onClick={() => dialog.current?.close()}><X/></button>
        <p className={`${styles.eyebrow} font-display text-secondary`}>{place} · {country}</p>
        <h3 className="font-display" id="suitcase-story">{title}</h3>
        <p>{text}</p>
        <p className={styles.hint}>{detail}</p>
        {reading && <StampReceipt passport={passport} name={place}/>}
        <StoryActions title={title} place={country} href={`/?place=${encodeURIComponent(place)}#story-suitcase`}
          related={index === 0 ? stops[2] : index === 2 ? stops[0] : undefined}
          onRelated={() => {
            const next = index === 0 ? 2 : 0;
            setIndex(next);
            passport.collect(stops[next][0]);
            dialog.current?.scrollTo(0, 0);
          }} />
      </dialog>
    </section>
  );
}
