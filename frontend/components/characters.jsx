'use client'
// components/characters.jsx — hand-drawn flat characters for the minimal red/green theme.
// Everything is inline SVG: no external assets, crisp at any size, fully themeable.

const C = {
  skin: '#F2C39D',
  skinSoft: '#E7AE85',
  hair: '#26221F',
  hairSoft: '#3E3833',
  red: '#C4303F',
  redDeep: '#96202D',
  redSoft: '#F6D2D5',
  green: '#1E7A4F',
  greenDeep: '#14603C',
  greenSoft: '#CFE6D7',
  cream: '#FFF9EF',
  paper: '#F1EDE3',
  ink: '#1A1B18',
  amber: '#E9A93C',
  amberDeep: '#C4861F',
  white: '#FFFFFF',
}

/* ---------------------------------------------------------------- helpers */

function Face({ x = 0, y = 0, happy = false, cheek = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {happy ? (
        <>
          <path d="M-16 -2q5 -7 10 0" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M6 -2q5 -7 10 0" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="-11" cy="-2" r="4" fill={C.ink} />
          <circle cx="11" cy="-2" r="4" fill={C.ink} />
        </>
      )}
      {cheek && (
        <>
          <ellipse cx="-19" cy="9" rx="6" ry="4" fill={C.redSoft} opacity="0.85" />
          <ellipse cx="19" cy="9" rx="6" ry="4" fill={C.redSoft} opacity="0.85" />
        </>
      )}
      <path d="M-7 10q7 8 14 0" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </g>
  )
}

/* ------------------------------------------------------- boy · reading */

export function BoyReading({ size = 240, className = '', style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width={size} height={size} className={className} style={style} role="img" aria-label="پهلوان در حال خواندن شاهنامه">
      {/* crossed legs */}
      <path d="M58 214c0-19 28-31 62-31s62 12 62 31z" fill={C.green} />
      <path d="M120 183c-16 0-30 5-38 14h76c-8-9-22-14-38-14z" fill={C.greenDeep} opacity="0.3" />
      {/* torso */}
      <rect x="85" y="122" width="70" height="62" rx="26" fill={C.red} />
      <path d="M120 126v58" stroke={C.redDeep} strokeWidth="3" opacity="0.28" />
      {/* head */}
      <circle cx="120" cy="86" r="37" fill={C.skin} />
      <circle cx="82" cy="88" r="6.5" fill={C.skin} />
      <circle cx="158" cy="88" r="6.5" fill={C.skin} />
      <path d="M120 48c22 0 37 16 37 37 0 5-3 6-6 2-6-10-17-15-31-15s-25 5-31 15c-3 4-6 3-6-2 0-21 15-37 37-37z" fill={C.hair} />
      <Face x={120} y={92} />
      {/* arms down onto the book */}
      <path d="M98 140q-12 22-8 34" stroke={C.red} strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M142 140q12 22 8 34" stroke={C.red} strokeWidth="18" strokeLinecap="round" fill="none" />
      {/* open book */}
      <g>
        <path d="M72 166q26-11 48 0v30q-22-11-48 0z" fill={C.cream} stroke={C.paper} strokeWidth="2" />
        <path d="M168 166q-26-11-48 0v30q22-11 48 0z" fill={C.cream} stroke={C.paper} strokeWidth="2" />
        <path d="M120 166v30" stroke={C.redSoft} strokeWidth="3" />
        <g stroke={C.greenSoft} strokeWidth="3" strokeLinecap="round">
          <path d="M84 176h24" /><path d="M84 185h16" />
          <path d="M132 176h24" /><path d="M140 185h16" />
        </g>
      </g>
      {/* hands on the page edges */}
      <circle cx="83" cy="172" r="9" fill={C.skin} />
      <circle cx="157" cy="172" r="9" fill={C.skin} />
      {/* thinking spark */}
      <g stroke={C.green} strokeWidth="4.6" strokeLinecap="round" fill="none" opacity="0.95">
        <path d="M176 62q8-7 8-17" />
      </g>
      <circle cx="184" cy="34" r="4.6" fill={C.green} />
      <circle cx="176" cy="50" r="3" fill={C.green} opacity="0.55" />
    </svg>
  )
}

