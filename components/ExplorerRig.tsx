import { useId } from "react";

// Coordinates are local to one 418px cell of the /explorer/poses.png sheet.
// Uses intact 3D-rendered limbs & upper/lower waist pivots (never flat vector tubes)
// so every explorer remains seamlessly shaded while actively animated.
export default function ExplorerRig({ pose }: { pose: number }) {
  const uid = "rig" + useId().replace(/:/g, "");
  const src = "#" + uid;
  const cellX = -418 * (pose % 3);
  const cellY = -418 * Math.floor(pose / 3);

  return (
    <svg
      viewBox="0 0 418 414"
      className={`explorer-rig pose-${pose}`}
      overflow="visible"
    >
      <defs>
        <image id={uid} href="/explorer/poses.png" width="1254" height="1254" />
        <clipPath id={uid + "cell"}>
          <rect x="0" y="0" width="418" height="414" />
        </clipPath>
        <radialGradient id={uid + "sea"} cx=".62" cy=".29" r=".72">
          <stop stopColor="#79d5ff" />
          <stop offset=".6" stopColor="#258acb" />
          <stop offset="1" stopColor="#063c70" />
        </radialGradient>
        <radialGradient id={uid + "shade"} cx=".58" cy=".35" r=".65">
          <stop stopColor="white" stopOpacity=".24" />
          <stop offset=".63" stopOpacity="0" />
          <stop offset="1" stopColor="#081a31" stopOpacity=".55" />
        </radialGradient>
      </defs>

      {/* Pose 0 (Waving): intact body + sleeve cuff overlaps shoulder pivot of real 3D waving arm */}
      {pose === 0 && (
        <>
          <clipPath id={uid + "wave-arm"}>
            <path d="M278 164L295 144L289 99L322 77L386 98L374 166L282 194Z" />
          </clipPath>
          <g className="rig-wave" clipPath={`url(#${uid}wave-arm)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <clipPath id={uid + "wave-body"}>
            <path d="M0 0H320V110L294 148L302 182L292 213V345H370V414H0Z" />
          </clipPath>
          <g clipPath={`url(#${uid}wave-body)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
        </>
      )}

      {/* Pose 1 (Writing in Journal): crossed legs grounded, upper body rocks gently, live ink lines draw */}
      {pose === 1 && (
        <>
          <clipPath id={uid + "write-legs"}>
            <rect x="0" y="318" width="418" height="96" />
          </clipPath>
          <g clipPath={`url(#${uid}write-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="write-upper">
            <clipPath id={uid + "write-torso"}>
              <rect x="0" y="0" width="418" height="332" />
            </clipPath>
            <g clipPath={`url(#${uid}write-torso)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
            {/* Animated ink scribbles gliding over the open notebook page */}
            <g
              fill="none"
              stroke="#5c3818"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity=".8"
            >
              <path
                className="ink-line"
                d="M192 296q7 -5 13 -2t12 -2t12 -3"
                pathLength="1"
              />
              <path
                className="ink-line ink-line-2"
                d="M196 307q8 -4 14 -1t13 -2t10 -2"
                pathLength="1"
              />
            </g>
            <g className="journal-spark" transform="translate(216 280)">
              <path
                d="M0 -13L2.4 -2.4L13 0L2.4 2.4L0 13L-2.4 2.4L-13 0L-2.4 -2.4Z"
                fill="#fff8d1"
              />
            </g>
          </g>
        </>
      )}

      {/* Pose 2 (Photographer): lower legs planted, upper torso & camera frame shots with shutter flash */}
      {pose === 2 && (
        <>
          <clipPath id={uid + "cam-legs"}>
            <rect x="0" y="286" width="418" height="128" />
          </clipPath>
          <g clipPath={`url(#${uid}cam-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="camera-aim">
            <clipPath id={uid + "cam-upper"}>
              <rect x="0" y="0" width="418" height="298" />
            </clipPath>
            <g clipPath={`url(#${uid}cam-upper)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
            <g className="lens-flash" transform="translate(256 212)">
              <circle r="48" fill="#fffbd4" opacity=".52" />
              <path
                d="M0 -84L10 -15L48 -42L17 -6L92 0L16 10L40 44L8 19L0 80L-9 15L-56 47L-20 8L-84 0L-16 -8L-42 -48L-7 -17Z"
                fill="white"
              />
            </g>
          </g>
        </>
      )}

      {/* Pose 3 (Map Explorer): waist-up map study sway */}
      {pose === 3 && (
        <>
          <clipPath id={uid + "map-legs"}>
            <rect x="0" y="294" width="418" height="120" />
          </clipPath>
          <g clipPath={`url(#${uid}map-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="map-study">
            <clipPath id={uid + "map-upper"}>
              <rect x="0" y="0" width="418" height="306" />
            </clipPath>
            <g clipPath={`url(#${uid}map-upper)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
          </g>
        </>
      )}

      {/* Pose 4 (Care / Heart): gentle breathing hug & glowing heart pulse */}
      {pose === 4 && (
        <>
          <g clipPath={`url(#${uid}cell)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <clipPath id={uid + "heart"}>
            <path d="M163 227Q146 177 193 171Q220 166 236 194Q268 128 315 167Q334 188 319 224L292 270L245 319L187 286Z" />
          </clipPath>
          <g className="heart-beat" clipPath={`url(#${uid}heart)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
        </>
      )}

      {/* Pose 5 (Binoculars): planted boots, real 3D upper torso+hands+binoculars pan & scan horizon */}
      {pose === 5 && (
        <>
          <clipPath id={uid + "binoc-legs"}>
            <rect x="0" y="264" width="418" height="150" />
          </clipPath>
          <g clipPath={`url(#${uid}binoc-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="binoc-scan">
            <clipPath id={uid + "binoc-upper"}>
              <rect x="0" y="0" width="418" height="276" />
            </clipPath>
            <g clipPath={`url(#${uid}binoc-upper)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
            <g className="binoc-glint">
              <ellipse cx="182" cy="100" rx="18" ry="12" fill="#e0f2fe" opacity=".42" />
              <ellipse cx="268" cy="98" rx="18" ry="12" fill="#e0f2fe" opacity=".42" />
            </g>
          </g>
        </>
      )}

      {/* Pose 6 (Correspondence / Mail): lower stance planted, upper torso & wax-sealed envelope lean warmly */}
      {pose === 6 && (
        <>
          <clipPath id={uid + "mail-legs"}>
            <rect x="0" y="286" width="418" height="128" />
          </clipPath>
          <g clipPath={`url(#${uid}mail-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="mail-offer">
            <clipPath id={uid + "mail-upper"}>
              <rect x="0" y="0" width="418" height="298" />
            </clipPath>
            <g clipPath={`url(#${uid}mail-upper)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
            <circle className="wax-gleam" cx="250" cy="231" r="14" fill="#fff7cc" opacity="0" />
          </g>
        </>
      )}

      {/* Pose 7 (Global Earth): spinning 3D continents clipped cleanly behind intact real hands */}
      {pose === 7 && (
        <>
          <g clipPath={`url(#${uid}cell)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <clipPath id={uid + "sphere"}>
            <circle cx="265" cy="217" r="85" />
          </clipPath>
          <g clipPath={`url(#${uid}sphere)`}>
            <circle cx="265" cy="217" r="86" fill={`url(#${uid}sea)`} />
            <g className="turn-earth" fill="#a8cf47">
              {[0, 350].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d="M180 165L201 148L230 147L248 139L275 151L261 160L275 169L250 178L237 196L221 199L224 210L243 221L233 224L210 206L197 183L180 180Z M245 218L270 220L291 235L278 256L266 265L256 289L250 269L253 248L240 234Z M277 137L305 132L300 152L286 164Z M322 197L346 181L368 193L378 211L397 219L380 235L364 273L350 250L348 227L326 226L315 210Z M318 179L341 151L375 154L413 136L483 144L510 161L482 176L469 203L450 210L436 193L424 215L414 228L399 203L368 186L360 173L344 183Z M451 253L478 239L490 263L478 277L456 271L442 275Z" />
                </g>
              ))}
            </g>
            <circle cx="265" cy="217" r="86" fill={`url(#${uid}shade)`} />
          </g>
          <clipPath id={uid + "globe-grip"}>
            <path d="M139 226Q156 209 173 230L202 251L217 240Q233 236 230 256L248 262L253 282L237 294L195 282L153 260Z M273 128Q310 110 333 156L332 171L322 174L310 163L300 166L292 154L282 155Z" />
          </clipPath>
          <g clipPath={`url(#${uid}globe-grip)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
        </>
      )}

      {/* Pose 8 (Listening): planted boots, curious upper-body ear-lean + animated acoustic ripples */}
      {pose === 8 && (
        <>
          <clipPath id={uid + "listen-legs"}>
            <rect x="0" y="290" width="418" height="124" />
          </clipPath>
          <g clipPath={`url(#${uid}listen-legs)`}>
            <use href={src} x={cellX} y={cellY} />
          </g>
          <g className="listen-lean">
            <clipPath id={uid + "listen-upper"}>
              <rect x="0" y="0" width="418" height="302" />
            </clipPath>
            <g clipPath={`url(#${uid}listen-upper)`}>
              <use href={src} x={cellX} y={cellY} />
            </g>
            <g className="sound-wave" fill="none" stroke="#8ac63c" strokeWidth="4" strokeLinecap="round">
              <path d="M98 118Q78 134 94 156" />
              <path d="M78 104Q52 132 74 168" opacity=".65" />
            </g>
          </g>
        </>
      )}
    </svg>
  );
}
