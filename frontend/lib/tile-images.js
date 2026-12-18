'use client'
// lib/tile-images.js — the two home-tile characters, drawn in the app's own
// flat illustration style (same palette as components/characters.jsx).
//
// Shipped as inline SVG data URIs (encoded at runtime) instead of binary
// files: no extra network request, no cropping artifacts, crisp at any size.
// Used by the home collage tiles and the friend/champion avatar presets.
//
//   TILE_FRIENDS_URI — پهلوانِ یلدا با فانوس، در حال سلام دادن (کاشی سبز)
//   TILE_SOCIAL_URI  — بانوی قهرمان با جام قهرمانی (کاشی زرد)

const FRIENDS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 400">
  <ellipse cx="120" cy="384" rx="66" ry="10" fill="#1A1B18" opacity="0.10"/>
  <!-- cape -->
  <path d="M84 152q-26 88-10 172l34 8-8-152z" fill="#96202D"/>
  <path d="M156 152q26 88 10 172l-34 8 8-152z" fill="#96202D"/>
  <!-- legs -->
  <path d="M103 262q-5 54-9 96" stroke="#F2C39D" stroke-width="17" stroke-linecap="round" fill="none"/>
  <path d="M137 262q5 54 9 96" stroke="#F2C39D" stroke-width="17" stroke-linecap="round" fill="none"/>
  <!-- boots -->
  <path d="M86 348q14-4 16 10l2 18q-16 6-26 0l-2-16q-1-9 10-12z" fill="#6B4413"/>
  <path d="M154 348q-14-4-16 10l-2 18q16 6 26 0l2-16q1-9-10-12z" fill="#6B4413"/>
  <!-- waving arm (behind tunic) -->
  <path d="M96 168Q74 138 74 112" stroke="#F2C39D" stroke-width="15" stroke-linecap="round" fill="none"/>
  <circle cx="73" cy="104" r="12" fill="#F2C39D"/>
  <circle cx="64" cy="94" r="4.5" fill="#F2C39D"/>
  <circle cx="73" cy="91" r="4.5" fill="#F2C39D"/>
  <circle cx="82" cy="94" r="4.5" fill="#F2C39D"/>
  <!-- lantern arm -->
  <path d="M146 172q22 34 24 62" stroke="#F2C39D" stroke-width="15" stroke-linecap="round" fill="none"/>
  <!-- tunic -->
  <rect x="86" y="152" width="68" height="118" rx="26" fill="#C4303F"/>
  <path d="M120 158v106" stroke="#96202D" stroke-width="3" opacity="0.35"/>
  <path d="M96 196q24 14 48 0" stroke="#E9A93C" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="94" y="228" width="52" height="13" rx="6.5" fill="#8A5B14"/>
  <circle cx="120" cy="234.5" r="7.5" fill="#E9A93C"/>
  <path d="M120 176l7 12-7 12-7-12z" fill="#E9A93C"/>
  <circle cx="120" cy="176" r="6" fill="#2AA08A"/>
  <!-- gold shoulders -->
  <ellipse cx="90" cy="160" rx="12" ry="8" fill="#E9A93C" transform="rotate(-18 90 160)"/>
  <ellipse cx="150" cy="160" rx="12" ry="8" fill="#E9A93C" transform="rotate(18 150 160)"/>
  <!-- lantern in hand -->
  <circle cx="171" cy="238" r="8.5" fill="#F2C39D"/>
  <path d="M163 244q-2 10 4 16M179 244q2 10-4 16" stroke="#8A5B14" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="158" y="260" width="26" height="34" rx="6" fill="#5A3A1B"/>
  <rect x="163" y="266" width="16" height="22" rx="4" fill="#FFD98A"/>
  <path d="M171 270q6 7 0 14q-6-7 0-14z" fill="#E9A93C"/>
  <rect x="156" y="256" width="30" height="6" rx="3" fill="#8A5B14"/>
  <!-- head -->
  <circle cx="120" cy="105" r="34" fill="#F2C39D"/>
  <circle cx="86" cy="107" r="6" fill="#F2C39D"/>
  <circle cx="154" cy="107" r="6" fill="#F2C39D"/>
  <path d="M120 71c21 0 35 15 35 34 0 5-3 6-6 2-6-9-16-14-29-14s-23 5-29 14c-3 4-6 3-6-2 0-19 14-34 35-34z" fill="#26221F"/>
  <path d="M84 96q8-26 36-27" stroke="#26221F" stroke-width="8" fill="none" stroke-linecap="round"/>
  <!-- happy face -->
  <path d="M106 106q5-7 10 0" stroke="#1A1B18" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <path d="M124 106q5-7 10 0" stroke="#1A1B18" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <ellipse cx="101" cy="117" rx="6" ry="4" fill="#F6D2D5" opacity="0.85"/>
  <ellipse cx="139" cy="117" rx="6" ry="4" fill="#F6D2D5" opacity="0.85"/>
  <path d="M113 121q7 9 14 0" stroke="#1A1B18" stroke-width="3.2" stroke-linecap="round" fill="none"/>
