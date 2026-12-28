import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Play, RotateCcw, Square } from 'lucide-react'
import type { JourneyStopId } from './PixelSprites'
import { playRunnerCityChime, playRunnerJump, playRunnerStumble } from '../utils/stratAudio'

export type WeatherCondition = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm'

export interface CityWeather {
  tempC: number
  condition: WeatherCondition
  label: string
}

export type CityWeatherMap = Record<string, CityWeather>

interface JourneyStop {
  id: JourneyStopId
  weatherKey: 'nainital' | 'hyderabad' | 'bengaluru' | 'cambridge'
  timeZone: string
  stage: string
  city: string
  landmark: string
  altitude: string
  place: string
  role: string
  summary: string
  accentHex: string
  accentClass: string
  startDist: number
}

const STOPS: JourneyStop[] = [
  {
    id: 'nainital',
    weatherKey: 'nainital',
    timeZone: 'Asia/Kolkata',
    stage: '01',
    city: 'Nainital',
    landmark: 'Naini Lake Promenade',
    altitude: '2,084m',
    place: "St. Joseph's College",
    role: 'Where it all started',
    summary:
      'Grew up in the hills around Naini Lake, walking misty roads to school, playing football every evening, and picking up a lifelong curiosity.',
    accentHex: '#38BDF8',
    accentClass: 'border-sky-400/70 bg-sky-500/15 text-sky-300',
    startDist: 0,
  },
  {
    id: 'hyderabad',
    weatherKey: 'hyderabad',
    timeZone: 'Asia/Kolkata',
    stage: '02',
    city: 'Hyderabad',
    landmark: 'Charminar & Deccan',
    altitude: '542m',
    place: 'BITS Pilani, Hyderabad',
    role: 'B.E. Civil Engineering · Minor in Data Science',
    summary:
      'Studied Civil Engineering with a Data Science minor. Fell in love with solving messy analytical problems and pivoted hard toward machine learning.',
    accentHex: '#F59E0B',
    accentClass: 'border-amber-400/70 bg-amber-500/15 text-amber-300',
    startDist: 260,
  },
  {
    id: 'groww',
    weatherKey: 'bengaluru',
    timeZone: 'Asia/Kolkata',
    stage: '03',
    city: 'Bengaluru',
    landmark: 'Outer Ring Road Tech Park',
    altitude: '920m',
    place: 'Groww',
    role: 'Machine Learning Engineer 1 -> 2 (Promoted)',
    summary:
      'Joined one of India’s fastest-growing investing platforms, grew from MLE 1 to MLE 2, and saw up close how thoughtful engineering turns into something millions of people actually trust.',
    accentHex: '#34D399',
    accentClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300',
    startDist: 520,
  },
  {
    id: 'jiohotstar',
    weatherKey: 'bengaluru',
    timeZone: 'Asia/Kolkata',
    stage: '04',
    city: 'Bengaluru',
    landmark: 'Bengaluru Tech Park',
    altitude: '920m',
    place: 'JioHotstar',
    role: 'Machine Learning Engineer 2',
    summary:
      'Moved across Bengaluru to build ML systems at massive live streaming and consumer scale, learning what it takes to ship when millions are watching.',
    accentHex: '#818CF8',
    accentClass: 'border-indigo-400/70 bg-indigo-500/15 text-indigo-300',
    startDist: 760,
  },
  {
    id: 'cambridge',
    weatherKey: 'cambridge',
    timeZone: 'Europe/London',
    stage: '05',
    city: 'Cambridge',
    landmark: "King's Parade",
    altitude: '6m',
    place: "Queens' College · Cambridge MBA",
    role: 'MBA Distinction Award Scholar',
    summary:
      'Here in Cambridge meeting people from all over the world, rowing on the Cam before sunrise, and building small tools to scratch my own itches.',
    accentHex: '#10B981',
    accentClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300',
    startDist: 1000,
  },
]

function getLocalClock(date: Date, timeZone: string): { hour: number; formatted: string } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const h = parts.find((p) => p.type === 'hour')?.value ?? '12'
  const m = parts.find((p) => p.type === 'minute')?.value ?? '00'
  return { hour: parseInt(h, 10) || 0, formatted: `${h}:${m}` }
}

function getSkyMode(hour: number): 'dawn' | 'day' | 'dusk' | 'night' {
  if (hour >= 5 && hour <= 8) return 'dawn'
  if (hour >= 9 && hour <= 16) return 'day'
  if (hour >= 17 && hour <= 19) return 'dusk'
  return 'night'
}

const ENDLESS_DIST = 1280
const CANVAS_W = 480
const CANVAS_H = 152
const GROUND_Y = 126
const RUNNER_X = 64

type ObstacleKind = 'monkey' | 'log' | 'auto' | 'biryani' | 'cone' | 'coffee' | 'bike' | 'goose'

interface Obstacle {
  x: number
  y: number
  w: number
  h: number
  kind: ObstacleKind
}

function getStopForDist(dist: number): JourneyStop {
  for (let i = STOPS.length - 1; i >= 0; i--) {
    if (dist >= STOPS[i].startDist) return STOPS[i]
  }
  return STOPS[0]
}