/* ------------------------------------------------------ girl · trophy */

export function GirlTrophy({ size = 240, className = '', style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width={size} height={size} className={className} style={style} role="img" aria-label="قهرمان با جام">
      {/* legs */}
      <path d="M110 170q-10 14-14 24" stroke={C.skin} strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M130 170q10 14 14 24" stroke={C.skin} strokeWidth="16" strokeLinecap="round" fill="none" />
      <ellipse cx="93" cy="198" rx="14" ry="8.5" fill={C.green} transform="rotate(-16 93 198)" />
      <ellipse cx="147" cy="198" rx="14" ry="8.5" fill={C.green} transform="rotate(16 147 198)" />
      {/* skirt */}
      <path d="M98 148h44l10 26H88z" fill={C.red} />
      <path d="M88 172h64l2 6H86z" fill={C.redDeep} opacity="0.5" />
      {/* torso */}
      <rect x="97" y="102" width="46" height="52" rx="21" fill={C.green} />
      {/* arms raised around the head */}
      <path d="M101 112q-18-30-3-64" stroke={C.skin} strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M139 112q18-30 3-64" stroke={C.skin} strokeWidth="15" strokeLinecap="round" fill="none" />
      {/* trophy above the head */}
      <g>
        <path d="M98 8h44v14a22 22 0 0 1-44 0z" fill={C.amber} />
        <path d="M98 11h-8a10 10 0 0 0 10 12" stroke={C.amberDeep} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M142 11h8a10 10 0 0 1-10 12" stroke={C.amberDeep} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M120 34v9" stroke={C.amberDeep} strokeWidth="5" strokeLinecap="round" />
        <rect x="100" y="41" width="40" height="9" rx="4.5" fill={C.amberDeep} />
        <path d="M107 14h6v13h-6z" fill={C.white} opacity="0.45" />
      </g>
      {/* hands holding the trophy base */}
      <circle cx="98" cy="47" r="8.5" fill={C.skin} />
      <circle cx="142" cy="47" r="8.5" fill={C.skin} />
      {/* head */}
      <circle cx="120" cy="86" r="30" fill={C.skin} />
      <circle cx="91" cy="88" r="6" fill={C.skin} />
      <circle cx="149" cy="88" r="6" fill={C.skin} />
      <path d="M120 56c18 0 30 12 30 28 0 5-3 5-6 2-5-7-14-11-24-11s-19 4-24 11c-3 3-6 3-6-2 0-16 12-28 30-28z" fill={C.hair} />
      <path d="M148 70q15 6 12 22-2 10-11 12 6-14-3-27z" fill={C.hair} />
      <Face x={120} y={90} happy />
    </svg>
  )
}

/* ------------------------------------------------------ girl · laptop */

export function GirlLaptop({ size = 240, className = '', style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width={size} height={size} className={className} style={style} role="img" aria-label="دختر در حال بازی با لپ‌تاپ">
      {/* crossed legs */}
      <path d="M62 216c0-24 26-38 58-38s58 14 58 38z" fill={C.red} />
      <path d="M120 178c-16 0-30 6-38 16h76c-8-10-22-16-38-16z" fill={C.redDeep} opacity="0.35" />
      {/* torso */}
      <rect x="80" y="116" width="80" height="76" rx="28" fill={C.green} />
      {/* arms */}
      <path d="M92 138q-12 22 2 34" stroke={C.green} strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M148 138q12 22-2 34" stroke={C.green} strokeWidth="18" strokeLinecap="round" fill="none" />
      {/* head */}
      <circle cx="120" cy="82" r="38" fill={C.skin} />
      <circle cx="82" cy="84" r="6.5" fill={C.skin} />
      <circle cx="158" cy="84" r="6.5" fill={C.skin} />
      {/* bob hair */}
      <path d="M120 44c22 0 38 15 38 36 0 6-2 16-6 20-2-12-4-22-10-26-8-6-36-6-44 0-6 4-8 14-10 26-4-4-6-14-6-20 0-21 16-36 38-36z" fill={C.hair} />
      <Face x={120} y={86} />
      {/* laptop */}
      <g>
        <rect x="74" y="176" width="92" height="26" rx="8" fill={C.ink} />
        <rect x="82" y="166" width="76" height="8" rx="4" fill={C.hairSoft} />
        <rect x="86" y="182" width="40" height="6" rx="3" fill={C.greenSoft} />
        <rect x="86" y="192" width="24" height="5" rx="2.5" fill={C.redSoft} />
        <circle cx="150" cy="189" r="7" fill={C.amber} />
      </g>
      <circle cx="80" cy="184" r="7.5" fill={C.skin} />
      <circle cx="160" cy="184" r="7.5" fill={C.skin} />
    </svg>
  )
}