</svg>`

const SOCIAL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 400">
  <ellipse cx="120" cy="384" rx="60" ry="10" fill="#1A1B18" opacity="0.10"/>
  <!-- trophy -->
  <g>
    <path d="M100 12h40v12a20 20 0 0 1-40 0z" fill="#E9A93C"/>
    <path d="M100 15h-8a9 9 0 0 0 9 11" stroke="#C4861F" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M140 15h8a9 9 0 0 1-9 11" stroke="#C4861F" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M120 34v9" stroke="#C4861F" stroke-width="5" stroke-linecap="round"/>
    <rect x="102" y="41" width="36" height="8" rx="4" fill="#C4861F"/>
    <path d="M108 17h5v11h-5z" fill="#FFFFFF" opacity="0.45"/>
  </g>
  <!-- raised arms -->
  <path d="M103 112Q84 80 89 52" stroke="#F2C39D" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="M137 112Q156 80 151 52" stroke="#F2C39D" stroke-width="14" stroke-linecap="round" fill="none"/>
  <circle cx="89" cy="49" r="8.5" fill="#F2C39D"/>
  <circle cx="151" cy="49" r="8.5" fill="#F2C39D"/>
  <!-- legs -->
  <path d="M104 262q-6 58-10 96" stroke="#F2C39D" stroke-width="16" stroke-linecap="round" fill="none"/>
  <path d="M136 262q6 58 10 96" stroke="#F2C39D" stroke-width="16" stroke-linecap="round" fill="none"/>
  <ellipse cx="88" cy="366" rx="15" ry="9" fill="#6E4AA8" transform="rotate(-14 88 366)"/>
  <ellipse cx="152" cy="366" rx="15" ry="9" fill="#6E4AA8" transform="rotate(14 152 366)"/>
  <!-- dress -->
  <path d="M100 200h40l14 74H86z" fill="#6E4AA8"/>
  <path d="M86 272h68l2 7H84z" fill="#4E3280"/>
  <rect x="98" y="148" width="44" height="56" rx="20" fill="#6E4AA8"/>
  <path d="M120 152v50" stroke="#4E3280" stroke-width="3" opacity="0.4"/>
  <rect x="98" y="192" width="44" height="9" rx="4.5" fill="#E9A93C"/>
  <path d="M120 160l6 10-6 10-6-10z" fill="#E9A93C"/>
  <circle cx="120" cy="160" r="5" fill="#2AA08A"/>
  <ellipse cx="101" cy="155" rx="10" ry="7" fill="#E9A93C" transform="rotate(-16 101 155)"/>
  <ellipse cx="139" cy="155" rx="10" ry="7" fill="#E9A93C" transform="rotate(16 139 155)"/>
  <!-- head -->
  <circle cx="120" cy="105" r="30" fill="#F2C39D"/>
  <circle cx="92" cy="107" r="5.5" fill="#F2C39D"/>
  <circle cx="148" cy="107" r="5.5" fill="#F2C39D"/>
  <path d="M120 75c18 0 30 12 30 28 0 5-3 5-6 2-5-7-14-11-24-11s-19 4-24 11c-3 3-6 3-6-2 0-16 12-28 30-28z" fill="#26221F"/>
  <path d="M148 90q16 8 12 26-3 11-12 12 7-14-2-28z" fill="#26221F"/>
  <path d="M146 112q10 34 4 62" stroke="#26221F" stroke-width="10" fill="none" stroke-linecap="round"/>
  <circle cx="150" cy="178" r="5" fill="#E9A93C"/>
  <path d="M93 92q27-12 54 0" stroke="#E9A93C" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M106 108q5-7 10 0" stroke="#1A1B18" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <path d="M124 108q5-7 10 0" stroke="#1A1B18" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <ellipse cx="104" cy="117" rx="5.5" ry="4" fill="#F6D2D5" opacity="0.85"/>
  <ellipse cx="136" cy="117" rx="5.5" ry="4" fill="#F6D2D5" opacity="0.85"/>
  <path d="M113 121q7 9 14 0" stroke="#1A1B18" stroke-width="3.2" stroke-linecap="round" fill="none"/>
</svg>`

const toUri = svg => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)

export const TILE_FRIENDS_URI = toUri(FRIENDS_SVG)
export const TILE_SOCIAL_URI = toUri(SOCIAL_SVG)