function drawBiomeBackdrop(
  ctx: CanvasRenderingContext2D,
  stopId: JourneyStopId,
  scrollX: number,
  frame: number,
  localHour: number,
  weather: WeatherCondition,
) {
  const skyMode = getSkyMode(localHour)
  const isOvercast = weather === 'rain' || weather === 'storm' || weather === 'fog'

  // True local time-of-day sky gradient (adjusted gently if rainy/overcast)
  const skyPalettes = {
    dawn: { top: '#141736', mid: '#382552', low: '#9A5A54', stars: true, sun: false },
    day: isOvercast
      ? { top: '#273647', mid: '#3B4D61', low: '#64748B', stars: false, sun: false }
      : { top: '#0369A1', mid: '#0284C7', low: '#7DD3FC', stars: false, sun: true },
    dusk: { top: '#141730', mid: '#322548', low: '#A45A3D', stars: false, sun: true },
    night: { top: '#090B12', mid: '#101522', low: '#1B2336', stars: true, sun: false },
  }[skyMode]

  const groundPalettes: Record<JourneyStopId, { ground: string; curb: string }> = {
    nainital: { ground: '#1A2330', curb: '#38BDF8' },
    hyderabad: { ground: '#241D1B', curb: '#F59E0B' },
    groww: { ground: '#182120', curb: '#34D399' },
    jiohotstar: { ground: '#191C2B', curb: '#818CF8' },
    cambridge: { ground: '#1B2024', curb: '#10B981' },
  }
  const pal = { ...groundPalettes[stopId], low: skyPalettes.low }

  const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y)
  grad.addColorStop(0, skyPalettes.top)
  grad.addColorStop(0.58, skyPalettes.mid)
  grad.addColorStop(1, skyPalettes.low)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, CANVAS_W, GROUND_Y)

  // Subtle lightning flash during live storms
  if (weather === 'storm' && frame % 210 > 205) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)'
    ctx.fillRect(0, 0, CANVAS_W, GROUND_Y)
  }

  // Stars & Crescent Moon (Night / Dawn when clear or partly cloudy)
  if (skyPalettes.stars && !isOvercast) {
    ctx.fillStyle = 'rgba(246, 244, 240, 0.5)'
    const starCoords = [
      [34, 16],
      [118, 22],
      [204, 14],
      [312, 20],
      [418, 16],
    ]
    for (const [sx, sy] of starCoords) {
      ctx.fillRect(sx, sy, 2, 2)
    }
    // Crisp pixel crescent moon
    ctx.fillStyle = '#F4F4F5'
    ctx.fillRect(426, 14, 10, 10)
    ctx.fillStyle = skyPalettes.top
    ctx.fillRect(430, 14, 6, 8)
  } else if (skyPalettes.sun && !isOvercast) {
    // Crisp pixel sun disk (higher in day, lower at golden dusk)
    const sunY = skyMode === 'dusk' ? 30 : 14
    ctx.fillStyle = skyMode === 'dusk' ? '#FBBF24' : '#FEF08A'
    ctx.fillRect(424, sunY, 12, 12)
  }

  // Drifting pixel clouds (always visible when cloudy/rain/storm/snow; light wisps on clear day)
  if (weather === 'cloudy' || isOvercast || weather === 'snow' || skyMode === 'day') {
    const cloudShift = Math.floor(frame * 0.18 + scrollX * 0.1) % 520
    const cloudAlpha = isOvercast ? 0.42 : weather === 'cloudy' ? 0.34 : 0.2
    ctx.fillStyle = isOvercast ? `rgba(148, 163, 184, ${cloudAlpha})` : `rgba(250, 250, 250, ${cloudAlpha})`
    const clouds = [
      [40, 18, 36],
      [190, 26, 44],
      [340, 16, 38],
      [470, 24, 34],
    ]
    for (const [cx, cy, cw] of clouds) {
      const x = ((cx - cloudShift) % 520 + 520) % 520 - 40
      ctx.fillRect(x, cy, cw, 6)
      ctx.fillRect(x + 6, cy - 4, cw - 12, 4)
    }
  }

  // Far parallax layer (scrolls slowly at 0.25x)
  const farOffset = Math.floor(scrollX * 0.25) % 240

  if (stopId === 'nainital') {
    // Himalayan Peaks + Shimmering Naini Lake
    for (let rep = -1; rep <= 2; rep++) {
      const bx = rep * 240 - farOffset
      // Mountain silhouettes
      ctx.fillStyle = '#1B2D42'
      ctx.beginPath()
      ctx.moveTo(bx, GROUND_Y - 14)
      ctx.lineTo(bx + 54, 42)
      ctx.lineTo(bx + 108, 78)
      ctx.lineTo(bx + 168, 34)
      ctx.lineTo(bx + 240, GROUND_Y - 14)
      ctx.closePath()
      ctx.fill()

      // Snow caps
      ctx.fillStyle = 'rgba(186, 230, 253, 0.5)'
      ctx.fillRect(bx + 49, 44, 10, 6)
      ctx.fillRect(bx + 162, 36, 12, 7)

      // Lakeside Pine trees
      ctx.fillStyle = '#0F252F'
      for (const px of [24, 88, 134, 202]) {
        ctx.fillRect(bx + px, GROUND_Y - 28, 6, 14)
        ctx.fillRect(bx + px - 2, GROUND_Y - 22, 10, 8)
        ctx.fillRect(bx + px + 2, GROUND_Y - 32, 2, 4)
      }
    }
    // Naini Lake water band right behind Mall Road promenade
    ctx.fillStyle = '#0E2A44'
    ctx.fillRect(0, GROUND_Y - 14, CANVAS_W, 14)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)'
    const rippleShift = Math.floor(scrollX * 0.5) % 48
    for (let rx = -48; rx < CANVAS_W + 48; rx += 48) {
      ctx.fillRect(rx - rippleShift, GROUND_Y - 9, 16, 2)
      ctx.fillRect(rx - rippleShift + 22, GROUND_Y - 5, 10, 2)
    }

    // Iconic Naini Lake Sailboats (Nainital Yacht Club) drifting gently on the lake
    const boatShift = Math.floor(scrollX * 0.35 + frame * 0.12) % 260
    for (let rep = -1; rep <= 2; rep++) {
      const bx = rep * 260 - boatShift + 130
      const by = GROUND_Y - 12
      // Crisp white triangular sail + mast
      ctx.fillStyle = '#F8FAFC'
      ctx.fillRect(bx + 6, by - 10, 2, 10)
      ctx.fillRect(bx + 8, by - 8, 2, 8)
      ctx.fillRect(bx + 10, by - 5, 2, 5)
      ctx.fillRect(bx + 12, by - 2, 2, 2)
      // Tiny red pennant at masthead
      ctx.fillStyle = '#EF4444'
      ctx.fillRect(bx + 4, by - 10, 2, 2)
      // Wooden boat hull
      ctx.fillStyle = '#D97706'
      ctx.fillRect(bx + 3, by, 13, 3)
      ctx.fillStyle = '#92400E'
      ctx.fillRect(bx + 5, by + 2, 9, 1)
      // Soft water reflection under hull
      ctx.fillStyle = 'rgba(248, 250, 252, 0.28)'
      ctx.fillRect(bx + 5, by + 4, 8, 1)
    }
  } else if (stopId === 'hyderabad') {
    // Iconic Four-Minaret Charminar Silhouette + Deccan Archways
    for (let rep = -1; rep <= 2; rep++) {
      const bx = rep * 240 - farOffset
      // Main Charminar body
      ctx.fillStyle = '#33252A'
      ctx.fillRect(bx + 84, GROUND_Y - 54, 56, 54)
      // Central grand arch cutout
      ctx.fillStyle = pal.low
      ctx.fillRect(bx + 102, GROUND_Y - 28, 20, 28)
      ctx.fillRect(bx + 106, GROUND_Y - 34, 12, 6)
      // Upper arcade arches
      ctx.fillRect(bx + 92, GROUND_Y - 46, 8, 8)
      ctx.fillRect(bx + 108, GROUND_Y - 46, 8, 8)
      ctx.fillRect(bx + 124, GROUND_Y - 46, 8, 8)
      // Four iconic minarets with golden balcony rings & domes
      ctx.fillStyle = '#3E2D33'
      for (const mx of [78, 92, 126, 140]) {
        ctx.fillRect(bx + mx, GROUND_Y - 78, 8, 78)
        ctx.fillStyle = '#F59E0B'
        ctx.fillRect(bx + mx - 1, GROUND_Y - 62, 10, 2)
        ctx.fillRect(bx + mx + 2, GROUND_Y - 84, 4, 6)
        ctx.fillStyle = '#3E2D33'
      }
      // Subtle warm glow behind Charminar
      ctx.fillStyle = 'rgba(245, 158, 11, 0.14)'
      ctx.fillRect(bx + 88, GROUND_Y - 42, 48, 12)
      // Distant Deccan domes
      ctx.fillStyle = '#251B20'
      ctx.fillRect(bx + 14, GROUND_Y - 24, 34, 24)
      ctx.fillRect(bx + 22, GROUND_Y - 30, 18, 6)
    }
  } else if (stopId === 'groww' || stopId === 'jiohotstar') {
    // Bengaluru Outer Ring Road Glass Tech Park Towers
    const accent = stopId === 'groww' ? '#34D399' : '#818CF8'
    for (let rep = -1; rep <= 2; rep++) {
      const bx = rep * 240 - farOffset
      const towers = [
        { x: 18, w: 38, h: 66 },
        { x: 66, w: 50, h: 86 },
        { x: 126, w: 42, h: 58 },
        { x: 178, w: 48, h: 78 },
      ]
      for (const t of towers) {
        ctx.fillStyle = '#1C2630'
        ctx.fillRect(bx + t.x, GROUND_Y - t.h, t.w, t.h)
        // Lit office window grid
        ctx.fillStyle = accent
        for (let wy = GROUND_Y - t.h + 8; wy < GROUND_Y - 10; wy += 10) {
          for (let wx = t.x + 6; wx < t.x + t.w - 8; wx += 10) {
            if ((wx + wy) % 3 !== 0) {
              ctx.globalAlpha = 0.28
              ctx.fillRect(bx + wx, wy, 5, 4)
              ctx.globalAlpha = 1
            }
          }
        }
      }
      // Iconic pink-blooming Bengaluru Tabebuia trees along Outer Ring Road
      for (const tx of [10, 118, 224]) {
        ctx.fillStyle = '#78350F'
        ctx.fillRect(bx + tx + 3, GROUND_Y - 10, 2, 10)
        ctx.fillStyle = '#F472B6'
        ctx.fillRect(bx + tx, GROUND_Y - 17, 8, 7)
        ctx.fillStyle = '#FBCFE8'
        ctx.fillRect(bx + tx + 2, GROUND_Y - 19, 4, 3)
      }

      // Signature roof detail (Groww upward bars vs JioHotstar streaming play billboard)
      if (stopId === 'groww') {
        ctx.fillStyle = '#34D399'
        ctx.fillRect(bx + 78, GROUND_Y - 94, 4, 8)
        ctx.fillRect(bx + 86, GROUND_Y - 98, 4, 12)
        ctx.fillRect(bx + 94, GROUND_Y - 104, 4, 18)
      } else {
        // Streaming play-button rooftop billboard (▶)
        ctx.fillStyle = '#312E81'
        ctx.fillRect(bx + 78, GROUND_Y - 102, 24, 14)
        ctx.fillStyle = '#818CF8'
        ctx.fillRect(bx + 79, GROUND_Y - 101, 22, 12)
        // Crisp white play triangle
        ctx.fillStyle = '#FAFAFA'
        ctx.fillRect(bx + 87, GROUND_Y - 99, 2, 8)
        ctx.fillRect(bx + 89, GROUND_Y - 98, 2, 6)
        ctx.fillRect(bx + 91, GROUND_Y - 97, 2, 4)
        ctx.fillRect(bx + 93, GROUND_Y - 96, 2, 2)
      }
    }
  } else {
    // Cambridge: King's Parade & King's College Chapel Gothic Spires
    for (let rep = -1; rep <= 2; rep++) {
      const bx = rep * 240 - farOffset
      // King's College Chapel nave body
      ctx.fillStyle = '#272E36'
      ctx.fillRect(bx + 54, GROUND_Y - 58, 126, 58)
      // Tall Gothic stained-glass bays (warm golden glow)
      for (let gx = 64; gx <= 162; gx += 18) {
        ctx.fillStyle = 'rgba(251, 191, 36, 0.32)'
        ctx.fillRect(bx + gx, GROUND_Y - 46, 8, 32)
        ctx.fillRect(bx + gx + 2, GROUND_Y - 50, 4, 4)
      }
      // Four unmistakable corner pinnacles / spires of King's College Chapel
      ctx.fillStyle = '#363F4A'
      for (const sx of [50, 174]) {
        ctx.fillRect(bx + sx, GROUND_Y - 86, 10, 86)
        ctx.fillRect(bx + sx + 2, GROUND_Y - 96, 6, 10)
        ctx.fillStyle = '#10B981'
        ctx.fillRect(bx + sx + 4, GROUND_Y - 102, 2, 6)
        ctx.fillStyle = '#363F4A'
      }
      // Smaller King's Parade historic gables on left
      ctx.fillStyle = '#1E242B'
      ctx.fillRect(bx + 8, GROUND_Y - 36, 36, 36)
      ctx.fillStyle = 'rgba(251, 191, 36, 0.4)'
      ctx.fillRect(bx + 14, GROUND_Y - 26, 6, 8)
      ctx.fillRect(bx + 28, GROUND_Y - 26, 6, 8)
    }
  }

  // Ground road / cobblestone strip
  ctx.fillStyle = pal.ground
  ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y)
  ctx.fillStyle = pal.curb
  ctx.globalAlpha = 0.55
  ctx.fillRect(0, GROUND_Y, CANVAS_W, 2)
  ctx.globalAlpha = 1

  // Scrolling ground dashes / cobblestones
  const groundOffset = Math.floor(scrollX) % 32
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
  for (let gx = -32; gx < CANVAS_W + 32; gx += 32) {
    ctx.fillRect(gx - groundOffset, GROUND_Y + 8, 12, 2)
    ctx.fillRect(gx - groundOffset + 18, GROUND_Y + 15, 8, 2)
  }

  // Foreground Live Weather Particle Layer (Fog / Rain / Snow / Storm)
  if (weather === 'fog') {
    const mistShift = Math.floor(frame * 0.35) % 160
    ctx.fillStyle = 'rgba(226, 232, 240, 0.16)'
    for (let mx = -160; mx < CANVAS_W + 160; mx += 160) {
      ctx.fillRect(mx - mistShift, GROUND_Y - 26, 110, 6)
      ctx.fillRect(mx - mistShift + 44, GROUND_Y - 14, 96, 5)
    }
  } else if (weather === 'rain' || weather === 'storm') {
    ctx.fillStyle = 'rgba(186, 230, 253, 0.55)'
    for (let i = 0; i < 28; i++) {
      const rx = ((i * 53 - frame * 5) % CANVAS_W + CANVAS_W) % CANVAS_W
      const ry = ((i * 37 + frame * 7) % (GROUND_Y - 4))
      ctx.fillRect(rx, ry, 1, 6)
    }
  } else if (weather === 'snow') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 47 - frame * 0.9 + Math.sin(frame * 0.05 + i) * 6) % CANVAS_W + CANVAS_W) % CANVAS_W
      const sy = ((i * 29 + frame * 1.1) % (GROUND_Y - 2))
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2)
    }
  }
}

function drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle, frame: number) {
  const { x, y, kind } = obs
  if (kind === 'monkey') {
    // Nainital Mall Road Himalayan monkey (sitting with curled tail!)
    ctx.fillStyle = '#92400E'
    ctx.fillRect(x + 4, y + 6, 8, 10)
    ctx.fillRect(x + 5, y + 1, 6, 5)
    // Light face & belly
    ctx.fillStyle = '#F5CBA7'
    ctx.fillRect(x + 5, y + 2, 4, 3)
    ctx.fillRect(x + 5, y + 8, 4, 5)
    // Dark eye
    ctx.fillStyle = '#09090B'
    ctx.fillRect(x + 6, y + 3, 1, 1)
    // Curled tail sticking up behind
    ctx.fillStyle = '#78350F'
    ctx.fillRect(x + 12, y + 12, 3, 2)
    ctx.fillRect(x + 14, y + 7, 2, 6)
    ctx.fillRect(x + 12, y + 6, 3, 2)
  } else if (kind === 'log') {
    // Nainital fallen Himalayan pine log with frost/needles
    ctx.fillStyle = '#78350F'
    ctx.fillRect(x, y + 4, 20, 10)
    ctx.fillStyle = '#B45309'
    ctx.fillRect(x + 2, y + 6, 14, 3)
    ctx.fillStyle = '#38BDF8'
    ctx.fillRect(x + 4, y + 2, 8, 2)
    ctx.fillStyle = '#10B981'
    ctx.fillRect(x + 13, y, 5, 4)
  } else if (kind === 'auto') {
    // Hyderabad yellow & black auto-rickshaw
    ctx.fillStyle = '#FACC15'
    ctx.fillRect(x + 2, y + 6, 22, 10)
    ctx.fillStyle = '#18181B'
    ctx.fillRect(x + 4, y, 16, 7)
    ctx.fillStyle = '#BAE6FD'
    ctx.fillRect(x + 6, y + 2, 6, 4)
    ctx.fillStyle = '#E4E4E7'
    ctx.fillRect(x + 4, y + 16, 5, 4)
    ctx.fillRect(x + 17, y + 16, 5, 4)
  } else if (kind === 'biryani') {
    // Steaming copper Hyderabadi Biryani handi!
    const steam = Math.floor(frame / 12) % 2
    ctx.fillStyle = 'rgba(250, 250, 250, 0.55)'
    ctx.fillRect(x + 6 + steam, y, 2, 3)
    ctx.fillRect(x + 11 - steam, y + 1, 2, 3)
    // Handi rim & sealed dough/lid
    ctx.fillStyle = '#FDE68A'
    ctx.fillRect(x + 4, y + 5, 10, 2)
    // Rounded copper pot belly
    ctx.fillStyle = '#D97706'
    ctx.fillRect(x + 2, y + 7, 14, 7)
    ctx.fillRect(x + 4, y + 14, 10, 3)
    ctx.fillStyle = '#F59E0B'
    ctx.fillRect(x + 4, y + 9, 4, 3)
  } else if (kind === 'cone') {
    // Bengaluru Outer Ring Road traffic cone & barricade
    ctx.fillStyle = '#F97316'
    ctx.fillRect(x + 5, y, 4, 5)
    ctx.fillRect(x + 3, y + 5, 8, 6)
    ctx.fillRect(x + 1, y + 11, 12, 7)
    ctx.fillStyle = '#FAFAFA'
    ctx.fillRect(x + 3, y + 7, 8, 3)
  } else if (kind === 'coffee') {
    // Bengaluru brass South Indian filter coffee davara tumbler!
    const steam = Math.floor(frame / 12) % 2
    ctx.fillStyle = 'rgba(250, 250, 250, 0.55)'
    ctx.fillRect(x + 6 + steam, y, 2, 3)
    ctx.fillRect(x + 10 - steam, y + 1, 2, 2)
    // Frothy white filter coffee top
    ctx.fillStyle = '#FEF3C7'
    ctx.fillRect(x + 5, y + 4, 8, 2)
    // Brass tumbler
    ctx.fillStyle = '#F59E0B'
    ctx.fillRect(x + 5, y + 6, 8, 8)
    ctx.fillStyle = '#FDE047'
    ctx.fillRect(x + 6, y + 7, 2, 5)
    // Brass davara bowl underneath
    ctx.fillStyle = '#D97706'
    ctx.fillRect(x + 2, y + 13, 14, 5)
  } else if (kind === 'bike') {
    // Cambridge parked bicycle with front wicker basket
    ctx.fillStyle = '#E4E4E7'
    ctx.fillRect(x + 1, y + 10, 7, 7)
    ctx.fillRect(x + 16, y + 10, 7, 7)
    ctx.fillStyle = '#09090B'
    ctx.fillRect(x + 3, y + 12, 3, 3)
    ctx.fillRect(x + 18, y + 12, 3, 3)
    ctx.fillStyle = '#10B981'
    ctx.fillRect(x + 5, y + 6, 14, 2)
    ctx.fillRect(x + 15, y + 2, 2, 9)
    ctx.fillRect(x + 8, y + 4, 2, 7)
    // Front wicker basket
    ctx.fillStyle = '#D97706'
    ctx.fillRect(x + 18, y + 4, 5, 4)
  } else {
    // Low-flying Cambridge Cam goose (Chrome Dino pterodactyl nod!)
    const wingUp = Math.floor(frame / 10) % 2 === 0
    ctx.fillStyle = '#FAFAFA'
    ctx.fillRect(x + 4, y + 6, 14, 5)
    ctx.fillRect(x, y + 5, 5, 3)
    ctx.fillStyle = '#F59E0B'
    ctx.fillRect(x - 3, y + 6, 3, 2)
    ctx.fillStyle = '#E4E4E7'
    if (wingUp) {
      ctx.fillRect(x + 8, y, 6, 6)
    } else {
      ctx.fillRect(x + 8, y + 11, 6, 5)
    }
  }
}

