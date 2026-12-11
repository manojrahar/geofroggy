import { useId } from "react";

// Isolate the original travel poster silhouette. Pivot the pole inside the hand.
export default function JapanExplorer() {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" viewBox="0 0 582 734" className="japan-guide">
      <defs>
        <image id={id} href="/explorer/flag.png" width="582" height="734" />
        <clipPath id={id + "body"}>
          <path d="M109 134Q117 39 216 16Q282 30 307 93C365 91 370 121 313 164Q349 221 298 257Q329 264 331 300L344 350Q364 355 382 325Q371 318 381 292Q372 271 395 275L407 280Q436 273 431 313L423 333L403 336L387 411L380 411L389 349Q359 399 320 386L311 426Q326 451 324 492L315 501L324 578L304 584L291 690L327 733H229L247 711L259 589L234 587L220 544L200 591L181 590L155 702L164 734H119L132 703L148 587L133 581L141 529Q56 537 52 453L61 358C27 347 31 273 62 264L116 257L97 220Q-9 199 109 134Z" />
        </clipPath>
        <clipPath id={id + "flag"}>
          <path d="M406 279L431 133A10 10 0 1 1 443 136Q470 135 502 159Q533 176 566 173Q541 214 550 259Q513 257 483 238Q449 225 426 230L417 280Z" />
        </clipPath>
      </defs>
      <use href={"#" + id} clipPath={`url(#${id}body)`} />
      <g className="japan-pole">
        <use href={"#" + id} clipPath={`url(#${id}flag)`} />
      </g>
    </svg>
  );
}
