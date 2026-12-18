'use client'
// lib/avatars.js — ready-made profiles built on the character artwork
//
// Each preset pairs one rendered character with a tint + a motto, so the same
// six options can dress the login screen, the profile picker and the leaderboard.
// Order matters: 1 رستم · 2 سهراب · 3 فرانک · 4 شهرناز · 5 ضحاک · 6 کاوهٔ آهنگر
import { TILE_FRIENDS_URI, TILE_SOCIAL_URI } from './tile-images'

export const PRESET_AVATARS = [
  {
    id: 'thinker',
    face: '/art/av-thinker.webp',
    name: 'رستم',
    motto: 'پهلوانِ هفت‌خوان',
    src: '/art/hero-boy.webp',
    bg: '#FBE9EA',
    ring: '#C4303F',
    ink: '#8E2230',
  },
  {
    id: 'friend',
    face: '/art/av-friend.webp',
    name: 'سهراب',
    motto: 'جوانِ جویای نام',
    src: TILE_FRIENDS_URI,
    bg: '#E4F1E9',
    ring: '#1E7A4F',
    ink: '#155C3B',
  },
  {
    id: 'champion',
    face: '/art/av-champion.webp',
    name: 'فرانک',
    motto: 'مهرِ مادر',
    src: TILE_SOCIAL_URI,
    bg: '#FBF1DF',
    ring: '#E9A93C',
    ink: '#8A5B14',
  },
  {
    id: 'scholar',
    face: '/art/av-scholar.webp',
    name: 'شهرناز',
    motto: 'بانوی کتاب',
    src: '/art/hero-boy-book.webp',
    bg: '#EAF0FB',
    ring: '#3B5B9A',
    ink: '#2A4374',
  },
  {
    id: 'gamer',
    face: '/art/av-gamer.webp',
    name: 'ضحاک',
    motto: 'شاهِ اژدها',
    src: '/art/hero-girl-gamer.webp',
    bg: '#F2E9FB',
    ring: '#6E4AA8',
    ink: '#4E3280',
  },
  {
    id: 'yalda',
    face: '/art/av-yalda.webp',
    name: 'کاوهٔ آهنگر',
    motto: 'درفشِ آزادی',
    src: '/art/hero-boy-lantern.webp',
    bg: '#FDEDE6',
    ring: '#C4303F',
    ink: '#8E2230',
  },
]

export const DEFAULT_AVATAR = 'thinker'

export const avatarById = id => PRESET_AVATARS.find(a => a.id === id) || PRESET_AVATARS[0]

/** stable pick for a player id — same device always gets the same default */
export function avatarForPlayer(playerId = '') {
  if (!playerId) return PRESET_AVATARS[0]
  let h = 0
  for (let i = 0; i < playerId.length; i++) h = (h * 31 + playerId.charCodeAt(i)) % 9973
  return PRESET_AVATARS[h % PRESET_AVATARS.length]
}

export const resolveAvatar = (id, playerId) => (id ? avatarById(id) : avatarForPlayer(playerId))