function drawRunner(
  ctx: CanvasRenderingContext2D,
  y: number,
  frame: number,
  running: boolean,
  jumping: boolean,
  invulnFrames: number,
) {
  if (invulnFrames > 0 && Math.floor(invulnFrames / 4) % 2 === 0) return

  const x = RUNNER_X
  const stride = Math.floor(frame / 6) % 2

  // Backpack
  ctx.fillStyle = '#F59E0B'
  ctx.fillRect(x - 4, y + 7, 4, 8)
  // Hair & Head
  ctx.fillStyle = '#18181B'
  ctx.fillRect(x + 1, y, 8, 3)
  ctx.fillStyle = '#F5CBA7'
  ctx.fillRect(x + 2, y + 3, 7, 5)
  ctx.fillStyle = '#09090B'
  ctx.fillRect(x + 7, y + 4, 2, 2)
  // Jacket
  ctx.fillStyle = '#FAFAFA'
  ctx.fillRect(x + 1, y + 8, 8, 8)
  ctx.fillStyle = '#10B981'
  ctx.fillRect(x + 1, y + 11, 8, 2)
  // Legs
  ctx.fillStyle = '#E4E4E7'
  if (jumping) {
    ctx.fillRect(x + 1, y + 16, 3, 5)
    ctx.fillRect(x + 6, y + 15, 3, 5)
  } else if (!running) {
    ctx.fillRect(x + 2, y + 16, 3, 6)
    ctx.fillRect(x + 6, y + 16, 3, 6)
  } else if (stride === 0) {
    ctx.fillRect(x, y + 16, 3, 6)
    ctx.fillRect(x + 7, y + 16, 3, 5)
  } else {
    ctx.fillRect(x + 2, y + 16, 3, 5)
    ctx.fillRect(x + 5, y + 16, 3, 6)
  }
}

