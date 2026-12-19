"use client";

import { ExplorerPassport, StampReceipt, usePassport } from "../ExplorerPassport";

import { ArrowLeft, ArrowRight, Pause, Play, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { paintLens, paintSuitcase } from "./paintSuitcase";
import styles from "./StorySuitcase.module.css";

const stops = [
  ["Hội An", "Vietnam", "Lanterns on the river", "At dusk, the yellow shopfronts fade into the shadows. A lantern lights up, then another. Look down at the river and you’ll see a second town, its colours stretching and breaking with each stroke of a paddle.", "Can you find the boat passing under the bridge?"],
  ["Kyoto", "Japan", "A window full of spring", "From a train window, a flowering cherry tree is a brief flash of pink. Beneath its branches, friends spread picnic blankets and settle in for hours. The same spring afternoon moves at two different speeds.", "Watch the petals drift across the tracks."],
  ["Jaipur", "India", "A trail of little flames", "A cotton wick leans against the rim of a little clay lamp. As evening falls, a family lights the first diya and carries its flame to the next. Soon there’s a path of light from the doorstep to the street.", "Look for the kite above the market."],
  ["Giza", "Egypt", "Shadows on the sand", "The desert changes colour by the minute. From the foot of the pyramids the stone looks pale, almost white. Walk around to the shaded side and the same blocks turn a cool brown. A line of footprints leads over the ridge.", "Follow the camel across the dunes."],
  ["Venice", "Italy", "A street made of water", "A single oar dips into the canal. From a bridge you can watch the gondolier turn the blade at the end of each stroke to steer around a corner. For a moment the painted buildings seem to dance in the wake.", "Find the reflection beneath the gondola."],
  ["Maasai Mara", "Kenya", "First light on the grass", "The first shapes to emerge at dawn are the flat tops of the acacias. Then one of the smaller silhouettes moves. A giraffe stretches its neck into the branches as sunlight spills across the grass.", "Watch the sun rise behind the trees."],
];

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
          aria-label={`GeoFroggy opens a miniature ${place}, ${country}, inside a leather suitcase. ${detail}`}>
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
      </dialog>
    </section>
  );
}