/* --------------------------------------------------------- mini avatars */

const AVATAR_SKINS = ['#F2C39D', '#E7B28C', '#D89B72', '#F6CDAE']
const AVATAR_HAIRS = ['#26221F', '#3E3833', '#4A2E22', '#1F1F1F']
const AVATAR_BG = [C.redSoft, C.greenSoft, '#F7E7C8', '#E9E4F3', C.redSoft, C.greenSoft]

/** small round player face used in leaderboards / lists (variant 0..5) */
export function KidAvatar({ size = 44, variant = 0, className = '', style }) {
  const v = ((variant | 0) % 6 + 6) % 6
  const skin = AVATAR_SKINS[v % AVATAR_SKINS.length]
  const hair = AVATAR_HAIRS[v % AVATAR_HAIRS.length]
  const bg = AVATAR_BG[v]
  const headY = 34
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width={size} height={size} className={className} style={style} role="img" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={bg} />
      {/* shoulders */}
      <path d="M10 64c0-13 10-20 22-20s22 7 22 20z" fill={v % 2 ? C.green : C.red} />
      <circle cx="32" cy={headY} r="15" fill={skin} />
      {/* hair styles */}
      {v % 3 === 0 && <path d="M32 17c9 0 15 6 15 14 0 2-1 2-2 1-3-4-7-6-13-6s-10 2-13 6c-1 1-2 1-2-1 0-8 6-14 15-14z" fill={hair} />}
      {v % 3 === 1 && (
        <>
          <path d="M17 32c-1-10 6-17 15-17s16 7 15 17c0 4-1 8-3 10 1-8-2-14-12-14s-13 6-12 14c-2-2-3-6-3-10z" fill={hair} />
          <circle cx="49" cy="26" r="6" fill={hair} />
        </>
      )}
      {v % 3 === 2 && (
        <>
          <path d="M32 16c10 0 16 7 16 15 0 3-1 3-2 1-2-5-6-7-14-7s-12 2-14 7c-1 2-2 2-2-1 0-8 6-15 16-15z" fill={hair} />
          <path d="M14 24h36v4H14z" fill={C.green} />
        </>
      )}
      <circle cx="27" cy={headY + 1} r="2" fill={C.ink} />
      <circle cx="37" cy={headY + 1} r="2" fill={C.ink} />
      <path d={`M29 ${headY + 7}q3 3 6 0`} stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** deterministic avatar variant for a nickname so a player keeps the same face */
export function avatarVariant(seed = '') {
  let h = 0
  for (let i = 0; i < String(seed).length; i++) h = (h * 31 + String(seed).charCodeAt(i)) % 9973
  return h % 6
}

/* ------------------------------------------------------------- ornaments */

export function Spark({ size = 18, color = C.green, className = '', style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M12 1.5c1.3 5.4 3.1 7.2 8.5 8.5-5.4 1.3-7.2 3.1-8.5 8.5-1.3-5.4-3.1-7.2-8.5-8.5C8.9 8.7 10.7 6.9 12 1.5z" fill={color} />
    </svg>
  )
}

export function CrownTiny({ size = 22, className = '', style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M3 20h26l-2-12-6 5-5-8-5 8-6-5z" fill={C.amber} />
      <circle cx="16" cy="4" r="2.4" fill={C.amberDeep} />
    </svg>
  )
}

export { C as palette }