export const JourneyRiverSection: React.FC<{ liveWeather?: CityWeatherMap | null }> = ({
  liveWeather,
}) => {
  const [activeStopId, setActiveStopId] = useState<JourneyStopId>('cambridge')
  const [now, setNow] = useState<Date>(() => new Date())
  const weatherRef = useRef<CityWeatherMap | null>(liveWeather ?? null)
  weatherRef.current = liveWeather ?? null

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(id)
  }, [])
  const [mode, setMode] = useState<'idle' | 'running' | 'gameover'>('idle')
  const [score, setScore] = useState(0)
  const [hiScore, setHiScore] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('nipun_runner_hi_v1') || '0')
      return Number.isFinite(saved) ? saved : 0
    } catch {
      return 0
    }
  })
  const [zoneBanner, setZoneBanner] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const bannerTimerRef = useRef<number | null>(null)
  const pointerStartYRef = useRef<number | null>(null)

  const gameRef = useRef({
    mode: 'idle' as 'idle' | 'running' | 'gameover',
    dist: 0,
    scrollX: 0,
    speed: 3.1,
    runnerY: GROUND_Y - 22,
    vy: 0,
    frame: 0,
    invulnFrames: 0,
    nextObstacleIn: 70,
    obstacles: [] as Obstacle[],
    currentStopId: 'cambridge' as JourneyStopId,
  })

  const showZoneBanner = useCallback((label: string) => {
    if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current)
    setZoneBanner(label)
    bannerTimerRef.current = window.setTimeout(() => {
      setZoneBanner(null)
      bannerTimerRef.current = null
    }, 2200)
  }, [])

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current)
    }
  }, [])

  const startRun = useCallback(() => {
    const g = gameRef.current
    g.mode = 'running'
    g.dist = 0
    g.scrollX = 0
    g.speed = 3.1
    g.runnerY = GROUND_Y - 22
    g.vy = 0
    g.invulnFrames = 0
    g.obstacles = []
    g.nextObstacleIn = 75
    g.currentStopId = 'nainital'
    setActiveStopId('nainital')
    setScore(0)
    setMode('running')
    playRunnerJump()
    showZoneBanner('01 · NAINITAL · 2,084M')
  }, [showZoneBanner])

  const stopRun = useCallback(() => {
    const g = gameRef.current
    g.mode = 'idle'
    g.runnerY = GROUND_Y - 22
    g.vy = 0
    g.obstacles = []
    setMode('idle')
  }, [])

  const jump = useCallback(() => {
    const g = gameRef.current
    if (g.mode !== 'running') {
      startRun()
      return
    }
    const onGround = g.runnerY >= GROUND_Y - 22.5
    if (onGround) {
      g.vy = -8.4
      playRunnerJump()
    }
  }, [startRun])

  const selectStop = (id: JourneyStopId) => {
    const g = gameRef.current
    g.mode = 'idle'
    g.currentStopId = id
    g.runnerY = GROUND_Y - 22
    g.vy = 0
    g.obstacles = []
    setMode('idle')
    setActiveStopId(id)
  }

  // Keyboard support: only intercept Space/ArrowUp while actively running so page scroll never breaks!
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameRef.current.mode !== 'running') return
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
        jump()
      } else if (e.code === 'Escape') {
        stopRun()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [jump, stopRun])

  // Main 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0

    const spawnObstacle = (stopId: JourneyStopId): Obstacle => {
      if (stopId === 'nainital') {
        const isMonkey = Math.random() > 0.45
        return isMonkey
          ? { x: CANVAS_W + 10, y: GROUND_Y - 16, w: 16, h: 16, kind: 'monkey' }
          : { x: CANVAS_W + 10, y: GROUND_Y - 14, w: 20, h: 14, kind: 'log' }
      }
      if (stopId === 'hyderabad') {
        const isAuto = Math.random() > 0.45
        return isAuto
          ? { x: CANVAS_W + 10, y: GROUND_Y - 20, w: 24, h: 20, kind: 'auto' }
          : { x: CANVAS_W + 10, y: GROUND_Y - 17, w: 18, h: 17, kind: 'biryani' }
      }
      if (stopId === 'groww' || stopId === 'jiohotstar') {
        const isCone = Math.random() > 0.45
        return isCone
          ? { x: CANVAS_W + 10, y: GROUND_Y - 18, w: 14, h: 18, kind: 'cone' }
          : { x: CANVAS_W + 10, y: GROUND_Y - 18, w: 18, h: 18, kind: 'coffee' }
      }
      // Cambridge: basket bicycle or low-flying Cam goose
      const isGoose = Math.random() > 0.65
      return isGoose
        ? { x: CANVAS_W + 10, y: GROUND_Y - 34, w: 20, h: 14, kind: 'goose' }
        : { x: CANVAS_W + 10, y: GROUND_Y - 17, w: 24, h: 17, kind: 'bike' }
    }

    const tick = () => {
      const g = gameRef.current
      g.frame += 1

      if (g.mode === 'running') {
        // Gentle speed progression
        g.speed = Math.min(5.2, 3.1 + g.dist * 0.00075)
        g.scrollX += g.speed
        g.dist += g.speed * 0.24

        if (g.frame % 4 === 0) {
          setScore(Math.floor(g.dist))
        }

        // Check city transitions
        const nextStop = getStopForDist(g.dist)
        if (nextStop.id !== g.currentStopId) {
          g.currentStopId = nextStop.id
          setActiveStopId(nextStop.id)
          playRunnerCityChime()
          showZoneBanner(`${nextStop.stage} · ${nextStop.city.toUpperCase()} · ${nextStop.landmark.toUpperCase()}`)
        }

        // Jump physics
        g.vy += 0.46
        g.runnerY += g.vy
        if (g.runnerY >= GROUND_Y - 22) {
          g.runnerY = GROUND_Y - 22
          g.vy = 0
        }

        if (g.invulnFrames > 0) g.invulnFrames -= 1

        // Spawn obstacles
        g.nextObstacleIn -= 1
        if (g.nextObstacleIn <= 0) {
          g.obstacles.push(spawnObstacle(g.currentStopId))
          g.nextObstacleIn = Math.floor(68 + Math.random() * 52)
        }

        // Move & check collisions (forgiving hitbox)
        for (const obs of g.obstacles) {
          obs.x -= g.speed
          const hit =
            g.invulnFrames === 0 &&
            RUNNER_X + 2 < obs.x + obs.w - 3 &&
            RUNNER_X + 9 > obs.x + 3 &&
            g.runnerY + 3 < obs.y + obs.h - 2 &&
            g.runnerY + 21 > obs.y + 3

          if (hit) {
            playRunnerStumble()
            if (g.dist < ENDLESS_DIST) {
              // Zero-friction Story Run: gentle stumble so everyone reaches King's Parade smoothly!
              g.invulnFrames = 44
              g.vy = -4.2
            } else {
              // Endless Mode past Cambridge: classic Chrome Dino Game Over + HI score!
              g.mode = 'gameover'
              setMode('gameover')
              const finalScore = Math.floor(g.dist)
              setScore(finalScore)
              setHiScore((prev) => {
                const next = Math.max(prev, finalScore)
                try {
                  localStorage.setItem('nipun_runner_hi_v1', String(next))
                } catch {
                  // Ignore storage errors
                }
                return next
              })
            }
          }
        }
        g.obstacles = g.obstacles.filter((o) => o.x + o.w > -20)
      }

      // Render crisp pixel frame with real local time-of-day sky & live city weather!
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)
      const activeStopMeta = STOPS.find((s) => s.id === g.currentStopId) ?? STOPS[4]
      const { hour } = getLocalClock(new Date(), activeStopMeta.timeZone)
      const cityWx = weatherRef.current?.[activeStopMeta.weatherKey]?.condition ?? 'clear'
      drawBiomeBackdrop(ctx, g.currentStopId, g.scrollX, g.frame, hour, cityWx)
      for (const obs of g.obstacles) {
        drawObstacle(ctx, obs, g.frame)
      }
      drawRunner(
        ctx,
        Math.round(g.runnerY),
        g.frame,
        g.mode === 'running',
        g.runnerY < GROUND_Y - 23,
        g.invulnFrames,
      )

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [showZoneBanner])

  const current = STOPS.find((s) => s.id === activeStopId) ?? STOPS[STOPS.length - 1]
  const currentClock = getLocalClock(now, current.timeZone)
  const currentWeather = liveWeather?.[current.weatherKey] ?? null
  const storyProgressPct =
    mode === 'idle'
      ? ((STOPS.findIndex((s) => s.id === activeStopId) + 1) / STOPS.length) * 100
      : Math.min(100, (score / ENDLESS_DIST) * 100)

  return (
    <section id="journey" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [02 // THE RUN]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Four Cities, One Track
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          {(mode !== 'idle' || hiScore > 0) && (
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono-code text-[11px] text-[var(--ink-secondary)] tabular-nums">
              {hiScore > 0 ? `HI ${String(hiScore).padStart(4, '0')} · ` : ''}
              {String(score).padStart(4, '0')}M
            </span>
          )}
          <button
            type="button"
            onClick={mode === 'running' ? stopRun : startRun}
            className="inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-pixel text-[10px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] cursor-pointer"
          >
            {mode === 'running' ? (
              <>
                <Square className="h-2.5 w-2.5 fill-current" />
                STOP
              </>
            ) : mode === 'gameover' ? (
              <>
                <RotateCcw className="h-3 w-3" />
                RUN AGAIN
              </>
            ) : (
              <>
                <Play className="h-2.5 w-2.5 fill-current" />
                RUN THE STORY
              </>
            )}
          </button>
        </div>
      </div>

      {/* Dual-Screen Container: Top Pixel Runner Canvas + Docked Chronicle Card */}
      <div className="group overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
        {/* Top Screen: Playable 60fps Pixel Runner (1-BIT at rest -> Color on hover/play!) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="4-city pixel runner game. Press Space or tap to jump."
          onPointerDown={(e) => {
            pointerStartYRef.current = e.clientY
          }}
          onPointerUp={(e) => {
            // Distinguish intentional tap from vertical page scroll on mobile!
            const startY = pointerStartYRef.current
            pointerStartYRef.current = null
            if (startY !== null && Math.abs(e.clientY - startY) > 12) return
            jump()
          }}
          onKeyDown={(e) => {
            if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp') {
              e.preventDefault()
              jump()
            }
          }}
          style={{ touchAction: 'pan-y' }}
          className="relative bg-[#09090B] cursor-pointer select-none focus:outline-none"
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className={`pixel-art block w-full h-auto ${mode === 'running' ? '' : 'mono-to-color'}`}
          />
          <div className="dither-overlay absolute inset-0 pointer-events-none opacity-25" />

          {/* Top-Left Landmark + Live Local Time & Weather Stamp */}
          <div className="pointer-events-none absolute top-2.5 left-3 flex items-center gap-1.5 rounded border border-zinc-700/70 bg-zinc-950/80 px-2 py-0.5 font-mono-code text-[10px] text-zinc-200 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: current.accentHex }}
            />
            <span>{current.landmark}</span>
            <span className="text-zinc-400">· {currentClock.formatted}</span>
            {currentWeather && (
              <span className="hidden sm:inline text-zinc-400">
                · {currentWeather.tempC}°C {currentWeather.label}
              </span>
            )}
          </div>

          {/* Arcade Zone Transition Banner (auto-clears after 2.2s) */}
          {zoneBanner && (
            <div className="pointer-events-none absolute top-2.5 right-3 rounded border border-amber-400/60 bg-zinc-950/85 px-2.5 py-0.5 font-pixel text-[9px] text-amber-300 shadow-lg">
              {zoneBanner}
            </div>
          )}

          {/* Endless Mode Game Over Overlay */}
          {mode === 'gameover' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[1px]">
              <div className="font-pixel text-base sm:text-lg text-white tracking-wider">
                ENDLESS RUN · {score}M
              </div>
              <div className="mt-1 font-mono-code text-[11px] text-zinc-300">
                Tap or press Space to run again
              </div>
            </div>
          )}
        </div>

        {/* Subtle Story Progress Hairline Between Canvas and Chronicle */}
        <div className="h-[2px] w-full bg-[var(--border-subtle)]">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${storyProgressPct}%`,
              backgroundColor: current.accentHex,
            }}
          />
        </div>

        {/* Bottom Screen: Instant City Pills + Docked Story Card (100% skimmable without playing!) */}
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            {STOPS.map((stop) => {
              const isSelected = activeStopId === stop.id
              const label =
                stop.id === 'groww'
                  ? 'BLR · Groww'
                  : stop.id === 'jiohotstar'
                    ? 'BLR · JioHotstar'
                    : stop.id === 'hyderabad'
                      ? 'BITS Hyderabad'
                      : stop.city
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => selectStop(stop.id)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-code text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? stop.accentClass
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="font-pixel text-[8px] opacity-75">{stop.stage}</span>
                  <span>{label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-xs text-[var(--ink-primary)]">
                  {current.place}
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  · {current.city}
                </span>
              </div>
              <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono-code text-[11px] text-[var(--ink-secondary)]">
                {current.role}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {current.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
