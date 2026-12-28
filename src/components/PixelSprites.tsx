import React from 'react'
import type { ProjectSpriteKey } from '../data/portfolio'
import {
  MAP_WIDTH,
  MAP_HEIGHT,
  WORLD_SPANS,
  COUNTRY_SPANS,
  COUNTRY_BOUNDS,
} from '../data/worldMapPixels'

/**
 * Mathematical Bridge (Queens' College, Cambridge) Pixel Panorama
 * Live sky & Queens' College lighting shifts dynamically with real Cambridge time!
 */
export const MathematicalBridgeBackdrop: React.FC<{
  cambridgeHour?: number
  highlightTruss?: boolean
  className?: string
}> = ({ cambridgeHour = 21, highlightTruss = false, className = '' }) => {
  const mode: 'dawn' | 'day' | 'dusk' | 'night' =
    cambridgeHour >= 5 && cambridgeHour <= 8
      ? 'dawn'
      : cambridgeHour >= 9 && cambridgeHour <= 16
        ? 'day'
        : cambridgeHour >= 17 && cambridgeHour <= 19
          ? 'dusk'
          : 'night'

  const sky = {
    dawn: {
      top: '#141633',
      mid: '#31234F',
      low: '#6D3554',
      horizon: '#B46958',
      water: '#162033',
      lit: true,
      stars: true,
    },
    day: {
      top: '#0369A1',
      mid: '#0284C7',
      low: '#38BDF8',
      horizon: '#7DD3FC',
      water: '#0F4C81',
      lit: false,
      stars: false,
    },
    dusk: {
      top: '#141730',
      mid: '#282344',
      low: '#583344',
      horizon: '#A45A3D',
      water: '#151E30',
      lit: true,
      stars: false,
    },
    night: {
      top: '#090B10',
      mid: '#10141F',
      low: '#181E2E',
      horizon: '#1E2638',
      water: '#0D1424',
      lit: true,
      stars: true,
    },
  }[mode]

  const winWarm = sky.lit ? '#F59E0B' : '#1E293B'
  const winGold = sky.lit ? '#FBBF24' : '#334155'
  const plaster = sky.lit ? '#C8BFA8' : '#E7E0CE'

  return (
    <svg
      viewBox="0 0 160 64"
      preserveAspectRatio="xMidYMid slice"
      className={`pixel-art w-full h-full ${className}`}
      aria-label="Pixel art of the Mathematical Bridge and President's Lodge at Queens' College, Cambridge"
    >
      <defs>
        <linearGradient id={`cam-sky-${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="48%" stopColor={sky.mid} />
          <stop offset="82%" stopColor={sky.low} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
      </defs>

      {/* Smooth Blended Live Cambridge Sky */}
      <rect x="0" y="0" width="160" height="40" fill={`url(#cam-sky-${mode})`} />

      {/* Stars & Crescent Moon (Night / Dawn) OR Pixel Clouds & Sun (Day / Dusk) */}
      {sky.stars ? (
        <g>
          <rect x="44" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.7" />
          <rect x="62" y="5" width="1" height="1" fill="#FAFAFA" opacity="0.8" />
          <rect x="96" y="7" width="1" height="1" fill="#FAFAFA" opacity="0.55" />
          <rect x="114" y="9" width="1" height="1" fill="#FAFAFA" opacity="0.65" />
          <rect x="126" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.75" />
          {/* Crescent Moon */}
          <rect x="118" y="6" width="4" height="4" fill="#F4F4F5" />
          <rect x="120" y="6" width="2" height="3" fill={sky.top} />
        </g>
      ) : (
        <g>
          {/* Soft Cambridge pixel clouds */}
          <rect x="46" y="8" width="14" height="3" fill="#FAFAFA" opacity={mode === 'day' ? 0.65 : 0.35} />
          <rect x="49" y="6" width="8" height="2" fill="#FAFAFA" opacity={mode === 'day' ? 0.65 : 0.35} />
          <rect x="100" y="11" width="15" height="3" fill="#FAFAFA" opacity={mode === 'day' ? 0.55 : 0.3} />
          <rect x="104" y="9" width="8" height="2" fill="#FAFAFA" opacity={mode === 'day' ? 0.55 : 0.3} />
          {/* Warm sun disk */}
          <rect x="118" y={mode === 'dusk' ? 14 : 6} width="5" height="5" fill={mode === 'dusk' ? '#FBBF24' : '#FEF08A'} />
        </g>
      )}

      {/* === LEFT BANK: PRESIDENT'S LODGE (c. 1460, Queens' Historic "Dark Side") === */}
      {/* Tall Clustered Tudor Brick Chimneys */}
      <rect x="5" y="3" width="3" height="8" fill="#5C2626" />
      <rect x="4" y="3" width="5" height="1" fill="#7F3636" />
      <rect x="9" y="5" width="2" height="6" fill="#4A1E1E" />
      <rect x="20" y="4" width="3" height="7" fill="#5C2626" />
      <rect x="19" y="4" width="5" height="1" fill="#7F3636" />

      {/* Steep Pitched Tudor Roof */}
      <rect x="0" y="10" width="30" height="3" fill="#2A1F22" />
      <rect x="0" y="12" width="33" height="2" fill="#3B2B2E" />

      {/* Overhanging Black-and-White Half-Timbered Long Gallery (c. 1537) */}
      <rect x="0" y="14" width="34" height="10" fill={plaster} />
      {/* Dark oak vertical & horizontal timber framing */}
      <rect x="0" y="14" width="34" height="1" fill="#272022" />
      <rect x="0" y="23" width="34" height="1" fill="#272022" />
      {[3, 9, 15, 21, 27, 33].map((tx) => (
        <rect key={tx} x={tx} y="14" width="1" height="10" fill="#272022" />
      ))}
      {/* Glowing leaded gallery windows */}
      <rect x="5" y="16" width="3" height="5" fill={winWarm} opacity="0.9" />
      <rect x="11" y="16" width="3" height="5" fill={winGold} opacity="0.8" />
      <rect x="17" y="16" width="3" height="5" fill={winWarm} opacity="0.85" />
      <rect x="23" y="16" width="3" height="5" fill="#18181B" />
      <rect x="29" y="16" width="3" height="5" fill={winGold} opacity="0.85" />

      {/* Deep Red Tudor Brick Lower Storey (Cloister / River Wall) */}
      <rect x="0" y="24" width="30" height="18" fill="#522325" />
      <rect x="0" y="24" width="30" height="1" fill="#3B181A" />
      {/* Brick accents & arched river-level windows */}
      <rect x="4" y="27" width="4" height="5" fill={winGold} opacity="0.75" />
      <rect x="12" y="27" width="4" height="5" fill="#18181B" />
      <rect x="20" y="27" width="4" height="5" fill={winWarm} opacity="0.85" />
      <rect x="8" y="35" width="5" height="6" fill="#271214" />

      {/* === RIGHT BANK: QUEENS' "LIGHT SIDE" (Limestone & Brick Facade) === */}
      <rect x="134" y="6" width="3" height="6" fill="#4A3B3E" />
      <rect x="148" y="5" width="3" height="7" fill="#4A3B3E" />
      <rect x="130" y="11" width="30" height="3" fill="#2E2629" />
      <rect x="130" y="14" width="30" height="28" fill="#322A2D" />
      <rect x="130" y="14" width="30" height="1" fill="#4B4044" />
      {/* Tall Gothic mullioned windows */}
      <rect x="135" y="18" width="3" height="5" fill={winWarm} opacity="0.85" />
      <rect x="143" y="18" width="3" height="5" fill="#18181B" />
      <rect x="151" y="18" width="3" height="5" fill={winGold} opacity="0.8" />
      <rect x="135" y="27" width="3" height="5" fill={winGold} opacity="0.7" />
      <rect x="143" y="27" width="3" height="5" fill={winWarm} opacity="0.85" />
      <rect x="151" y="27" width="3" height="5" fill="#18181B" />

      {/* Soft Willow Silhouettes framing the riverbanks */}
      <rect x="30" y="27" width="9" height="12" fill="#14221B" />
      <rect x="32" y="24" width="5" height="3" fill="#1A2E24" />
      <rect x="121" y="26" width="10" height="13" fill="#14221B" />
      <rect x="123" y="23" width="6" height="3" fill="#1A2E24" />

      {/* River Cam Water */}
      <rect x="0" y="40" width="160" height="24" fill={sky.water} />
      <rect x="0" y="42" width="160" height="4" fill="#131E36" />
      <rect x="0" y="52" width="160" height="12" fill="#0B1120" />
      {/* Subtle mirrored wooden arch reflection in the Cam (above boat lane y=51) */}
      <rect x="52" y="44" width="16" height="1" fill="#785233" opacity="0.28" />
      <rect x="68" y="45" width="24" height="1" fill="#8C623E" opacity="0.32" />
      <rect x="92" y="44" width="16" height="1" fill="#785233" opacity="0.28" />
      {/* Water pixel reflections */}
      <rect x="8" y="45" width="10" height="1" fill="#334155" opacity="0.6" />
      <rect x="134" y="48" width="12" height="1" fill="#475569" opacity="0.5" />
      <rect x="32" y="56" width="18" height="1" fill="#1E293B" />
      <rect x="108" y="57" width="20" height="1" fill="#1E293B" />
      {/* Warm Tudor window reflections in the Cam */}
      <rect x="5" y="44" width="3" height="1" fill="#F59E0B" opacity="0.3" />
      <rect x="20" y="46" width="4" height="1" fill="#F59E0B" opacity="0.25" />
      <rect x="135" y="44" width="3" height="1" fill="#F59E0B" opacity="0.25" />

      {/* THE MATHEMATICAL BRIDGE (1749): Iconic Straight-Timber Tangent & Radial Trusses */}
      {/* Stone abutments */}
      <rect x="26" y="34" width="10" height="12" fill="#3F3F46" />
      <rect x="124" y="34" width="10" height="12" fill="#3F3F46" />

      {/* Lower straight-segment arch curve */}
      <rect x="36" y="36" width="8" height="2" fill="#785233" />
      <rect x="44" y="34" width="10" height="2" fill="#8C623E" />
      <rect x="54" y="32" width="14" height="2" fill="#9C6F47" />
      <rect x="68" y="31" width="24" height="2" fill="#A8794F" />
      <rect x="92" y="32" width="14" height="2" fill="#9C6F47" />
      <rect x="106" y="34" width="10" height="2" fill="#8C623E" />
      <rect x="116" y="36" width="8" height="2" fill="#785233" />

      {/* Sir Isaac Newton Pixel Cameo on the Crest (White Powdered Wig + Red Apple; takes a bite on click!) */}
      <g aria-label="Sir Isaac Newton with a white wig and red apple on the Mathematical Bridge">
        {/* Crisp white Georgian powdered wig (high contrast against dark & day skies!) */}
        <rect x="77" y="13" width="6" height="2" fill="#F4F4F5" />
        <rect x="76" y="15" width="2" height="4" fill="#E4E4E7" />
        <rect x="82" y="15" width="2" height="4" fill="#E4E4E7" />
        {/* Face */}
        <rect x="78" y="15" width="4" height="3" fill="#E5A97C" />
        <rect x="79" y="16" width="1" height="1" fill="#18181B" />
        <rect x="81" y="16" width="1" height="1" fill="#18181B" />
        {/* Georgian coat + crisp white cravat */}
        <rect x="77" y="18" width="6" height="6" fill="#273449" />
        <rect x="79" y="18" width="2" height="3" fill="#FAFAFA" />
        {/* Extended arm & apple: raised to mouth with a crisp bite taken out when clicked! */}
        {highlightTruss ? (
          <>
            <rect x="82" y="18" width="2" height="1" fill="#E5A97C" />
            {/* Bitten red apple with exposed cream flesh on the left edge */}
            <rect x="82" y="16" width="1" height="2" fill="#FEF3C7" />
            <rect x="83" y="16" width="2" height="2" fill="#EF4444" />
            <rect x="83" y="15" width="1" height="1" fill="#22C55E" />
          </>
        ) : (
          <>
            <rect x="83" y="19" width="2" height="1" fill="#E5A97C" />
            <rect x="85" y="17" width="2" height="2" fill="#EF4444" />
            <rect x="86" y="16" width="1" height="1" fill="#22C55E" />
          </>
        )}
      </g>

      {/* Upper handrail arch */}
      <rect x="34" y="29" width="10" height="2" fill={highlightTruss ? '#FACC15' : '#A8794F'} />
      <rect x="44" y="27" width="12" height="2" fill={highlightTruss ? '#FACC15' : '#B8875B'} />
      <rect x="56" y="25" width="14" height="2" fill={highlightTruss ? '#FDE047' : '#C49366'} />
      <rect x="70" y="24" width="20" height="2" fill={highlightTruss ? '#FEF08A' : '#D1A173'} />
      <rect x="90" y="25" width="14" height="2" fill={highlightTruss ? '#FDE047' : '#C49366'} />
      <rect x="104" y="27" width="12" height="2" fill={highlightTruss ? '#FACC15' : '#B8875B'} />
      <rect x="116" y="29" width="10" height="2" fill={highlightTruss ? '#FACC15' : '#A8794F'} />

      {/* Geometric criss-cross Mathematical Bridge straight-timber tangent struts */}
      {[40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y={x > 55 && x < 105 ? 26 : 29}
            width="1"
            height="7"
            fill={highlightTruss ? '#FEF08A' : '#D1A173'}
            opacity="0.95"
          />
          <rect
            x={x + 2}
            y={x > 55 && x < 105 ? 27 : 30}
            width="1"
            height="5"
            fill={highlightTruss ? '#F59E0B' : '#785233'}
            opacity="0.85"
          />
          <rect
            x={x + 4}
            y={x > 55 && x < 105 ? 28 : 31}
            width="2"
            height="1"
            fill={highlightTruss ? '#FDE047' : '#C49366'}
            opacity="0.9"
          />
          {/* Iron coach-bolt pin highlight when Newton myth is revealed! */}
          {highlightTruss && (
            <rect
              x={x}
              y={x > 55 && x < 105 ? 26 : 29}
              width="1"
              height="1"
              fill="#EF4444"
            />
          )}
        </g>
      ))}

    {/* Animated Tiny QCBC Rowing Shell gliding on the Cam */}
    <g className="animate-row-glide">
      {/* Shell hull */}
      <rect x="0" y="51" width="18" height="2" fill="#FAFAFA" />
      <rect x="18" y="52" width="2" height="1" fill="#10B981" />
      {/* Rower silhouette */}
      <rect x="7" y="48" width="2" height="3" fill="#FAFAFA" />
      <rect x="7" y="46" width="2" height="2" fill="#FDBA74" />
      {/* Oar with Queens' dark green tip */}
      <rect x="5" y="50" width="7" height="1" fill="#A1A1AA" />
      <rect x="3" y="51" width="3" height="1" fill="#10B981" />
      {/* Wake ripple */}
      <rect x="-5" y="53" width="6" height="1" fill="#94A3B8" opacity="0.5" />
    </g>

    {/* Subtle warm amber Cam fireflies during Formal Night & Dusk */}
    {(mode === 'night' || mode === 'dusk') && (
      <g>
        <rect
          x="42"
          y="37"
          width="1"
          height="1"
          fill="#FDE047"
          className="animate-firefly"
        />
        <rect
          x="114"
          y="39"
          width="1"
          height="1"
          fill="#FBBF24"
          className="animate-firefly"
          style={{ animationDelay: '1.1s' }}
        />
        <rect
          x="64"
          y="42"
          width="1"
          height="1"
          fill="#FEF08A"
          className="animate-firefly"
          style={{ animationDelay: '2.2s' }}
        />
      </g>
    )}
  </svg>
  )
}

/**
 * Break-the-Frame Pixel Avatar (40x44): Nipun doing keepy-ups with real gravity physics!
 * `ballOffsetY` (px, negative = upward) and `ballRotation` (deg) are driven by a rAF physics loop,
 * while `footLift` (0..1) raises his instep directly underneath the ball on each tap.
 */
export const PixelHeroAvatar: React.FC<{
  className?: string
  ballOffsetY?: number
  ballOffsetX?: number
  ballRotation?: number
  footLift?: number
  activeFoot?: 'left' | 'right'
}> = ({
  className = '',
  ballOffsetY = 0,
  ballOffsetX = 0,
  ballRotation = 0,
  footLift = 0,
  activeFoot = 'right',
}) => {
  const isTapping = footLift > 0.2
  const liftPx = Math.round(footLift * 4)
  const leftLift = activeFoot === 'left' ? liftPx : 0
  const rightLift = activeFoot === 'right' ? liftPx : 0

  return (
    <svg
      viewBox="0 0 40 44"
      className={`pixel-art overflow-visible ${className}`}
      aria-label="Pixel avatar of Nipun doing keepy-ups with a football"
    >
      {/* === HEAD & HAIR (x=8..23, y=4..16) === */}
      <rect x="11" y="4" width="9" height="1" fill="#09090B" />
      <rect x="9" y="5" width="13" height="2" fill="#09090B" />
      <rect x="8" y="7" width="15" height="3" fill="#09090B" />
      <rect x="11" y="5" width="9" height="2" fill="#18181B" />
      <rect x="9" y="7" width="13" height="2" fill="#27272A" />
      <rect x="12" y="6" width="4" height="1" fill="#52525B" />

      {/* Face */}
      <rect x="9" y="9" width="13" height="8" fill="#09090B" />
      <rect x="10" y="9" width="11" height="7" fill="#E5A97C" />
      {/* Eyes tracking the ball (subtle glance left/right) */}
      <rect x={activeFoot === 'left' && isTapping ? 12 : 13} y="11" width="2" height="2" fill="#09090B" />
      <rect x={activeFoot === 'left' && isTapping ? 17 : 18} y="11" width="2" height="2" fill="#09090B" />
      <rect x={activeFoot === 'left' && isTapping ? 12 : 14} y="11" width="1" height="1" fill="#FAFAFA" />
      <rect x={activeFoot === 'left' && isTapping ? 17 : 19} y="11" width="1" height="1" fill="#FAFAFA" />
      {/* Confident grin */}
      <rect x="14" y="14" width="4" height="1" fill="#7C2D12" />
      <rect x="15" y="14" width="2" height="1" fill="#FAFAFA" />

      {/* Neck */}
      <rect x="13" y="16" width="5" height="2" fill="#09090B" />
      <rect x="14" y="16" width="3" height="2" fill="#D29164" />

      {/* === MANCHESTER UNITED RED JERSEY === */}
      <rect x="8" y="18" width="15" height="11" fill="#09090B" />
      <rect x="9" y="19" width="13" height="9" fill="#DA291C" />
      {/* Classic crisp white collar & subtle gold crest pixel */}
      <rect x="13" y="18" width="5" height="2" fill="#FAFAFA" />
      <rect x="18" y="21" width="2" height="2" fill="#FACC15" />
      {/* Classic white shoulder stripes */}
      <rect x="9" y="19" width="3" height="1" fill="#FAFAFA" />
      <rect x="19" y="19" width="3" height="1" fill="#FAFAFA" />
      {/* Subtle dark hem trim */}
      <rect x="9" y="27" width="13" height="1" fill="#991B1B" />

      {/* === ARMS OUT FOR BALANCE (red sleeves + alternating tilt with active leg) === */}
      <rect x="4" y={isTapping && activeFoot === 'right' ? 19 : 21} width="5" height="4" fill="#09090B" />
      <rect x="5" y={isTapping && activeFoot === 'right' ? 20 : 22} width="4" height="2" fill="#DA291C" />
      <rect x="4" y={isTapping && activeFoot === 'right' ? 20 : 22} width="2" height="2" fill="#E5A97C" />

      <rect x="22" y={isTapping && activeFoot === 'left' ? 18 : 20} width="5" height="4" fill="#09090B" />
      <rect x="22" y={isTapping && activeFoot === 'left' ? 19 : 21} width="3" height="2" fill="#DA291C" />
      <rect x="25" y={isTapping && activeFoot === 'left' ? 19 : 21} width="2" height="2" fill="#E5A97C" />

      {/* === CLASSIC WHITE MAN UTD SHORTS === */}
      <rect x="9" y="28" width="13" height="5" fill="#09090B" />
      <rect x="10" y="29" width="11" height="3" fill="#FAFAFA" />
      <rect x="10" y="31" width="5" height="1" fill="#DA291C" opacity="0.85" />
      <rect x="16" y="31" width="5" height="1" fill="#DA291C" opacity="0.85" />

      {/* === LEFT LEG & BOOT (lifts out when activeFoot === 'left') === */}
      {leftLift > 0 ? (
        <g transform={`translate(0, ${-leftLift})`}>
          <rect x="8" y="31" width="5" height="4" fill="#09090B" />
          <rect x="9" y="32" width="3" height="2" fill="#E5A97C" />
          <rect x="7" y="34" width="4" height="4" fill="#09090B" />
          <rect x="8" y="35" width="2" height="2" fill="#FAFAFA" />
          <rect x="2" y="36" width="8" height="3" fill="#09090B" />
          <rect x="3" y="37" width="6" height="1" fill="#DA291C" />
        </g>
      ) : (
        <g>
          <rect x="10" y="32" width="4" height="7" fill="#09090B" />
          <rect x="11" y="33" width="2" height="3" fill="#E5A97C" />
          <rect x="11" y="36" width="2" height="3" fill="#FAFAFA" />
          <rect x="9" y="39" width="6" height="3" fill="#09090B" />
          <rect x="10" y="40" width="4" height="1" fill="#DA291C" />
        </g>
      )}

      {/* === RIGHT LEG & BOOT (lifts out when activeFoot === 'right' or at rest) === */}
      {leftLift > 0 ? (
        <g>
          <rect x="17" y="32" width="4" height="7" fill="#09090B" />
          <rect x="18" y="33" width="2" height="3" fill="#E5A97C" />
          <rect x="18" y="36" width="2" height="3" fill="#FAFAFA" />
          <rect x="16" y="39" width="6" height="3" fill="#09090B" />
          <rect x="17" y="40" width="4" height="1" fill="#DA291C" />
        </g>
      ) : (
        <g transform={`translate(0, ${-rightLift})`}>
          <rect x="18" y="31" width="5" height="4" fill="#09090B" />
          <rect x="19" y="32" width="3" height="2" fill="#E5A97C" />
          <rect x="20" y="34" width="4" height="4" fill="#09090B" />
          <rect x="21" y="35" width="2" height="2" fill="#FAFAFA" />
          <rect x="21" y="36" width="8" height="3" fill="#09090B" />
          <rect x="22" y="37" width="6" height="1" fill="#DA291C" />
        </g>
      )}

      {/* === CLASSIC FOOTBALL (10x10) ARCING BETWEEN LEFT & RIGHT INSTEP === */}
      <g transform={`translate(${ballOffsetX}, ${ballOffsetY})`}>
        <g transform={`rotate(${ballRotation} 26 31)`}>
          {/* Crisp black outer outline */}
          <rect x="23" y="26" width="6" height="10" fill="#09090B" />
          <rect x="22" y="27" width="8" height="8" fill="#09090B" />
          <rect x="21" y="28" width="10" height="6" fill="#09090B" />
          {/* Bright white panels */}
          <rect x="23" y="27" width="6" height="8" fill="#FAFAFA" />
          <rect x="22" y="28" width="8" height="6" fill="#FAFAFA" />
          {/* Classic black pentagons */}
          <rect x="25" y="30" width="2" height="2" fill="#18181B" />
          <rect x="23" y="27" width="2" height="2" fill="#18181B" />
          <rect x="27" y="27" width="2" height="2" fill="#18181B" />
          <rect x="23" y="33" width="2" height="2" fill="#18181B" />
          <rect x="27" y="33" width="2" height="2" fill="#18181B" />
          <rect x="22" y="30" width="1" height="2" fill="#18181B" />
          <rect x="29" y="30" width="1" height="2" fill="#18181B" />
        </g>
      </g>
    </svg>
  )
}

/**
 * Hero Overlapping Mastery Badges (16x16)
 */
export const BadgeBuilder: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`}>
    <rect x="2" y="3" width="12" height="9" fill="#18181B" />
    <rect x="3" y="4" width="10" height="7" fill="#09090B" />
    <rect x="2" y="3" width="12" height="1" fill="#38BDF8" />
    <rect x="4" y="6" width="2" height="1" fill="#38BDF8" />
    <rect x="6" y="7" width="1" height="1" fill="#38BDF8" />
    <rect x="4" y="8" width="2" height="1" fill="#38BDF8" />
    <rect x="8" y="8" width="4" height="1" fill="#FAFAFA" />
    <rect x="5" y="12" width="6" height="2" fill="#71717A" />
  </svg>
)

export const BadgeRowing: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`}>
    {/* Crossed QCBC Oars */}
    <rect x="2" y="2" width="3" height="2" fill="#10B981" />
    <rect x="4" y="4" width="2" height="2" fill="#FAFAFA" />
    <rect x="6" y="6" width="2" height="2" fill="#D4D4D8" />
    <rect x="8" y="8" width="2" height="2" fill="#D4D4D8" />
    <rect x="10" y="10" width="2" height="2" fill="#A1A1AA" />
    <rect x="12" y="12" width="2" height="2" fill="#71717A" />

    <rect x="11" y="2" width="3" height="2" fill="#10B981" />
    <rect x="10" y="4" width="2" height="2" fill="#FAFAFA" />
    <rect x="8" y="6" width="2" height="2" fill="#D4D4D8" />
    <rect x="6" y="8" width="2" height="2" fill="#D4D4D8" />
    <rect x="4" y="10" width="2" height="2" fill="#A1A1AA" />
    <rect x="2" y="12" width="2" height="2" fill="#71717A" />
  </svg>
)

export const BadgeFootball: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`}>
    <rect x="5" y="2" width="6" height="12" fill="#FAFAFA" />
    <rect x="3" y="4" width="10" height="8" fill="#FAFAFA" />
    <rect x="2" y="5" width="12" height="6" fill="#FAFAFA" />
    {/* Classic pentagons + subtle Man Utd red core */}
    <rect x="6" y="6" width="4" height="4" fill="#DA291C" />
    <rect x="7" y="7" width="2" height="2" fill="#18181B" />
    <rect x="6" y="2" width="4" height="2" fill="#18181B" />
    <rect x="6" y="12" width="4" height="2" fill="#18181B" />
    <rect x="2" y="6" width="2" height="4" fill="#18181B" />
    <rect x="12" y="6" width="2" height="4" fill="#18181B" />
  </svg>
)

export const BadgeTennis: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`}>
    {/* Clay court diamond backdrop */}
    <rect x="2" y="11" width="12" height="3" fill="#C25927" />
    <rect x="4" y="12" width="8" height="1" fill="#FAFAFA" opacity="0.7" />
    {/* Pixel Tennis Ball */}
    <rect x="5" y="2" width="6" height="8" fill="#D9F99D" />
    <rect x="4" y="3" width="8" height="6" fill="#BEF264" />
    {/* Curved white seam */}
    <rect x="5" y="4" width="1" height="4" fill="#FAFAFA" />
    <rect x="10" y="4" width="1" height="4" fill="#FAFAFA" />
    <rect x="6" y="5" width="1" height="2" fill="#FAFAFA" />
    <rect x="9" y="5" width="1" height="2" fill="#FAFAFA" />
  </svg>
)

export const BadgeStrat: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Fender Stratocaster">
    {/* Maple headstock (top-right) */}
    <rect x="12" y="1" width="3" height="2" fill="#FDE047" />
    <rect x="11" y="2" width="2" height="2" fill="#EAB308" />
    {/* Tuning pegs */}
    <rect x="12" y="0" width="1" height="1" fill="#E4E4E7" />
    <rect x="14" y="0" width="1" height="1" fill="#E4E4E7" />
    {/* Rosewood neck running diagonally */}
    <rect x="10" y="3" width="2" height="2" fill="#78350F" />
    <rect x="9" y="4" width="2" height="2" fill="#78350F" />
    <rect x="8" y="5" width="2" height="2" fill="#78350F" />
    <rect x="7" y="6" width="2" height="2" fill="#78350F" />
    {/* Strings / fret glint */}
    <rect x="10" y="4" width="1" height="1" fill="#E4E4E7" />
    <rect x="8" y="6" width="1" height="1" fill="#E4E4E7" />
    {/* Double-cutaway Sunburst Strat body (bottom-left) */}
    <rect x="4" y="6" width="2" height="2" fill="#9A3412" />
    <rect x="8" y="8" width="2" height="2" fill="#9A3412" />
    <rect x="3" y="8" width="7" height="5" fill="#9A3412" />
    <rect x="2" y="9" width="7" height="5" fill="#9A3412" />
    <rect x="3" y="13" width="5" height="2" fill="#9A3412" />
    {/* Warm sunburst amber center */}
    <rect x="3" y="9" width="5" height="4" fill="#EA580C" />
    {/* Crisp white Strat pickguard */}
    <rect x="5" y="8" width="3" height="3" fill="#FAFAFA" />
    <rect x="4" y="10" width="3" height="2" fill="#FAFAFA" />
    {/* Bridge & pickup accents */}
    <rect x="6" y="9" width="1" height="1" fill="#27272A" />
    <rect x="4" y="11" width="2" height="1" fill="#D4D4D8" />
  </svg>
)

export const BadgeGlobe: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Pixel world globe">
    {/* Ocean sphere */}
    <rect x="5" y="1" width="6" height="14" fill="#0284C7" />
    <rect x="3" y="2" width="10" height="12" fill="#0284C7" />
    <rect x="2" y="3" width="12" height="10" fill="#0369A1" />
    <rect x="1" y="5" width="14" height="6" fill="#0369A1" />
    {/* Bright ocean highlight */}
    <rect x="4" y="3" width="4" height="2" fill="#38BDF8" />
    {/* Pixel continents (Americas, Europe/Africa, Asia) */}
    <rect x="3" y="4" width="3" height="3" fill="#4ADE80" />
    <rect x="4" y="7" width="2" height="4" fill="#22C55E" />
    <rect x="8" y="3" width="4" height="3" fill="#4ADE80" />
    <rect x="9" y="6" width="3" height="5" fill="#22C55E" />
    <rect x="11" y="5" width="3" height="3" fill="#38BDF8" />
    {/* Crisp equator / highlight glint */}
    <rect x="2" y="8" width="12" height="1" fill="#FAFAFA" opacity="0.2" />
  </svg>
)

/**
 * Project Build Deck Pixel Icons (24x24)
 */
export const ProjectSprite: React.FC<{ sprite: ProjectSpriteKey; className?: string }> = ({
  sprite,
  className = '',
}) => {
  switch (sprite) {
    case 'readingmap':
      return (
        <svg viewBox="0 0 24 24" className={`pixel-art ${className}`}>
          {/* Folded treasure map */}
          <rect x="3" y="5" width="6" height="14" fill="#E4E4E7" />
          <rect x="9" y="4" width="6" height="14" fill="#D4D4D8" />
          <rect x="15" y="5" width="6" height="14" fill="#E4E4E7" />
          {/* Dotted route */}
          <rect x="5" y="14" width="2" height="2" fill="#38BDF8" />
          <rect x="8" y="12" width="2" height="2" fill="#38BDF8" />
          <rect x="11" y="10" width="2" height="2" fill="#38BDF8" />
          <rect x="14" y="11" width="2" height="2" fill="#38BDF8" />
          {/* X marks the idea */}
          <rect x="17" y="8" width="1" height="1" fill="#EF4444" />
          <rect x="19" y="8" width="1" height="1" fill="#EF4444" />
          <rect x="18" y="9" width="1" height="1" fill="#EF4444" />
          <rect x="17" y="10" width="1" height="1" fill="#EF4444" />
          <rect x="19" y="10" width="1" height="1" fill="#EF4444" />
        </svg>
      )
    case 'podmind':
      return (
        <svg viewBox="0 0 24 24" className={`pixel-art ${className}`}>
          {/* Studio Microphone + Brainwave */}
          <rect x="9" y="4" width="6" height="9" fill="#A78BFA" />
          <rect x="10" y="3" width="4" height="1" fill="#C4B5FD" />
          <rect x="10" y="6" width="4" height="1" fill="#18181B" />
          <rect x="10" y="8" width="4" height="1" fill="#18181B" />
          <rect x="10" y="10" width="4" height="1" fill="#18181B" />
          {/* Mic cradle */}
          <rect x="7" y="10" width="1" height="4" fill="#FAFAFA" />
          <rect x="16" y="10" width="1" height="4" fill="#FAFAFA" />
          <rect x="8" y="14" width="8" height="1" fill="#FAFAFA" />
          <rect x="11" y="15" width="2" height="4" fill="#A1A1AA" />
          <rect x="8" y="19" width="8" height="2" fill="#FAFAFA" />
          {/* Sound waves */}
          <rect x="4" y="6" width="1" height="5" fill="#C4B5FD" />
          <rect x="19" y="6" width="1" height="5" fill="#C4B5FD" />
        </svg>
      )
    case 'jobpilot':
      return (
        <svg viewBox="0 0 24 24" className={`pixel-art ${className}`}>
          {/* Compass / Radar */}
          <rect x="7" y="3" width="10" height="18" fill="#27272A" />
          <rect x="5" y="5" width="14" height="14" fill="#27272A" />
          <rect x="3" y="7" width="18" height="10" fill="#27272A" />
          <rect x="7" y="5" width="10" height="14" fill="#09090B" />
          <rect x="5" y="7" width="14" height="10" fill="#09090B" />
          {/* Needle pointing NE */}
          <rect x="11" y="11" width="2" height="2" fill="#FAFAFA" />
          <rect x="13" y="9" width="2" height="2" fill="#34D399" />
          <rect x="15" y="7" width="2" height="2" fill="#34D399" />
          <rect x="9" y="13" width="2" height="2" fill="#71717A" />
          <rect x="7" y="15" width="2" height="2" fill="#71717A" />
        </svg>
      )
    case 'youtube-notes':
      return (
        <svg viewBox="0 0 24 24" className={`pixel-art ${className}`}>
          {/* Play Screen + Study Notepad */}
          <rect x="3" y="5" width="18" height="12" fill="#27272A" />
          <rect x="4" y="6" width="16" height="10" fill="#FB7185" />
          {/* Play Triangle */}
          <rect x="10" y="8" width="2" height="6" fill="#FAFAFA" />
          <rect x="12" y="9" width="2" height="4" fill="#FAFAFA" />
          <rect x="14" y="10" width="1" height="2" fill="#FAFAFA" />
          {/* Timestamped notes underneath */}
          <rect x="4" y="18" width="4" height="2" fill="#38BDF8" />
          <rect x="9" y="18" width="11" height="2" fill="#FAFAFA" />
        </svg>
      )
    case 'subtext':
      return (
        <svg viewBox="0 0 24 24" className={`pixel-art ${className}`}>
          {/* Back page/bubble (English source text) */}
          <rect x="3" y="4" width="13" height="10" fill="#E4E4E7" />
          <rect x="5" y="6" width="7" height="1" fill="#27272A" />
          <rect x="5" y="8" width="9" height="1" fill="#71717A" />
          <rect x="5" y="10" width="5" height="1" fill="#71717A" />
          <rect x="4" y="14" width="2" height="2" fill="#E4E4E7" />
          {/* Front immersion overlay bubble (Spanish amber) */}
          <rect x="8" y="10" width="13" height="10" fill="#18181B" />
          <rect x="9" y="11" width="11" height="8" fill="#F59E0B" />
          {/* Crisp ñ / translation glyph inside */}
          <rect x="11" y="13" width="3" height="1" fill="#18181B" />
          <rect x="11" y="15" width="7" height="1" fill="#18181B" />
          <rect x="11" y="17" width="5" height="1" fill="#FEF3C7" />
          <rect x="18" y="19" width="2" height="2" fill="#F59E0B" />
        </svg>
      )
  }
}

/**
 * The Beatles: Abbey Road Pixel Crosswalk Divider
 */
export const AbbeyRoadDivider: React.FC<{ sunny?: boolean; className?: string }> = ({
  sunny = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 180 34"
    className={`pixel-art w-full max-w-[360px] h-auto overflow-visible ${className}`}
    aria-label="Abbey Road pixel crosswalk Easter egg"
  >
    {/* Rising Pixel Sun ("Here Comes the Sun"): compact and elevated above the crosswalk */}
    {sunny && (
      <g transform="translate(148, -5)">
        {/* Crisp tiny rays */}
        <rect x="4" y="-2" width="1" height="2" fill="#FDE047" />
        <rect x="4" y="9" width="1" height="2" fill="#FDE047" />
        <rect x="-2" y="4" width="2" height="1" fill="#FDE047" />
        <rect x="9" y="4" width="2" height="1" fill="#FDE047" />
        <rect x="0" y="0" width="1" height="1" fill="#FACC15" />
        <rect x="8" y="0" width="1" height="1" fill="#FACC15" />
        <rect x="0" y="8" width="1" height="1" fill="#FACC15" />
        <rect x="8" y="8" width="1" height="1" fill="#FACC15" />
        {/* Compact sun core */}
        <rect x="2" y="1" width="5" height="7" fill="#F59E0B" />
        <rect x="1" y="2" width="7" height="5" fill="#FACC15" />
        <rect x="3" y="3" width="3" height="3" fill="#FEF08A" />
      </g>
    )}

    {/* Zebra Crossing Stripes */}
    <rect x="8" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />
    <rect x="36" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />
    <rect x="64" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />
    <rect x="92" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />
    <rect x="120" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />
    <rect x="148" y="28" width="16" height="3" fill={sunny ? '#FDE047' : 'currentColor'} opacity={sunny ? '0.45' : '0.22'} />

    {/* 4 Beatles silhouettes striding right (George, Paul barefoot, Ringo, John in white!) */}
    {/* 1. George (Denim) */}
    <g transform="translate(36, 10)">
      <rect x="3" y="0" width="4" height="4" fill="#18181B" />
      <rect x="4" y="1" width="3" height="3" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#3B82F6" />
      <rect x="2" y="11" width="2" height="6" fill="#2563EB" />
      <rect x="6" y="11" width="2" height="5" fill="#2563EB" />
      <rect x="7" y="16" width="2" height="1" fill="#18181B" />
    </g>

    {/* 2. Paul (Suit, out of step, barefoot!) */}
    <g transform="translate(66, 10)">
      <rect x="3" y="0" width="4" height="4" fill="#27272A" />
      <rect x="4" y="1" width="3" height="3" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#3F3F46" />
      <rect x="1" y="11" width="2" height="6" fill="#3F3F46" />
      <rect x="6" y="11" width="2" height="6" fill="#3F3F46" />
      {/* Barefoot pixels */}
      <rect x="1" y="17" width="2" height="1" fill="#E5A97C" />
      <rect x="6" y="17" width="2" height="1" fill="#E5A97C" />
    </g>

    {/* 3. Ringo (Charcoal suit with crisp lapel contrast so he stays visible on dark backgrounds) */}
    <g transform="translate(96, 10)">
      <rect x="3" y="1" width="4" height="3" fill="#3F3F46" />
      <rect x="4" y="2" width="3" height="2" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#3F3F46" />
      <rect x="4" y="5" width="1" height="4" fill="#FAFAFA" opacity="0.8" />
      <rect x="2" y="11" width="2" height="6" fill="#52525B" />
      <rect x="6" y="11" width="2" height="6" fill="#52525B" />
    </g>

    {/* 4. John (Iconic All-White Suit leading the way) */}
    <g transform="translate(126, 10)">
      <rect x="2" y="0" width="5" height="4" fill="#78350F" />
      <rect x="4" y="1" width="3" height="3" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#FAFAFA" />
      <rect x="2" y="11" width="2" height="6" fill="#FAFAFA" />
      <rect x="6" y="11" width="2" height="6" fill="#F4F4F5" />
    </g>
  </svg>
)

/**
 * Fender Stratocaster Pixel Sprite (24x56)
 * Propped against the bookshelf: monochrome at rest, sunburst + maple on hover!
 */
export const PixelStratocaster: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 56"
    className={`pixel-art ${className}`}
    aria-label="Fender Stratocaster pixel guitar"
  >
    {/* Classic Strat Headstock + 6 inline tuners */}
    <rect x="10" y="1" width="4" height="2" fill="#EAB308" />
    <rect x="10" y="3" width="5" height="5" fill="#FDE047" />
    <rect x="10" y="8" width="3" height="2" fill="#EAB308" />
    {/* 6 inline chrome tuning pegs */}
    <rect x="9" y="2" width="1" height="1" fill="#E4E4E7" />
    <rect x="9" y="3" width="1" height="1" fill="#E4E4E7" />
    <rect x="9" y="4" width="1" height="1" fill="#E4E4E7" />
    <rect x="9" y="5" width="1" height="1" fill="#E4E4E7" />
    <rect x="9" y="6" width="1" height="1" fill="#E4E4E7" />
    <rect x="9" y="7" width="1" height="1" fill="#E4E4E7" />

    {/* Maple Neck + Rosewood Fretboard */}
    <rect x="10" y="10" width="3" height="20" fill="#78350F" />
    <rect x="10" y="10" width="1" height="20" fill="#FDE047" opacity="0.45" />
    {/* Fret dot markers */}
    <rect x="11" y="13" width="1" height="1" fill="#FAFAFA" />
    <rect x="11" y="17" width="1" height="1" fill="#FAFAFA" />
    <rect x="11" y="21" width="1" height="1" fill="#FAFAFA" />
    <rect x="11" y="25" width="1" height="1" fill="#FAFAFA" />

    {/* Iconic Double-Cutaway Strat Body (Sunburst: Dark outer -> Amber -> Gold) */}
    {/* Upper horns */}
    <rect x="6" y="27" width="3" height="6" fill="#7C2D12" />
    <rect x="14" y="29" width="3" height="5" fill="#7C2D12" />
    {/* Main contoured body */}
    <rect x="5" y="32" width="14" height="18" fill="#7C2D12" />
    <rect x="4" y="38" width="16" height="11" fill="#7C2D12" />
    <rect x="6" y="50" width="12" height="3" fill="#7C2D12" />
    {/* Sunburst inner red/amber glow */}
    <rect x="6" y="33" width="12" height="16" fill="#C2410C" />
    <rect x="7" y="35" width="10" height="13" fill="#F59E0B" />

    {/* Classic White Strat Pickguard */}
    <rect x="8" y="31" width="7" height="14" fill="#FAFAFA" />
    <rect x="13" y="36" width="4" height="9" fill="#FAFAFA" />

    {/* 3 Single-Coil Pickups (angled bridge pickup!) */}
    <rect x="9" y="33" width="5" height="2" fill="#27272A" />
    <rect x="9" y="37" width="5" height="2" fill="#27272A" />
    <rect x="9" y="41" width="5" height="2" fill="#27272A" />

    {/* Tremolo Bridge & Whammy Bar */}
    <rect x="9" y="45" width="5" height="2" fill="#A1A1AA" />
    <rect x="14" y="46" width="3" height="1" fill="#E4E4E7" />
    {/* 3 Volume/Tone Knobs */}
    <rect x="15" y="41" width="1" height="1" fill="#D4D4D8" />
    <rect x="15" y="43" width="1" height="1" fill="#D4D4D8" />
    <rect x="14" y="44" width="1" height="1" fill="#D4D4D8" />
  </svg>
)

/**
 * Pixel Cassette Tape (for Podcast Rack)
 */
export const PixelCassette: React.FC<{ accentHex: string; className?: string }> = ({
  accentHex,
  className = '',
}) => (
  <svg viewBox="0 0 40 26" className={`pixel-art ${className}`}>
    {/* Outer shell */}
    <rect x="1" y="1" width="38" height="24" fill="#27272A" />
    <rect x="2" y="2" width="36" height="22" fill="#18181B" />
    {/* Label strip */}
    <rect x="4" y="4" width="32" height="13" fill="#FAFAFA" />
    <rect x="4" y="4" width="32" height="4" fill={accentHex} />
    {/* Tape window */}
    <rect x="9" y="10" width="22" height="6" fill="#09090B" />
    {/* Left & Right Spools */}
    <g className="animate-reel">
      <rect x="12" y="11" width="4" height="4" fill="#E4E4E7" />
      <rect x="13" y="12" width="2" height="2" fill="#18181B" />
    </g>
    <g className="animate-reel">
      <rect x="24" y="11" width="4" height="4" fill="#E4E4E7" />
      <rect x="25" y="12" width="2" height="2" fill="#18181B" />
    </g>
    {/* Tape ribbon */}
    <rect x="17" y="12" width="6" height="2" fill="#52525B" />
    {/* Bottom trapezoid ridge */}
    <rect x="8" y="20" width="24" height="4" fill="#27272A" />
    <rect x="11" y="21" width="2" height="2" fill="#09090B" />
    <rect x="27" y="21" width="2" height="2" fill="#09090B" />
  </svg>
)

/**
 * RHCP 8-Point Pixel Asterisk (Music Easter Egg)
 */
export const PixelRhcpAsterisk: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Red Hot Chili Peppers asterisk">
    {/* Vertical */}
    <rect x="7" y="1" width="2" height="14" fill="#EF4444" />
    {/* Horizontal */}
    <rect x="1" y="7" width="14" height="2" fill="#EF4444" />
    {/* Diagonals */}
    <rect x="3" y="3" width="2" height="2" fill="#EF4444" />
    <rect x="5" y="5" width="2" height="2" fill="#EF4444" />
    <rect x="9" y="9" width="2" height="2" fill="#EF4444" />
    <rect x="11" y="11" width="2" height="2" fill="#EF4444" />
    <rect x="11" y="3" width="2" height="2" fill="#EF4444" />
    <rect x="9" y="5" width="2" height="2" fill="#EF4444" />
    <rect x="5" y="9" width="2" height="2" fill="#EF4444" />
    <rect x="3" y="11" width="2" height="2" fill="#EF4444" />
    {/* Core */}
    <rect x="6" y="6" width="4" height="4" fill="#EF4444" />
  </svg>
)

/**
 * Tiny Pixel Rowing Shell (for Top Scroll Progress Bar)
 */
export const PixelRowingShell: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 14" className={`pixel-art ${className}`} aria-hidden="true">
    {/* Tiny stern wake ripple connecting cleanly into the straight progress line */}
    <rect x="0" y="12" width="3" height="1" fill="currentColor" opacity="0.55" />
    {/* Sleek tapered Cambridge racing shell hull (pointed bow on right, raised stern on left) */}
    <rect x="5" y="9" width="24" height="2" fill="currentColor" />
    <rect x="4" y="10" width="27" height="2" fill="currentColor" />
    <rect x="7" y="12" width="22" height="1" fill="currentColor" opacity="0.8" />
    {/* Pointed bow ball & Queens' emerald racing stripe along the gunwale */}
    <rect x="31" y="10" width="3" height="1" fill="currentColor" />
    <rect x="34" y="10" width="2" height="1" fill="#10B981" />
    <rect x="6" y="10" width="23" height="1" fill="#10B981" />
    {/* Seated rower in the cockpit */}
    <rect x="16" y="3" width="3" height="2" fill="#FDBA74" />
    <rect x="16" y="2" width="3" height="1" fill="currentColor" />
    <rect x="15" y="5" width="4" height="4" fill="currentColor" />
    {/* Diagonal wooden oar shaft + Queens' green blade dipping into the waterline */}
    <rect x="14" y="7" width="3" height="1" fill="#D1A173" />
    <rect x="11" y="8" width="3" height="1" fill="#D1A173" />
    <rect x="8" y="9" width="3" height="1" fill="#D1A173" />
    <rect x="4" y="10" width="4" height="2" fill="#10B981" />
  </svg>
)

/**
 * Rafa Nadal Left-Handed Topspin Forehand Winner on Roland-Garros Clay (32x24)
 * When `swinging` is true, Rafa whips his left-handed buggy-whip forehand overhead
 * and launches a neon-yellow pixel tennis ball across the clay baseline!
 */
export type RafaShot = 'idle' | 'serve' | 'backhand' | 'forehand'

export const PixelRafaForehand: React.FC<{
  shot?: RafaShot
  swinging?: boolean
  className?: string
}> = ({ shot = 'idle', swinging = false, className = '' }) => {
  const activeShot: RafaShot = shot !== 'idle' ? shot : swinging ? 'forehand' : 'idle'

  return (
    <svg
      viewBox="0 0 32 24"
      className={`pixel-art overflow-visible ${className}`}
      aria-label="Rafa Nadal playing a 3-shot clay-court rally: serve, backhand, and forehand winner"
    >
      {/* Roland-Garros Terracotta Clay Court Baseline */}
      <rect x="1" y="19" width="30" height="4" fill="#C25927" />
      <rect x="2" y="20" width="28" height="1" fill="#FAFAFA" opacity="0.8" />

      {/* === PIXEL RAFA NADAL (Left-handed, bandana, sleeveless kit) === */}
      <rect x="8" y="4" width="4" height="4" fill="#E5A97C" />
      <rect x="7" y="3" width="6" height="2" fill="#27272A" />
      {/* Signature white bandana + trailing knot */}
      <rect x="7" y="4" width="6" height="1" fill="#FAFAFA" />
      <rect x="6" y="5" width="1" height="1" fill="#FAFAFA" />

      {/* Sleeveless clay-court kit */}
      <rect x="7" y="8" width="6" height="6" fill="#18181B" />
      <rect x="8" y="9" width="4" height="4" fill="#F97316" />

      {/* Athletic shorts & clay-court stance */}
      <rect x="7" y="14" width="6" height="3" fill="#FAFAFA" />
      <rect x="7" y="17" width="2" height="3" fill="#E5A97C" />
      <rect x="11" y="17" width="2" height="3" fill="#E5A97C" />
      <rect x="6" y="19" width="3" height="1" fill="#FAFAFA" />
      <rect x="11" y="19" width="3" height="1" fill="#FAFAFA" />

      {/* Dynamic Racquet Pose for Serve -> Backhand -> Forehand Winner! */}
      {activeShot === 'serve' ? (
        <g>
          {/* High overhead left-handed trophy serve reach */}
          <rect x="10" y="1" width="2" height="4" fill="#E5A97C" />
          <rect x="11" y="-2" width="1" height="3" fill="#18181B" />
          <rect x="10" y="-5" width="4" height="3" fill="#FACC15" />
          <rect x="11" y="-4" width="2" height="1" fill="#18181B" />
        </g>
      ) : activeShot === 'backhand' ? (
        <g>
          {/* Two-handed backhand drive across the body */}
          <rect x="4" y="9" width="3" height="3" fill="#E5A97C" />
          <rect x="2" y="8" width="2" height="2" fill="#18181B" />
          <rect x="0" y="6" width="3" height="4" fill="#FACC15" />
          <rect x="1" y="7" width="1" height="2" fill="#18181B" />
        </g>
      ) : activeShot === 'forehand' ? (
        <g>
          {/* Left arm whipped high overhead (signature buggy-whip forehand winner!) */}
          <rect x="12" y="5" width="2" height="4" fill="#E5A97C" />
          <rect x="12" y="2" width="1" height="3" fill="#18181B" />
          <rect x="10" y="0" width="5" height="3" fill="#FACC15" />
          <rect x="11" y="1" width="3" height="1" fill="#18181B" />
        </g>
      ) : (
        <g>
          {/* Ready clay-court stance */}
          <rect x="13" y="9" width="2" height="3" fill="#E5A97C" />
          <rect x="15" y="10" width="2" height="1" fill="#18181B" />
          <rect x="17" y="8" width="3" height="4" fill="#FACC15" />
          <rect x="18" y="9" width="1" height="2" fill="#18181B" />
        </g>
      )}

      {/* Neon-Yellow Pixel Tennis Ball Trajectory */}
      {activeShot === 'serve' ? (
        <g className="animate-forehand-winner">
          <rect x="15" y="2" width="2" height="1" fill="#BEF264" opacity="0.55" />
          <rect x="18" y="4" width="2" height="2" fill="#D9F99D" />
        </g>
      ) : activeShot === 'backhand' ? (
        <g className="animate-forehand-winner">
          <rect x="14" y="12" width="3" height="1" fill="#BEF264" opacity="0.55" />
          <rect x="18" y="11" width="2" height="2" fill="#D9F99D" />
        </g>
      ) : activeShot === 'forehand' ? (
        <g className="animate-forehand-winner">
          <rect x="15" y="10" width="2" height="1" fill="#BEF264" opacity="0.65" />
          <rect x="18" y="9" width="2" height="2" fill="#D9F99D" />
        </g>
      ) : (
        <rect x="22" y="11" width="2" height="2" fill="#BEF264" />
      )}
    </svg>
  )
}

/**
 * Rafa Nadal Clay Court 14x Trophy Pixel Sprite
 */
export const PixelClayTrophy: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Rafa Nadal 14x Roland-Garros trophy">
    <rect x="4" y="2" width="8" height="6" fill="#E4E4E7" />
    <rect x="2" y="3" width="2" height="3" fill="#A1A1AA" />
    <rect x="12" y="3" width="2" height="3" fill="#A1A1AA" />
    <rect x="6" y="8" width="4" height="2" fill="#D4D4D8" />
    <rect x="7" y="10" width="2" height="2" fill="#A1A1AA" />
    <rect x="4" y="12" width="8" height="2" fill="#C25927" />
  </svg>
)

/**
 * Pixel Substack Bookmark Icon (monochrome at rest -> Substack Orange #FF6719 on hover)
 */
export const PixelSubstackBookmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Substack">
    <rect x="3" y="2" width="10" height="2" fill="#FF6719" />
    <rect x="3" y="5" width="10" height="2" fill="#FF6719" />
    <rect x="3" y="8" width="10" height="4" fill="#FF6719" />
    <rect x="3" y="12" width="3" height="2" fill="#FF6719" />
    <rect x="10" y="12" width="3" height="2" fill="#FF6719" />
    <rect x="4" y="13" width="2" height="1" fill="#FF6719" />
    <rect x="10" y="13" width="2" height="1" fill="#FF6719" />
  </svg>
)

/**
 * Pixel Lecture Monitor / Play Screen (16x16)
 */
export const PixelLectureMonitor: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="1" y="2" width="14" height="10" fill="#27272A" />
    <rect x="2" y="3" width="12" height="8" fill="#09090B" />
    <rect x="6" y="5" width="2" height="4" fill="#EF4444" />
    <rect x="8" y="6" width="2" height="2" fill="#EF4444" />
    <rect x="6" y="12" width="4" height="1" fill="#71717A" />
    <rect x="4" y="13" width="8" height="1" fill="#A1A1AA" />
  </svg>
)

/**
 * Pixel Open Book (16x16: matches PixelLectureMonitor & PixelHeadphones)
 */
export const PixelOpenBook: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="1" y="3" width="14" height="10" fill="#27272A" />
    <rect x="2" y="4" width="5" height="8" fill="#FAFAFA" />
    <rect x="9" y="4" width="5" height="8" fill="#E4E4E7" />
    <rect x="7" y="4" width="2" height="8" fill="#52525B" />
    {/* Tiny text lines & bookmark ribbon */}
    <rect x="3" y="6" width="3" height="1" fill="#71717A" />
    <rect x="3" y="8" width="3" height="1" fill="#71717A" />
    <rect x="10" y="6" width="3" height="1" fill="#71717A" />
    <rect x="10" y="8" width="3" height="1" fill="#71717A" />
    <rect x="11" y="4" width="1" height="4" fill="#F59E0B" />
  </svg>
)

/**
 * Pixel Studio Headphones (16x16: matches PixelLectureMonitor & PixelOpenBook)
 */
export const PixelHeadphones: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
    {/* Headband arch */}
    <rect x="4" y="2" width="8" height="2" fill="#E4E4E7" />
    <rect x="3" y="4" width="2" height="5" fill="#A1A1AA" />
    <rect x="11" y="4" width="2" height="5" fill="#A1A1AA" />
    {/* Left & Right Earcups */}
    <rect x="2" y="8" width="3" height="5" fill="#27272A" />
    <rect x="3" y="9" width="2" height="3" fill="#38BDF8" />
    <rect x="11" y="8" width="3" height="5" fill="#27272A" />
    <rect x="11" y="9" width="2" height="3" fill="#38BDF8" />
  </svg>
)

/**
 * Pixel-Art Tribute to "The Hunters in the Snow" (1565): Pieter Bruegel the Elder
 * 120x80 crisp pixel composition: winter teal sky, jagged Alpine peaks, frozen skating ponds,
 * gabled Dutch village, inn fire on the left, bare dark winter trees with perched birds,
 * and the 3 hunters with their hounds descending the snowy slope.
 */
export const PixelHuntersInTheSnow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 80"
    preserveAspectRatio="xMidYMid slice"
    className={`pixel-art w-full h-full ${className}`}
    aria-label="Pixel art tribute to The Hunters in the Snow by Pieter Bruegel the Elder"
  >
    {/* Pale Winter Teal-Grey Sky (Bruegel's signature cold sky) */}
    <rect x="0" y="0" width="120" height="32" fill="#8FA8A2" />
    <rect x="0" y="0" width="120" height="12" fill="#7C9690" />
    <rect x="0" y="22" width="120" height="10" fill="#A8BDB7" />

    {/* Jagged Snowy Alpine Peaks (Right & Center Horizon) */}
    <polygon points="70,30 82,11 94,30" fill="#D4DFDC" />
    <polygon points="82,11 87,30 94,30" fill="#6E8580" />
    <polygon points="88,30 100,8 112,30" fill="#E6EEEC" />
    <polygon points="100,8 104,30 112,30" fill="#5D736E" />
    <polygon points="104,30 114,13 120,24 120,30" fill="#DCE5E2" />
    <polygon points="56,30 66,18 76,30" fill="#BACBC7" />

    {/* Distant Snow Hills & Valley Floor */}
    <rect x="0" y="30" width="120" height="50" fill="#D8DFDC" />
    <rect x="44" y="30" width="76" height="18" fill="#C7D2CE" />

    {/* Frozen Dutch Ponds (Deep Bruegel ice-green) */}
    <rect x="52" y="38" width="26" height="11" fill="#5B7872" />
    <rect x="56" y="40" width="18" height="7" fill="#6D8C85" />
    <rect x="84" y="36" width="28" height="14" fill="#536E68" />
    <rect x="88" y="39" width="20" height="8" fill="#66857E" />
    {/* Lower Frozen Mill Pond */}
    <rect x="64" y="54" width="38" height="14" fill="#4D6862" />
    <rect x="70" y="56" width="26" height="10" fill="#607E77" />

    {/* Tiny Skaters on the Ice */}
    <rect x="61" y="42" width="1" height="2" fill="#18181B" />
    <rect x="66" y="44" width="1" height="2" fill="#7C2D12" />
    <rect x="93" y="42" width="1" height="2" fill="#18181B" />
    <rect x="98" y="41" width="1" height="2" fill="#18181B" />
    <rect x="103" y="44" width="1" height="2" fill="#991B1B" />
    <rect x="77" y="60" width="1" height="2" fill="#18181B" />
    <rect x="84" y="62" width="1" height="2" fill="#18181B" />
    <rect x="91" y="59" width="1" height="2" fill="#7C2D12" />

    {/* Snow-Covered Gabled Village & Church Spire in Valley */}
    <rect x="46" y="33" width="10" height="6" fill="#57473E" />
    <polygon points="45,33 51,28 57,33" fill="#EAEFEE" />
    <rect x="74" y="31" width="8" height="6" fill="#4A3D35" />
    <polygon points="73,31 78,27 83,31" fill="#EAEFEE" />
    {/* Village church spire */}
    <rect x="80" y="24" width="2" height="7" fill="#3F352E" />
    <rect x="80" y="21" width="1" height="3" fill="#27272A" />
    {/* Stone Bridge over frozen stream */}
    <rect x="78" y="48" width="10" height="3" fill="#6B5E55" />
    <rect x="78" y="47" width="10" height="1" fill="#EAEFEE" />

    {/* Foreground Snowy Hillside (sweeping diagonally down-right) */}
    <polygon points="0,34 62,56 72,80 0,80" fill="#E6ECEA" />
    <polygon points="0,42 54,60 62,80 0,80" fill="#DCE3E0" />

    {/* Left Inn ("Dit is in den Hert") + Warm Crackling Fire */}
    <rect x="0" y="24" width="16" height="26" fill="#46362C" />
    <polygon points="0,18 18,24 0,24" fill="#EAEFEE" />
    <rect x="3" y="32" width="4" height="5" fill="#1C1917" />
    <rect x="10" y="33" width="3" height="4" fill="#F59E0B" opacity="0.8" />
    {/* Hanging tilted inn sign */}
    <rect x="15" y="27" width="4" height="3" fill="#78350F" />
    {/* Roaring orange fire outside the inn */}
    <rect x="4" y="45" width="7" height="5" fill="#EA580C" />
    <rect x="5" y="43" width="5" height="4" fill="#F59E0B" />
    <rect x="6" y="42" width="3" height="2" fill="#FDE047" />
    {/* Villagers warming by the fire */}
    <rect x="12" y="45" width="2" height="5" fill="#292524" />
    <rect x="1" y="46" width="2" height="4" fill="#292524" />

    {/* Tall Bare Dark Winter Trees framing the left-to-center slope */}
    {/* Tree 1 */}
    <rect x="20" y="4" width="3" height="54" fill="#1C1917" />
    <rect x="14" y="10" width="6" height="1" fill="#1C1917" />
    <rect x="23" y="8" width="8" height="1" fill="#1C1917" />
    <rect x="12" y="18" width="8" height="1" fill="#1C1917" />
    <rect x="23" y="15" width="10" height="1" fill="#1C1917" />
    {/* Tree 2 */}
    <rect x="36" y="2" width="3" height="58" fill="#18181B" />
    <rect x="28" y="9" width="8" height="1" fill="#18181B" />
    <rect x="39" y="6" width="10" height="1" fill="#18181B" />
    <rect x="39" y="14" width="12" height="1" fill="#18181B" />
    <rect x="29" y="20" width="7" height="1" fill="#18181B" />
    {/* Tree 3 */}
    <rect x="52" y="10" width="2" height="48" fill="#27272A" />
    <rect x="46" y="16" width="6" height="1" fill="#27272A" />
    <rect x="54" y="14" width="8" height="1" fill="#27272A" />

    {/* Perched Black Crows & Iconic Flying Bird across the winter sky */}
    <rect x="26" y="7" width="2" height="2" fill="#09090B" />
    <rect x="44" y="5" width="2" height="2" fill="#09090B" />
    <rect x="58" y="13" width="2" height="2" fill="#09090B" />
    {/* Bird mid-flight in open sky */}
    <rect x="69" y="10" width="3" height="1" fill="#09090B" />
    <rect x="67" y="9" width="2" height="1" fill="#09090B" />
    <rect x="72" y="9" width="2" height="1" fill="#09090B" />

    {/* THE THREE HUNTERS descending with pikes/spears */}
    {/* Hunter 1 (leading, dark cloak & pike) */}
    <rect x="41" y="57" width="4" height="11" fill="#1C1917" />
    <rect x="42" y="54" width="3" height="3" fill="#292524" />
    <rect x="40" y="68" width="2" height="5" fill="#292524" />
    <rect x="44" y="68" width="2" height="5" fill="#292524" />
    <rect x="38" y="51" width="1" height="14" fill="#57473E" />

    {/* Hunter 2 (center, brownish-olive coat & fox on pike) */}
    <rect x="29" y="55" width="4" height="11" fill="#44403C" />
    <rect x="30" y="52" width="3" height="3" fill="#1C1917" />
    <rect x="28" y="66" width="2" height="5" fill="#292524" />
    <rect x="32" y="66" width="2" height="5" fill="#292524" />
    <rect x="26" y="49" width="1" height="14" fill="#57473E" />
    <rect x="25" y="56" width="2" height="3" fill="#B45309" />

    {/* Hunter 3 (left, dark silhouette) */}
    <rect x="17" y="56" width="4" height="10" fill="#27272A" />
    <rect x="18" y="53" width="3" height="3" fill="#18181B" />
    <rect x="17" y="66" width="2" height="5" fill="#18181B" />
    <rect x="20" y="66" width="2" height="5" fill="#18181B" />

    {/* Pack of Hunting Hounds trudging through the snow */}
    <rect x="49" y="68" width="5" height="3" fill="#292524" />
    <rect x="49" y="71" width="1" height="2" fill="#292524" />
    <rect x="53" y="71" width="1" height="2" fill="#292524" />

    <rect x="34" y="71" width="5" height="3" fill="#57473E" />
    <rect x="34" y="74" width="1" height="2" fill="#57473E" />
    <rect x="38" y="74" width="1" height="2" fill="#57473E" />

    <rect x="23" y="70" width="5" height="3" fill="#1C1917" />
    <rect x="10" y="68" width="5" height="3" fill="#44403C" />
    <rect x="55" y="73" width="4" height="3" fill="#18181B" />

    {/* Living Bruegel: softly flickering warm inn fire on the left */}
    <g className="animate-fire-flicker">
      <rect x="8" y="45" width="3" height="2" fill="#F97316" />
      <rect x="9" y="44" width="2" height="2" fill="#FACC15" />
    </g>

    {/* Living Bruegel: delicate 1px pixel snow gently drifting across the Alpine valley */}
    <g fill="#FAFAFA" opacity="0.85">
      <rect x="18" y="8" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '0s' }} />
      <rect x="38" y="4" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '1.2s' }} />
      <rect x="58" y="10" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '2.4s' }} />
      <rect x="78" y="6" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '0.8s' }} />
      <rect x="96" y="12" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '3.1s' }} />
      <rect x="110" y="5" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '1.9s' }} />
      <rect x="66" y="2" width="1" height="1" className="animate-snow-drift" style={{ animationDelay: '4.1s' }} />
    </g>
  </svg>
)

/**
 * Steaming Pixel Chai Cup (16x16)
 */
export const PixelChaiCup: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-label="Steaming cup of chai">
    {/* Rising steam */}
    <rect x="5" y="1" width="1" height="2" fill="#A1A1AA" opacity="0.7" />
    <rect x="8" y="2" width="1" height="2" fill="#A1A1AA" opacity="0.85" />
    <rect x="10" y="1" width="1" height="2" fill="#A1A1AA" opacity="0.6" />
    {/* Cup rim & warm masala chai */}
    <rect x="3" y="5" width="9" height="1" fill="#E4E4E7" />
    <rect x="4" y="6" width="7" height="1" fill="#B45309" />
    {/* Cup body */}
    <rect x="3" y="7" width="9" height="6" fill="#FAFAFA" />
    <rect x="4" y="8" width="7" height="4" fill="#D97706" opacity="0.85" />
    {/* Handle */}
    <rect x="12" y="7" width="2" height="1" fill="#E4E4E7" />
    <rect x="13" y="8" width="1" height="3" fill="#E4E4E7" />
    <rect x="12" y="11" width="2" height="1" fill="#E4E4E7" />
    {/* Saucer */}
    <rect x="2" y="13" width="11" height="1" fill="#71717A" />
  </svg>
)

/**
 * Pixel Streak Flame (Duolingo 1,100+ days Spanish streak)
 */
export const PixelFlame: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 12 14" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="5" y="1" width="2" height="2" fill="#F97316" />
    <rect x="4" y="3" width="4" height="2" fill="#F97316" />
    <rect x="3" y="5" width="6" height="4" fill="#EA580C" />
    <rect x="4" y="9" width="4" height="3" fill="#EA580C" />
    <rect x="5" y="6" width="2" height="4" fill="#FACC15" />
  </svg>
)

/**
 * Duolingo / Español Pixel Divider (Sibling to Abbey Road Divider)
 * Crisp pixel owl + 1,100+ flame + stepped milestone trail.
 */
export const DuolingoStreakDivider: React.FC<{ boosted?: boolean; className?: string }> = ({
  boosted = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 180 30"
    className={`pixel-art w-full max-w-[360px] h-auto overflow-visible ${className}`}
    aria-label="Duolingo Spanish 1,100+ day streak pixel divider"
  >
    {/* Subtle pixel milestone dots leading up to the owl */}
    {[14, 24, 34, 44, 54].map((x) => (
      <rect key={x} x={x} y="17" width="4" height="2" fill="currentColor" opacity="0.25" />
    ))}

    {/* Pixel Owl (monochrome at rest -> Duolingo #58CC02 green on hover/boosted) */}
    <g transform={boosted ? 'translate(66, 2)' : 'translate(66, 4)'}>
      {/* Raised celebratory wings when boosted */}
      {boosted && (
        <>
          <rect x="-2" y="5" width="3" height="5" fill="#58CC02" />
          <rect x="17" y="5" width="3" height="5" fill="#58CC02" />
          {/* Golden XP sparks */}
          <rect x="-5" y="1" width="2" height="2" fill="#FACC15" />
          <rect x="20" y="0" width="2" height="2" fill="#FACC15" />
        </>
      )}
      {/* Ear tufts */}
      <rect x="2" y="1" width="3" height="2" fill="#58CC02" />
      <rect x="13" y="1" width="3" height="2" fill="#58CC02" />
      {/* Head & body */}
      <rect x="2" y="3" width="14" height="15" fill="#58CC02" />
      <rect x="1" y="6" width="16" height="10" fill="#58CC02" />
      {/* Lighter belly */}
      <rect x="5" y="13" width="8" height="4" fill="#89E219" />
      {/* Big expressive eyes */}
      <rect x="3" y="5" width="5" height="5" fill="#FAFAFA" />
      <rect x="10" y="5" width="5" height="5" fill="#FAFAFA" />
      <rect x="5" y="7" width="2" height="2" fill="#09090B" />
      <rect x="11" y="7" width="2" height="2" fill="#09090B" />
      {/* Golden beak */}
      <rect x="8" y="9" width="2" height="2" fill="#F59E0B" />
      <rect x="8" y="11" width="2" height="1" fill="#D97706" />
      {/* Feet */}
      <rect x="4" y="18" width="3" height="2" fill="#F59E0B" />
      <rect x="11" y="18" width="3" height="2" fill="#F59E0B" />
    </g>

    {/* Pixel Streak Flame next to owl (blazes taller & brighter when boosted!) */}
    <g transform={boosted ? 'translate(94, 4)' : 'translate(94, 8)'}>
      {boosted && (
        <>
          <rect x="4" y="-2" width="2" height="3" fill="#FDE047" />
          <rect x="1" y="2" width="2" height="2" fill="#F97316" />
          <rect x="7" y="1" width="2" height="2" fill="#FACC15" />
        </>
      )}
      <rect x="4" y="1" width="2" height="2" fill="#F97316" />
      <rect x="3" y="3" width="4" height="3" fill="#F97316" />
      <rect x="2" y="6" width="6" height="5" fill="#EA580C" />
      <rect x="3" y="11" width="4" height="2" fill="#EA580C" />
      <rect x="4" y="7" width="2" height="4" fill="#FACC15" />
    </g>

    {/* Tiny Spanish flag bar (Red / Yellow / Red) */}
    <g transform="translate(112, 12)">
      <rect x="0" y="0" width="12" height="2" fill="#EF4444" />
      <rect x="0" y="2" width="12" height="4" fill="#FACC15" />
      <rect x="0" y="6" width="12" height="2" fill="#EF4444" />
    </g>

    {/* Trailing pixel milestone dots */}
    {[134, 144, 154, 164].map((x) => (
      <rect key={x} x={x} y="17" width="4" height="2" fill="currentColor" opacity="0.25" />
    ))}
  </svg>
)

/**
 * Sir Alex Ferguson Lifting the Premier League Trophy Pixel Divider
 * Sibling to Abbey Road & Duolingo dividers: placed right above [01 // BUILD DECK].
 * Click to make Sir Alex raise the Premier League trophy overhead with golden confetti!
 */
export const SirAlexDivider: React.FC<{ lifting: boolean; className?: string }> = ({
  lifting,
  className = '',
}) => (
  <svg
    viewBox="0 0 180 34"
    className={`pixel-art w-full max-w-[360px] h-auto overflow-visible ${className}`}
    aria-label="Sir Alex Ferguson lifting the Premier League trophy"
  >
    {/* Subtle touchline dashes on left & right */}
    {[12, 24, 36, 48, 60].map((x) => (
      <rect key={x} x={x} y="27" width="6" height="2" fill="currentColor" opacity="0.22" />
    ))}
    {[114, 126, 138, 150, 162].map((x) => (
      <rect key={x} x={x} y="27" width="6" height="2" fill="currentColor" opacity="0.22" />
    ))}

    {/* === SIR ALEX FERGUSON (Center, x=83..97) === */}
    <g transform="translate(83, 9)">
      {/* Iconic swept silver-grey hair */}
      <rect x="4" y="1" width="6" height="2" fill="#E4E4E7" />
      <rect x="3" y="2" width="8" height="2" fill="#D4D4D8" />
      {/* Face */}
      <rect x="4" y="4" width="6" height="4" fill="#E5A97C" />
      <rect x="5" y="5" width="1" height="1" fill="#09090B" />
      <rect x="8" y="5" width="1" height="1" fill="#09090B" />
      {/* Tailored dark manager overcoat + crisp white shirt + Man Utd red tie */}
      <rect x="3" y="8" width="8" height="10" fill="#18181B" />
      <rect x="4" y="8" width="6" height="9" fill="#27272A" />
      <rect x="6" y="8" width="2" height="2" fill="#FAFAFA" />
      <rect x="6" y="10" width="2" height="5" fill="#DA291C" />
      {/* Trousers & shoes */}
      <rect x="4" y="18" width="2" height="4" fill="#09090B" />
      <rect x="8" y="18" width="2" height="4" fill="#09090B" />

      {/* Arms (raised high when lifting the trophy!) */}
      {lifting ? (
        <g>
          <rect x="1" y="2" width="2" height="8" fill="#27272A" />
          <rect x="11" y="2" width="2" height="8" fill="#27272A" />
          <rect x="1" y="0" width="2" height="2" fill="#E5A97C" />
          <rect x="11" y="0" width="2" height="2" fill="#E5A97C" />
        </g>
      ) : (
        <g>
          <rect x="1" y="9" width="2" height="6" fill="#27272A" />
          <rect x="11" y="9" width="2" height="6" fill="#27272A" />
          <rect x="1" y="14" width="2" height="2" fill="#E5A97C" />
          <rect x="11" y="14" width="2" height="2" fill="#E5A97C" />
        </g>
      )}
    </g>

    {/* === PREMIER LEAGUE TROPHY (Lifts overhead cleanly on click!) === */}
    <g
      className="transition-transform duration-500 ease-out"
      style={{
        transform: lifting ? 'translate(-8px, -11px)' : 'translate(0px, 0px)',
      }}
    >
      {/* Golden crown lid */}
      <rect x="96" y="12" width="4" height="1" fill="#FACC15" />
      <rect x="95" y="13" width="6" height="1" fill="#EAB308" />
      {/* Silver cup body & handles */}
      <rect x="95" y="14" width="6" height="5" fill="#E4E4E7" />
      <rect x="96" y="14" width="2" height="5" fill="#FAFAFA" />
      <rect x="94" y="15" width="1" height="3" fill="#A1A1AA" />
      <rect x="101" y="15" width="1" height="3" fill="#A1A1AA" />
      {/* Fluttering Man Utd Red & White Ribbons */}
      <rect x="93" y="17" width="1" height="3" fill="#DA291C" />
      <rect x="102" y="17" width="1" height="3" fill="#DA291C" />
      <rect x="93" y="20" width="1" height="1" fill="#FAFAFA" />
      <rect x="102" y="20" width="1" height="1" fill="#FAFAFA" />
      {/* Stem & dark malachite base */}
      <rect x="97" y="19" width="2" height="2" fill="#A1A1AA" />
      <rect x="95" y="21" width="6" height="2" fill="#18181B" />
    </g>

    {/* Celebratory golden & red pixel sparks when lifting */}
    {lifting && (
      <g>
        <rect x="78" y="4" width="2" height="2" fill="#FACC15" />
        <rect x="101" y="3" width="2" height="2" fill="#DA291C" />
        <rect x="74" y="11" width="1" height="1" fill="#DA291C" />
        <rect x="106" y="9" width="1" height="1" fill="#FACC15" />
        <rect x="90" y="0" width="2" height="1" fill="#FEF08A" />
      </g>
    )}
  </svg>
)

/**
 * Favourite Games Pixel Icons (32x32: bold, high-contrast, immediately recognizable)
 * - gta-sa: Retro pixel pistol + Grove Street green spray-paint can
 * - fifa-14: Iconic PlayStation DualShock controller with △ ○ × □ face buttons
 * - ac-syndicate: Signature pointed Assassin's Creed hood with shadowed eyes & crimson trim
 */
export const GameSprite: React.FC<{
  sprite: 'gta-sa' | 'fifa-14' | 'ac-syndicate'
  className?: string
}> = ({ sprite, className = '' }) => {
  switch (sprite) {
    case 'gta-sa':
      return (
        <svg
          viewBox="0 0 32 32"
          className={`pixel-art ${className}`}
          aria-label="GTA San Andreas pixel pistol and Grove Street spray-paint can"
        >
          {/* === CLASSIC PIXEL PISTOL (Top-Left, x=2..17, y=4..18) === */}
          {/* Slide & Barrel */}
          <rect x="2" y="5" width="15" height="6" fill="#09090B" />
          <rect x="3" y="6" width="13" height="4" fill="#A1A1AA" />
          <rect x="3" y="6" width="13" height="1" fill="#E4E4E7" />
          <rect x="5" y="8" width="4" height="1" fill="#52525B" />
          {/* Trigger guard & grip */}
          <rect x="10" y="11" width="6" height="8" fill="#09090B" />
          <rect x="11" y="11" width="4" height="7" fill="#3F3F46" />
          <rect x="12" y="12" width="2" height="5" fill="#27272A" />
          <rect x="7" y="11" width="3" height="3" fill="#09090B" />
          <rect x="8" y="11" width="1" height="2" fill="#71717A" />

          {/* === GROVE STREET SPRAY-PAINT CAN (Bottom-Right, x=18..30, y=10..29) === */}
          {/* Green spray mist pixels */}
          <rect x="15" y="10" width="1" height="1" fill="#4ADE80" />
          <rect x="17" y="9" width="1" height="1" fill="#22C55E" />
          <rect x="16" y="12" width="1" height="1" fill="#86EFAC" />
          {/* Nozzle */}
          <rect x="22" y="9" width="4" height="3" fill="#09090B" />
          <rect x="23" y="10" width="2" height="2" fill="#FAFAFA" />
          <rect x="22" y="10" width="1" height="1" fill="#22C55E" />
          {/* Can dome */}
          <rect x="20" y="12" width="8" height="2" fill="#09090B" />
          <rect x="21" y="12" width="6" height="2" fill="#D4D4D8" />
          {/* Can body (Grove Street Green!) */}
          <rect x="19" y="14" width="10" height="15" fill="#09090B" />
          <rect x="20" y="15" width="8" height="13" fill="#16A34A" />
          <rect x="21" y="15" width="2" height="13" fill="#22C55E" />
          {/* Crisp white label band with "G" */}
          <rect x="20" y="19" width="8" height="5" fill="#FAFAFA" />
          <rect x="22" y="20" width="4" height="3" fill="#15803D" />
          <rect x="23" y="21" width="2" height="1" fill="#FAFAFA" />
          {/* Metal rim base */}
          <rect x="20" y="27" width="8" height="1" fill="#A1A1AA" />
        </svg>
      )

    case 'fifa-14':
      return (
        <svg
          viewBox="0 0 32 32"
          className={`pixel-art ${className}`}
          aria-label="PlayStation controller for FIFA 14"
        >
          {/* Top L1/R1 Shoulder Triggers */}
          <rect x="5" y="7" width="6" height="2" fill="#52525B" />
          <rect x="21" y="7" width="6" height="2" fill="#52525B" />

          {/* Main PlayStation DualShock Silhouette */}
          <rect x="3" y="9" width="26" height="11" fill="#09090B" />
          <rect x="4" y="10" width="24" height="9" fill="#27272A" />
          {/* Center bridge highlight */}
          <rect x="11" y="10" width="10" height="3" fill="#3F3F46" />
          {/* Left & Right Angled Grips */}
          <rect x="2" y="18" width="7" height="7" fill="#09090B" />
          <rect x="3" y="18" width="5" height="6" fill="#27272A" />
          <rect x="23" y="18" width="7" height="7" fill="#09090B" />
          <rect x="24" y="18" width="5" height="6" fill="#27272A" />

          {/* Classic Left D-Pad */}
          <rect x="7" y="11" width="2" height="6" fill="#E4E4E7" />
          <rect x="5" y="13" width="6" height="2" fill="#E4E4E7" />
          <rect x="7" y="13" width="2" height="2" fill="#52525B" />

          {/* Twin Analog Sticks */}
          <rect x="10" y="16" width="4" height="4" fill="#09090B" />
          <rect x="11" y="17" width="2" height="2" fill="#71717A" />
          <rect x="18" y="16" width="4" height="4" fill="#09090B" />
          <rect x="19" y="17" width="2" height="2" fill="#71717A" />

          {/* Iconic PlayStation △ (Green), ○ (Red), × (Blue), □ (Pink) Face Buttons */}
          <rect x="23" y="11" width="2" height="2" fill="#22C55E" />
          <rect x="25" y="13" width="2" height="2" fill="#EF4444" />
          <rect x="23" y="15" width="2" height="2" fill="#38BDF8" />
          <rect x="21" y="13" width="2" height="2" fill="#F472B6" />

          {/* Center PS Lightbar */}
          <rect x="14" y="11" width="4" height="1" fill="#38BDF8" />
        </svg>
      )

    case 'ac-syndicate':
      return (
        <svg
          viewBox="0 0 32 32"
          className={`pixel-art ${className}`}
          aria-label="Assassin's Creed signature pointed hood"
        >
          {/* Outer dark silhouette of the signature Assassin's Hood + high shoulders */}
          <rect x="14" y="2" width="4" height="2" fill="#09090B" />
          <rect x="11" y="4" width="10" height="3" fill="#09090B" />
          <rect x="8" y="7" width="16" height="5" fill="#09090B" />
          <rect x="6" y="12" width="20" height="10" fill="#09090B" />
          <rect x="4" y="22" width="24" height="8" fill="#09090B" />

          {/* Crisp white/chalk Assassin's Cowl draping down */}
          <rect x="14" y="3" width="4" height="2" fill="#E4E4E7" />
          <rect x="11" y="5" width="10" height="3" fill="#FAFAFA" />
          <rect x="9" y="8" width="14" height="5" fill="#FAFAFA" />
          <rect x="7" y="13" width="18" height="9" fill="#E4E4E7" />
          <rect x="5" y="22" width="22" height="7" fill="#D4D4D8" />

          {/* Signature Deep Shadowed Face Opening with Sharp Beak Peak! */}
          <rect x="10" y="12" width="12" height="9" fill="#09090B" />
          <rect x="11" y="11" width="10" height="2" fill="#09090B" />
          {/* The Iconic Pointed Beak overhanging the brow */}
          <rect x="13" y="9" width="6" height="3" fill="#FAFAFA" />
          <rect x="14" y="12" width="4" height="2" fill="#FAFAFA" />
          <rect x="15" y="14" width="2" height="2" fill="#E4E4E7" />

          {/* Subtle glowing eyes in the shadow under the hood */}
          <rect x="12" y="16" width="2" height="1" fill="#A1A1AA" />
          <rect x="18" y="16" width="2" height="1" fill="#A1A1AA" />

          {/* Iconic Assassin's Crimson Inner Collar & Sash Trim */}
          <rect x="9" y="21" width="3" height="7" fill="#B91C1C" />
          <rect x="20" y="21" width="3" height="7" fill="#B91C1C" />
          <rect x="12" y="23" width="8" height="5" fill="#27272A" />
          <rect x="15" y="24" width="2" height="4" fill="#DC2626" />
        </svg>
      )
  }
}

/**
 * Pure 100% Block-Pixel Tribute to St. Joseph's College (SEM), Nainital (Est. 1888)
 * Built strictly with stepped <rect> pixel blocks (zero smooth diagonal polygons)
 * so it matches the Mathematical Bridge & Clash-style pixel aesthetic across the site!
 * ViewBox: 160x92
 */
export const PixelStJosephsLeap: React.FC<{ leaping: boolean; className?: string }> = ({
  leaping,
  className = '',
}) => (
  <svg
    viewBox="0 0 160 92"
    preserveAspectRatio="xMidYMid meet"
    className={`pixel-art w-full h-full ${className}`}
    aria-label="Pixel art of St. Joseph's College, Nainital with Assassin's Creed Leap of Faith"
  >
    {/* === HIGH HIMALAYAN NIGHT SKY (stepped horizontal bands) === */}
    <rect x="0" y="0" width="160" height="82" fill="#0B1324" />
    <rect x="0" y="28" width="160" height="28" fill="#121E36" />
    <rect x="0" y="54" width="160" height="28" fill="#192844" />

    {/* Pixel Stars */}
    <rect x="14" y="8" width="1" height="1" fill="#FAFAFA" opacity="0.7" />
    <rect x="38" y="12" width="1" height="1" fill="#FAFAFA" opacity="0.5" />
    <rect x="86" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.7" />
    <rect x="138" y="10" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
    <rect x="150" y="20" width="1" height="1" fill="#FAFAFA" opacity="0.45" />

    {/* Stepped Pixel Nainital Hills (strictly <rect> blocks, no polygons!) */}
    <rect x="0" y="62" width="14" height="20" fill="#142034" />
    <rect x="4" y="58" width="18" height="24" fill="#142034" />
    <rect x="10" y="54" width="16" height="28" fill="#142034" />
    <rect x="16" y="50" width="10" height="32" fill="#142034" />

    <rect x="128" y="60" width="32" height="22" fill="#142034" />
    <rect x="134" y="54" width="26" height="28" fill="#142034" />
    <rect x="140" y="48" width="20" height="34" fill="#142034" />
    <rect x="146" y="44" width="12" height="38" fill="#142034" />

    {/* === 1. LEFT GREY STONE CHAPEL (Pure Stepped Pixel Gable) === */}
    {/* Red side roof behind chapel */}
    <rect x="0" y="54" width="12" height="6" fill="#8C3737" />
    <rect x="0" y="60" width="10" height="22" fill="#57534E" />
    {/* Stepped grey stone gable */}
    <rect x="21" y="44" width="6" height="2" fill="#757068" />
    <rect x="19" y="46" width="10" height="2" fill="#757068" />
    <rect x="16" y="48" width="16" height="2" fill="#757068" />
    <rect x="13" y="50" width="22" height="2" fill="#757068" />
    <rect x="10" y="52" width="28" height="30" fill="#68645D" />
    <rect x="11" y="52" width="26" height="30" fill="#78736B" />
    {/* Stone block texture pixels */}
    <rect x="13" y="55" width="3" height="1" fill="#57534E" />
    <rect x="29" y="58" width="4" height="1" fill="#57534E" />
    <rect x="14" y="69" width="3" height="1" fill="#57534E" />
    {/* Chapel cross at apex */}
    <rect x="23" y="38" width="2" height="6" fill="#E4E4E7" />
    <rect x="22" y="40" width="4" height="1" fill="#E4E4E7" />
    {/* Chapel arched windows */}
    <rect x="14" y="59" width="4" height="7" fill="#292524" />
    <rect x="15" y="60" width="2" height="4" fill="#D97706" opacity="0.6" />
    <rect x="22" y="57" width="4" height="8" fill="#292524" />
    <rect x="23" y="58" width="2" height="5" fill="#F59E0B" opacity="0.65" />
    <rect x="30" y="59" width="4" height="7" fill="#292524" />
    <rect x="31" y="60" width="2" height="4" fill="#D97706" opacity="0.6" />
    {/* Tiny stepped red entrance porch */}
    <rect x="21" y="70" width="6" height="2" fill="#9B3A3A" />
    <rect x="19" y="72" width="10" height="2" fill="#9B3A3A" />
    <rect x="20" y="74" width="8" height="8" fill="#44403C" />
    <rect x="22" y="76" width="4" height="6" fill="#1C1917" />

    {/* === 2. MAIN SLATE-BLUE FACADE + CENTRAL CROSS GABLE & COLONNADE === */}
    {/* Red sloped roof behind central block */}
    <rect x="66" y="48" width="36" height="6" fill="#9B3A3A" />
    <rect x="66" y="52" width="36" height="2" fill="#7D2D2D" />
    {/* Central slate-blue wall */}
    <rect x="66" y="54" width="36" height="28" fill="#476F8E" />
    <rect x="67" y="54" width="34" height="28" fill="#5480A1" />
    {/* Central stepped gable + circular crest + cross */}
    <rect x="82" y="46" width="4" height="2" fill="#5480A1" />
    <rect x="80" y="48" width="8" height="2" fill="#5480A1" />
    <rect x="78" y="50" width="12" height="4" fill="#5480A1" />
    <rect x="83" y="40" width="2" height="6" fill="#FAFAFA" />
    <rect x="82" y="42" width="4" height="1" fill="#FAFAFA" />
    <rect x="83" y="50" width="2" height="2" fill="#FAFAFA" />
    {/* Upper floor arched windows */}
    {[70, 76, 82, 88, 94].map((x) => (
      <g key={x}>
        <rect x={x} y="57" width="3" height="6" fill="#1E2F3D" />
        <rect x={x + 1} y="58" width="1" height="4" fill="#F59E0B" opacity="0.6" />
      </g>
    ))}
    {/* Red-railed upper balcony */}
    <rect x="66" y="65" width="36" height="3" fill="#8C3737" />
    <rect x="66" y="68" width="36" height="1" fill="#365770" />
    {/* 4 Dark Arched Colonnade Openings */}
    {[69, 77, 85, 93].map((x) => (
      <g key={x}>
        <rect x={x + 1} y="71" width="4" height="2" fill="#16222E" />
        <rect x={x} y="73" width="6" height="9" fill="#16222E" />
      </g>
    ))}

    {/* === 3. LEFT TALL PYRAMIDAL TOWER (Pure Stepped Pixel Pyramid Roof!) === */}
    {/* Tall slate-blue tower shaft */}
    <rect x="44" y="40" width="24" height="42" fill="#476F8E" />
    <rect x="45" y="40" width="22" height="42" fill="#5683A4" />
    {/* Dark stone eaves */}
    <rect x="42" y="38" width="28" height="2" fill="#3B2525" />
    {/* Stepped Pixel Red Pyramidal Roof (rows of 2px height narrowing cleanly!) */}
    <rect x="42" y="36" width="28" height="2" fill="#9B3A3A" />
    <rect x="44" y="34" width="24" height="2" fill="#9B3A3A" />
    <rect x="46" y="32" width="20" height="2" fill="#9B3A3A" />
    <rect x="48" y="30" width="16" height="2" fill="#9B3A3A" />
    <rect x="50" y="28" width="12" height="2" fill="#9B3A3A" />
    <rect x="52" y="26" width="8" height="2" fill="#9B3A3A" />
    <rect x="54" y="23" width="4" height="3" fill="#9B3A3A" />
    <rect x="55" y="21" width="2" height="2" fill="#9B3A3A" />
    {/* Right-side pixel roof shading */}
    <rect x="58" y="36" width="12" height="2" fill="#7C2D2D" />
    <rect x="58" y="34" width="10" height="2" fill="#7C2D2D" />
    <rect x="58" y="32" width="8" height="2" fill="#7C2D2D" />
    <rect x="58" y="30" width="6" height="2" fill="#7C2D2D" />
    <rect x="58" y="28" width="4" height="2" fill="#7C2D2D" />
    {/* Dark pixel dormer window on roof */}
    <rect x="54" y="30" width="4" height="5" fill="#291A1A" />
    <rect x="55" y="28" width="2" height="2" fill="#291A1A" />
    {/* Slender pixel spire rod */}
    <rect x="55" y="16" width="2" height="5" fill="#D4D4D8" />
    {/* Triple Arched Windows */}
    {[48, 54, 60].map((x) => (
      <g key={x}>
        <rect x={x} y="44" width="3" height="6" fill="#1E2F3D" />
        <rect x={x + 1} y="45" width="1" height="4" fill="#F59E0B" opacity="0.5" />
        <rect x={x} y="55" width="3" height="7" fill="#1E2F3D" />
        <rect x={x + 1} y="56" width="1" height="5" fill="#F59E0B" opacity="0.7" />
        <rect x={x} y="69" width="3" height="9" fill="#16222E" />
      </g>
    ))}

    {/* === 4. RIGHT SOARING VANTAGE TOWER (Tallest Stepped Pixel Spire!) === */}
    {/* Tall slate-blue tower shaft */}
    <rect x="100" y="36" width="24" height="46" fill="#476F8E" />
    <rect x="101" y="36" width="22" height="46" fill="#5683A4" />
    {/* Dark stone eaves */}
    <rect x="98" y="34" width="28" height="2" fill="#3B2525" />
    {/* Stepped Pixel Red Pyramidal Roof (soaring tall!) */}
    <rect x="98" y="32" width="28" height="2" fill="#9B3A3A" />
    <rect x="100" y="30" width="24" height="2" fill="#9B3A3A" />
    <rect x="102" y="28" width="20" height="2" fill="#9B3A3A" />
    <rect x="104" y="26" width="16" height="2" fill="#9B3A3A" />
    <rect x="106" y="24" width="12" height="2" fill="#9B3A3A" />
    <rect x="108" y="21" width="8" height="3" fill="#9B3A3A" />
    <rect x="110" y="18" width="4" height="3" fill="#9B3A3A" />
    <rect x="111" y="16" width="2" height="2" fill="#9B3A3A" />
    {/* Pixel roof shading */}
    <rect x="114" y="32" width="12" height="2" fill="#7C2D2D" />
    <rect x="114" y="30" width="10" height="2" fill="#7C2D2D" />
    <rect x="114" y="28" width="8" height="2" fill="#7C2D2D" />
    <rect x="114" y="26" width="6" height="2" fill="#7C2D2D" />
    <rect x="114" y="24" width="4" height="2" fill="#7C2D2D" />
    {/* Dark pixel dormer window */}
    <rect x="110" y="26" width="4" height="5" fill="#291A1A" />
    <rect x="111" y="24" width="2" height="2" fill="#291A1A" />
    {/* Tall vantage-point finial */}
    <rect x="111" y="11" width="2" height="5" fill="#FAFAFA" />
    {/* Triple Arched Windows */}
    {[104, 110, 116].map((x) => (
      <g key={x}>
        <rect x={x} y="41" width="3" height="6" fill="#1E2F3D" />
        <rect x={x + 1} y="42" width="1" height="4" fill="#F59E0B" opacity="0.55" />
        <rect x={x} y="53" width="3" height="7" fill="#1E2F3D" />
        <rect x={x + 1} y="54" width="1" height="5" fill="#F59E0B" opacity="0.7" />
        <rect x={x} y="68" width="3" height="10" fill="#16222E" />
      </g>
    ))}

    {/* Far-right wing hint */}
    <rect x="124" y="54" width="12" height="28" fill="#3F6582" />
    <rect x="124" y="50" width="14" height="4" fill="#8C3737" />

    {/* === 5. TERRACE HEDGES & COURTYARD === */}
    <rect x="0" y="82" width="160" height="10" fill="#18181B" />
    <rect x="0" y="81" width="160" height="1" fill="#27272A" />
    {/* Blocky pixel foliage along the terrace */}
    <rect x="4" y="77" width="14" height="5" fill="#166534" />
    <rect x="26" y="76" width="14" height="6" fill="#15803D" />
    <rect x="64" y="75" width="12" height="7" fill="#14532D" />
    <rect x="82" y="74" width="16" height="8" fill="#166534" />
    <rect x="86" y="71" width="8" height="3" fill="#15803D" />

    {/* === 6. GOLDEN PIXEL HAY CART AT BASE OF RIGHT TOWER (x=131..149, y=73..82) === */}
    <rect x="131" y="77" width="18" height="5" fill="#78350F" />
    <rect x="132" y="74" width="16" height="4" fill="#EAB308" />
    <rect x="134" y="72" width="12" height="2" fill="#FACC15" />
    <rect x="136" y="71" width="8" height="1" fill="#FEF08A" />
    {/* Pixel cart wheels */}
    <rect x="133" y="81" width="3" height="3" fill="#09090B" />
    <rect x="144" y="81" width="3" height="3" fill="#09090B" />

    {/* Pixel Straw Burst on Landing */}
    {leaping && (
      <g className="animate-hay-burst" style={{ opacity: 0 }}>
        <rect x="132" y="68" width="2" height="2" fill="#FEF08A" />
        <rect x="137" y="65" width="2" height="2" fill="#FACC15" />
        <rect x="141" y="67" width="2" height="2" fill="#FDE047" />
        <rect x="146" y="65" width="2" height="2" fill="#FACC15" />
      </g>
    )}

    {/* Subtle Animus Synchronization Ring */}
    {leaping && (
      <rect
        x="108"
        y="9"
        width="8"
        height="8"
        fill="none"
        stroke="#FAFAFA"
        strokeWidth="0.8"
        className="animate-sync-pulse"
        style={{ opacity: 0 }}
      />
    )}

    {/* Soaring Pixel Eagle */}
    {leaping && (
      <g className="animate-eagle-soar">
        <rect x="12" y="14" width="5" height="1" fill="#FAFAFA" />
        <rect x="10" y="13" width="2" height="1" fill="#E4E4E7" />
        <rect x="17" y="13" width="2" height="1" fill="#E4E4E7" />
        <rect x="14" y="15" width="2" height="1" fill="#D4D4D8" />
      </g>
    )}

    {/* === 7. HOODED PIXEL ASSASSIN PERCHED ON THE RIGHT SPIRE (x=112, y=10) === */}
    <g className={leaping ? 'animate-leap-dive' : ''}>
      {/* White pointed hood */}
      <rect x="112" y="7" width="3" height="3" fill="#FAFAFA" />
      {/* Outstretched arms / cape */}
      <rect x="110" y="10" width="7" height="2" fill="#E4E4E7" />
      {/* Torso + crimson sash */}
      <rect x="112" y="10" width="3" height="4" fill="#FAFAFA" />
      <rect x="112" y="12" width="3" height="1" fill="#DC2626" />
      {/* Boots */}
      <rect x="112" y="14" width="3" height="2" fill="#09090B" />
    </g>
  </svg>
)

/**
 * Bigger GTA: San Andreas Coded Pixel Spray-Paint Can (24x28)
 */
export const PixelSprayCanMini: React.FC<{ className?: string; spraying?: boolean }> = ({
  className = '',
  spraying = false,
}) => (
  <svg
    viewBox="0 0 24 28"
    className={`pixel-art overflow-visible ${className}`}
    aria-label="GTA San Andreas Grove Street spray paint can"
  >
    {/* Neon Green Aerosol Mist Cone (stronger when actively spraying!) */}
    <g opacity={spraying ? 1 : 0.65}>
      <rect x="0" y="3" width="2" height="2" fill="#4ADE80" />
      <rect x="3" y="2" width="2" height="2" fill="#22C55E" />
      <rect x="2" y="6" width="2" height="2" fill="#86EFAC" />
      <rect x="5" y="4" width="2" height="2" fill="#22C55E" />
      {spraying && (
        <>
          <rect x="-3" y="1" width="2" height="2" fill="#4ADE80" />
          <rect x="-2" y="5" width="2" height="2" fill="#22C55E" />
          <rect x="-4" y="8" width="2" height="2" fill="#86EFAC" />
        </>
      )}
    </g>

    {/* Nozzle cap */}
    <rect x="10" y="2" width="6" height="4" fill="#09090B" />
    <rect x="11" y="3" width="4" height="3" fill="#FAFAFA" />
    <rect x="10" y="4" width="2" height="1" fill="#22C55E" />

    {/* Metallic dome shoulder */}
    <rect x="8" y="6" width="10" height="3" fill="#09090B" />
    <rect x="9" y="7" width="8" height="2" fill="#D4D4D8" />
    <rect x="10" y="7" width="2" height="2" fill="#FAFAFA" />

    {/* Chunky Can Body (Grove Street Green + Crisp Black Outline) */}
    <rect x="6" y="9" width="14" height="18" fill="#09090B" />
    <rect x="7" y="10" width="12" height="16" fill="#16A34A" />
    <rect x="8" y="10" width="3" height="16" fill="#22C55E" />
    <rect x="16" y="10" width="3" height="16" fill="#15803D" />

    {/* Bold GTA "GS" Stencil Label Band */}
    <rect x="7" y="14" width="12" height="7" fill="#09090B" />
    <rect x="8" y="15" width="10" height="5" fill="#FAFAFA" />
    <rect x="9" y="16" width="3" height="3" fill="#15803D" />
    <rect x="10" y="17" width="2" height="1" fill="#FAFAFA" />
    <rect x="13" y="16" width="4" height="1" fill="#15803D" />
    <rect x="13" y="17" width="4" height="1" fill="#15803D" />
    <rect x="13" y="18" width="4" height="1" fill="#15803D" />

    {/* Bottom chrome rim */}
    <rect x="7" y="25" width="12" height="1" fill="#A1A1AA" />
  </svg>
)

/**
 * Rival Purple "BALLAS" Pixel Graffiti Tag (68x42: exact same grid as PixelGroveGraffiti!)
 * Clearly visible before spraying, and peeks through underneath the green GROVE ST. 4-LIFE tag after spraying!
 */
export const PixelBallasTag: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 68 42"
    className={`pixel-art w-full h-auto ${className}`}
    aria-label="Rival purple Ballas pixel graffiti tag"
  >
    {/* Subtle dark pixel brick wall background */}
    <rect x="0" y="0" width="68" height="42" fill="#0B0A0D" />
    <rect x="2" y="9" width="16" height="1" fill="#1C1621" />
    <rect x="24" y="9" width="18" height="1" fill="#1C1621" />
    <rect x="48" y="9" width="16" height="1" fill="#1C1621" />
    <rect x="8" y="21" width="18" height="1" fill="#1C1621" />
    <rect x="32" y="21" width="22" height="1" fill="#1C1621" />
    <rect x="4" y="33" width="20" height="1" fill="#1C1621" />
    <rect x="30" y="33" width="18" height="1" fill="#1C1621" />

    {/* Bold Magenta-Purple "BALLAS" Graffiti Filling the Wall (Row 1 + Row 2) */}
    <g fill="#A21CAF">
      {/* B */}
      <rect x="4" y="4" width="3" height="15" />
      <rect x="7" y="4" width="6" height="3" />
      <rect x="11" y="7" width="3" height="3" />
      <rect x="7" y="10" width="6" height="3" />
      <rect x="12" y="13" width="3" height="4" />
      <rect x="7" y="16" width="7" height="3" />

      {/* A */}
      <rect x="17" y="7" width="3" height="12" />
      <rect x="25" y="7" width="3" height="12" />
      <rect x="19" y="4" width="7" height="3" />
      <rect x="19" y="11" width="7" height="3" />

      {/* L */}
      <rect x="31" y="4" width="3" height="15" />
      <rect x="34" y="16" width="6" height="3" />

      {/* L */}
      <rect x="42" y="4" width="3" height="15" />
      <rect x="45" y="16" width="6" height="3" />

      {/* A / S (bottom row bold purple turf strokes!) */}
      <rect x="53" y="5" width="3" height="14" />
      <rect x="56" y="4" width="6" height="3" />
      <rect x="61" y="7" width="3" height="12" />
      <rect x="55" y="11" width="7" height="3" />
    </g>

    {/* Lower Row: Bold Purple "KILO / BALLAS" Street Strokes (peeks beneath 4-LIFE!) */}
    <g fill="#86198F">
      {/* Stylized S + crown bars + drips */}
      <rect x="8" y="23" width="12" height="3" />
      <rect x="6" y="26" width="3" height="4" />
      <rect x="8" y="29" width="11" height="3" />
      <rect x="17" y="32" width="3" height="4" />
      <rect x="6" y="35" width="13" height="3" />

      {/* Bold purple diagonal graffiti bars across center-right */}
      <rect x="24" y="23" width="3" height="15" />
      <rect x="27" y="29" width="8" height="3" />
      <rect x="34" y="23" width="3" height="15" />

      <rect x="41" y="23" width="10" height="3" />
      <rect x="41" y="26" width="3" height="12" />
      <rect x="49" y="26" width="3" height="12" />
      <rect x="43" y="35" width="7" height="3" />

      <rect x="55" y="23" width="8" height="3" />
      <rect x="55" y="26" width="3" height="4" />
      <rect x="55" y="29" width="8" height="3" />
      <rect x="60" y="32" width="3" height="6" />
      <rect x="54" y="35" width="8" height="3" />
    </g>

    {/* Purple highlights & paint drips */}
    <g fill="#D946EF" opacity="0.65">
      <rect x="6" y="4" width="5" height="1" />
      <rect x="19" y="4" width="5" height="1" />
      <rect x="31" y="4" width="2" height="4" />
      <rect x="56" y="4" width="5" height="1" />
      <rect x="13" y="19" width="1" height="3" />
      <rect x="58" y="38" width="1" height="3" />
    </g>
  </svg>
)

/**
 * Chunky, True-Pixel GTA: San Andreas "GROVE -ST- 4-LIFE" Graffiti Tag!
 * Transparent background so it layers directly OVER the purple PixelBallasTag!
 */
export const PixelGroveGraffiti: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 68 42"
    className={`pixel-art w-full h-auto ${className}`}
    aria-label="GROVE ST 4-LIFE chunky pixel graffiti tag"
  >
    {/* Thick dark outline behind neon green letters so they pop cleanly over purple Ballas tag */}
    <g transform="translate(1, 1)" fill="#052E16">
      <rect x="4" y="3" width="10" height="11" />
      <rect x="16" y="3" width="10" height="11" />
      <rect x="28" y="3" width="11" height="11" />
      <rect x="41" y="3" width="10" height="11" />
      <rect x="53" y="3" width="10" height="11" />
      <rect x="18" y="17" width="32" height="7" />
      <rect x="7" y="27" width="54" height="10" />
    </g>

    {/* === ROW 1: CHUNKY "G R O V E" (with iconic X inside O) === */}
    <g fill="#39FF14">
      {/* G + paint drip */}
      <rect x="5" y="3" width="8" height="2" />
      <rect x="4" y="5" width="2" height="7" />
      <rect x="5" y="12" width="8" height="2" />
      <rect x="11" y="8" width="2" height="4" />
      <rect x="9" y="8" width="4" height="2" />
      <rect x="11" y="14" width="2" height="2" fill="#22C55E" />
      <rect x="12" y="16" width="1" height="2" fill="#16A34A" />

      {/* R (angled graffiti leg) */}
      <rect x="16" y="3" width="2" height="11" />
      <rect x="18" y="3" width="6" height="2" />
      <rect x="23" y="5" width="2" height="3" />
      <rect x="18" y="8" width="5" height="2" />
      <rect x="21" y="10" width="2" height="2" />
      <rect x="23" y="12" width="2" height="2" />

      {/* O with chunky X inside! */}
      <rect x="29" y="3" width="8" height="2" />
      <rect x="28" y="5" width="2" height="7" />
      <rect x="36" y="5" width="2" height="7" />
      <rect x="29" y="12" width="8" height="2" />
      <rect x="31" y="6" width="1" height="1" />
      <rect x="34" y="6" width="1" height="1" />
      <rect x="32" y="7" width="2" height="2" />
      <rect x="31" y="9" width="1" height="1" />
      <rect x="34" y="9" width="1" height="1" />

      {/* V */}
      <rect x="41" y="3" width="2" height="5" />
      <rect x="48" y="3" width="2" height="5" />
      <rect x="42" y="8" width="2" height="3" />
      <rect x="47" y="8" width="2" height="3" />
      <rect x="44" y="11" width="3" height="3" />

      {/* E */}
      <rect x="53" y="3" width="2" height="11" />
      <rect x="55" y="3" width="7" height="2" />
      <rect x="55" y="8" width="6" height="2" />
      <rect x="55" y="12" width="8" height="2" />
    </g>

    {/* Bright top-edge spray highlights on Row 1 */}
    <g fill="#BBF7D0" opacity="0.85">
      <rect x="6" y="3" width="5" height="1" />
      <rect x="18" y="3" width="4" height="1" />
      <rect x="30" y="3" width="5" height="1" />
      <rect x="55" y="3" width="5" height="1" />
    </g>

    {/* === ROW 2: "- S T -" === */}
    <g fill="#39FF14">
      <rect x="17" y="20" width="7" height="2" />
      {/* S */}
      <rect x="27" y="17" width="7" height="2" />
      <rect x="26" y="19" width="2" height="1" />
      <rect x="27" y="20" width="6" height="1" />
      <rect x="32" y="21" width="2" height="1" />
      <rect x="26" y="22" width="7" height="2" />
      {/* T */}
      <rect x="37" y="17" width="8" height="2" />
      <rect x="40" y="19" width="2" height="5" />
      <rect x="47" y="20" width="7" height="2" />
    </g>

    {/* === ROW 3: CHUNKY "4 - L I F E" + LONG DRIPS === */}
    <g fill="#39FF14">
      {/* 4 + classic drip tail */}
      <rect x="8" y="27" width="2" height="5" />
      <rect x="8" y="31" width="8" height="2" />
      <rect x="13" y="27" width="2" height="10" />
      <rect x="14" y="37" width="1" height="3" fill="#22C55E" />

      {/* dash */}
      <rect x="18" y="31" width="4" height="2" />

      {/* L */}
      <rect x="24" y="27" width="2" height="10" />
      <rect x="26" y="35" width="6" height="2" />

      {/* I */}
      <rect x="35" y="27" width="2" height="10" />

      {/* F */}
      <rect x="40" y="27" width="2" height="10" />
      <rect x="42" y="27" width="7" height="2" />
      <rect x="42" y="31" width="5" height="2" />

      {/* E + drip */}
      <rect x="52" y="27" width="2" height="10" />
      <rect x="54" y="27" width="7" height="2" />
      <rect x="54" y="31" width="6" height="2" />
      <rect x="54" y="35" width="8" height="2" />
      <rect x="60" y="37" width="1" height="3" fill="#22C55E" />
    </g>

    {/* Chunky neon-green overspray pixel splatters */}
    <rect x="2" y="6" width="1" height="1" fill="#4ADE80" />
    <rect x="64" y="11" width="1" height="1" fill="#4ADE80" />
    <rect x="12" y="21" width="1" height="1" fill="#22C55E" />
    <rect x="58" y="22" width="1" height="1" fill="#22C55E" />
    <rect x="4" y="35" width="1" height="1" fill="#4ADE80" />
    <rect x="64" y="34" width="1" height="1" fill="#4ADE80" />
  </svg>
)

/**
 * Tiny Hooded Pixel Assassin perched on a card ledge (20x22)
 */
export const PixelAssassinPerch: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 20 22"
    className={`pixel-art ${className}`}
    aria-label="Perched pixel Assassin ready for Leap of Faith"
  >
    {/* Pointed white Assassin's hood */}
    <rect x="9" y="1" width="3" height="2" fill="#09090B" />
    <rect x="7" y="3" width="7" height="4" fill="#09090B" />
    <rect x="9" y="2" width="3" height="1" fill="#FAFAFA" />
    <rect x="8" y="3" width="5" height="3" fill="#FAFAFA" />
    {/* Shadowed face opening */}
    <rect x="9" y="5" width="3" height="2" fill="#09090B" />
    <rect x="10" y="4" width="1" height="2" fill="#E4E4E7" />
    {/* Crouched white robes + fluttering tail */}
    <rect x="5" y="7" width="10" height="7" fill="#09090B" />
    <rect x="6" y="8" width="8" height="5" fill="#FAFAFA" />
    <rect x="4" y="10" width="3" height="5" fill="#09090B" />
    <rect x="5" y="11" width="2" height="3" fill="#E4E4E7" />
    {/* Signature crimson belt sash */}
    <rect x="6" y="12" width="8" height="2" fill="#DC2626" />
    <rect x="12" y="14" width="2" height="3" fill="#B91C1C" />
    {/* Crouched dark boots gripping the ledge */}
    <rect x="6" y="14" width="4" height="5" fill="#09090B" />
    <rect x="7" y="15" width="2" height="3" fill="#27272A" />
    <rect x="10" y="14" width="4" height="5" fill="#09090B" />
    <rect x="11" y="15" width="2" height="3" fill="#27272A" />
    <rect x="6" y="19" width="8" height="2" fill="#18181B" />
  </svg>
)

/**
 * Spread-Eagle Diving Pixel Assassin for the Live-Page Leap of Faith (24x24)
 */
export const PixelAssassinDive: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    className={`pixel-art ${className}`}
    aria-label="Diving pixel Assassin"
  >
    {/* Wide outstretched arms (iconic swan dive silhouette) */}
    <rect x="1" y="8" width="22" height="4" fill="#09090B" />
    <rect x="2" y="9" width="20" height="2" fill="#FAFAFA" />
    <rect x="1" y="9" width="2" height="2" fill="#27272A" />
    <rect x="21" y="9" width="2" height="2" fill="#27272A" />
    {/* Pointed hood */}
    <rect x="9" y="3" width="6" height="5" fill="#09090B" />
    <rect x="10" y="4" width="4" height="3" fill="#FAFAFA" />
    <rect x="11" y="6" width="2" height="2" fill="#09090B" />
    {/* Flowing white cloak & torso */}
    <rect x="7" y="7" width="10" height="9" fill="#09090B" />
    <rect x="8" y="8" width="8" height="7" fill="#FAFAFA" />
    <rect x="6" y="11" width="12" height="4" fill="#E4E4E7" />
    {/* Crimson sash trailing in the wind */}
    <rect x="8" y="12" width="8" height="2" fill="#DC2626" />
    <rect x="10" y="14" width="4" height="3" fill="#B91C1C" />
    {/* Trailing boots */}
    <rect x="8" y="16" width="3" height="5" fill="#09090B" />
    <rect x="13" y="16" width="3" height="5" fill="#09090B" />
    <rect x="9" y="17" width="1" height="3" fill="#3F3F46" />
    <rect x="14" y="17" width="1" height="3" fill="#3F3F46" />
  </svg>
)

/**
 * Soaring Pixel Eagle gliding across the screen during Leap of Faith (24x12)
 */
export const PixelEagle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 12" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="1" y="3" width="6" height="2" fill="#3F3F46" />
    <rect x="5" y="4" width="14" height="3" fill="#27272A" />
    <rect x="17" y="3" width="6" height="2" fill="#3F3F46" />
    <rect x="10" y="5" width="4" height="4" fill="#52525B" />
    <rect x="11" y="2" width="3" height="3" fill="#FAFAFA" />
    <rect x="14" y="3" width="2" height="1" fill="#FACC15" />
  </svg>
)

/**
 * Classic Wooden Hay Cart Landing Pad for the Footer (44x28)
 */
export const PixelHayCart: React.FC<{
  impacting?: boolean
  synchronized?: boolean
  className?: string
}> = ({ impacting = false, synchronized = false, className = '' }) => (
  <svg
    viewBox="0 0 44 28"
    className={`pixel-art overflow-visible ${className}`}
    aria-label="Pixel wooden hay cart landing pad"
  >
    {/* Golden straw burst pixels on impact! */}
    {impacting && (
      <g className="animate-hay-burst" style={{ animationDelay: '0s' }}>
        <rect x="6" y="4" width="2" height="2" fill="#FDE047" />
        <rect x="14" y="1" width="3" height="2" fill="#FACC15" />
        <rect x="22" y="0" width="2" height="2" fill="#FEF08A" />
        <rect x="30" y="2" width="3" height="2" fill="#FACC15" />
        <rect x="37" y="5" width="2" height="2" fill="#EAB308" />
        <rect x="18" y="5" width="2" height="1" fill="#FDE047" />
        <rect x="27" y="5" width="2" height="1" fill="#FEF08A" />
      </g>
    )}

    {/* Subtle Animus sync pulse ring on impact */}
    {impacting && (
      <rect
        x="16"
        y="6"
        width="12"
        height="12"
        fill="none"
        stroke="#FACC15"
        strokeWidth="1"
        className="animate-sync-pulse"
        style={{ animationDelay: '0s' }}
      />
    )}

    {/* Overflowing golden haystack */}
    <rect x="9" y="8" width="26" height="3" fill="#CA8A04" />
    <rect x="7" y="10" width="30" height="5" fill="#EAB308" />
    <rect x="10" y="9" width="22" height="4" fill="#FACC15" />
    <rect x="13" y="8" width="14" height="2" fill="#FDE047" />
    {/* Straw texture flecks */}
    <rect x="11" y="11" width="3" height="1" fill="#FEF08A" />
    <rect x="20" y="10" width="4" height="1" fill="#FEF08A" />
    <rect x="29" y="12" width="3" height="1" fill="#A16207" />

    {/* Tiny white hood peeking out once synchronized! */}
    {synchronized && !impacting && (
      <g>
        <rect x="20" y="6" width="4" height="3" fill="#09090B" />
        <rect x="21" y="7" width="2" height="2" fill="#FAFAFA" />
      </g>
    )}

    {/* Sturdy Wooden Cart Frame */}
    <rect x="6" y="14" width="32" height="8" fill="#451A03" />
    <rect x="7" y="15" width="30" height="6" fill="#78350F" />
    {/* Horizontal timber slats */}
    <rect x="7" y="17" width="30" height="1" fill="#451A03" />
    <rect x="7" y="19" width="30" height="1" fill="#451A03" />
    {/* Vertical corner posts */}
    <rect x="7" y="14" width="2" height="8" fill="#451A03" />
    <rect x="21" y="14" width="2" height="8" fill="#451A03" />
    <rect x="35" y="14" width="2" height="8" fill="#451A03" />
    {/* Cart handle shafts */}
    <rect x="1" y="17" width="5" height="2" fill="#78350F" />

    {/* Twin Spoked Wooden Wheels */}
    <rect x="10" y="21" width="6" height="6" fill="#09090B" />
    <rect x="11" y="22" width="4" height="4" fill="#78350F" />
    <rect x="12" y="23" width="2" height="2" fill="#D4D4D8" />

    <rect x="28" y="21" width="6" height="6" fill="#09090B" />
    <rect x="29" y="22" width="4" height="4" fill="#78350F" />
    <rect x="30" y="23" width="2" height="2" fill="#D4D4D8" />
  </svg>
)

/**
 * Ted Lasso Iconic Yellow "BELIEVE" Locker-Room Sign (46x28)
 * Torn cleanly into two jagged tilted halves at rest (Season 2/3 nod);
 * clicking snaps both halves together with masking tape down the center seam!
 */
export const PixelBelieveSign: React.FC<{
  straightened?: boolean
  className?: string
}> = ({ straightened = false, className = '' }) => (
  <svg
    viewBox="0 0 46 28"
    className={`pixel-art overflow-visible ${className}`}
    aria-label="Ted Lasso torn yellow BELIEVE locker-room sign"
  >
    {/* === LEFT TORN HALF ("BELI") === */}
    <g
      style={{
        transform: straightened ? 'translate(0px, 0px) rotate(0deg)' : 'translate(-2px, 1px) rotate(-6deg)',
        transformOrigin: '14px 14px',
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top-left corner tape */}
      <rect x="4" y="2" width="5" height="3" fill="#E4E4E7" opacity="0.85" />
      {/* Left half yellow poster with jagged torn right edge */}
      <rect x="2" y="4" width="21" height="20" fill="#09090B" />
      <rect x="3" y="5" width="19" height="18" fill="#FACC15" />
      <rect x="3" y="5" width="19" height="2" fill="#FEF08A" />
      {/* Jagged tear notches along x=21..23 when ripped */}
      {!straightened && (
        <g fill="#09090B">
          <rect x="21" y="5" width="2" height="3" />
          <rect x="20" y="10" width="3" height="3" />
          <rect x="21" y="15" width="2" height="3" />
          <rect x="20" y="20" width="3" height="3" />
        </g>
      )}
      {/* "B E L" in AFC Richmond Navy */}
      <g fill="#1E3A8A">
        {/* B */}
        <rect x="6" y="10" width="1" height="7" />
        <rect x="7" y="10" width="2" height="1" />
        <rect x="7" y="13" width="2" height="1" />
        <rect x="7" y="16" width="2" height="1" />
        <rect x="9" y="11" width="1" height="2" />
        <rect x="9" y="14" width="1" height="2" />
        {/* E */}
        <rect x="12" y="10" width="1" height="7" />
        <rect x="13" y="10" width="2" height="1" />
        <rect x="13" y="13" width="2" height="1" />
        <rect x="13" y="16" width="2" height="1" />
        {/* L */}
        <rect x="17" y="10" width="1" height="7" />
        <rect x="18" y="16" width="2" height="1" />
      </g>
    </g>

    {/* === RIGHT TORN HALF ("IEVE") === */}
    <g
      style={{
        transform: straightened ? 'translate(0px, 0px) rotate(0deg)' : 'translate(2px, -1px) rotate(6deg)',
        transformOrigin: '32px 14px',
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top-right corner tape */}
      <rect x="37" y="2" width="5" height="3" fill="#E4E4E7" opacity="0.85" />
      {/* Right half yellow poster with jagged torn left edge */}
      <rect x="23" y="4" width="21" height="20" fill="#09090B" />
      <rect x="23" y="5" width="20" height="18" fill="#FACC15" />
      <rect x="23" y="5" width="20" height="2" fill="#FEF08A" />
      {!straightened && (
        <g fill="#09090B">
          <rect x="23" y="7" width="2" height="3" />
          <rect x="23" y="12" width="2" height="3" />
          <rect x="23" y="18" width="2" height="3" />
        </g>
      )}
      {/* "I E V E" in AFC Richmond Navy */}
      <g fill="#1E3A8A">
        {/* I */}
        <rect x="24" y="10" width="1" height="7" />
        {/* E */}
        <rect x="27" y="10" width="1" height="7" />
        <rect x="28" y="10" width="2" height="1" />
        <rect x="28" y="13" width="2" height="1" />
        <rect x="28" y="16" width="2" height="1" />
        {/* V */}
        <rect x="32" y="10" width="1" height="5" />
        <rect x="34" y="10" width="1" height="5" />
        <rect x="33" y="15" width="1" height="2" />
        {/* E */}
        <rect x="37" y="10" width="1" height="7" />
        <rect x="38" y="10" width="2" height="1" />
        <rect x="38" y="13" width="2" height="1" />
        <rect x="38" y="16" width="2" height="1" />
      </g>
    </g>

    {/* === REPAIR MASKING TAPE STRIPS DOWN THE SEAM ONCE FIXED === */}
    {straightened && (
      <g>
        <rect x="22" y="5" width="1" height="18" fill="#CA8A04" opacity="0.65" />
        <rect x="19" y="7" width="7" height="2" fill="#F5F5F4" opacity="0.9" />
        <rect x="20" y="13" width="6" height="2" fill="#F5F5F4" opacity="0.85" />
        <rect x="19" y="19" width="7" height="2" fill="#F5F5F4" opacity="0.9" />
      </g>
    )}
  </svg>
)

export type TravelCountryId = 'india' | 'england' | 'wales' | 'thailand' | 'vietnam'

const COUNTRY_COLORS: Record<TravelCountryId, { rest: string; selected: string; stroke: string }> = {
  india: { rest: '#38BDF8', selected: '#7DD3FC', stroke: '#BAE6FD' },
  england: { rest: '#F59E0B', selected: '#FDE047', stroke: '#FEF08A' },
  wales: { rest: '#FB923C', selected: '#FDE047', stroke: '#FEF08A' },
  thailand: { rest: '#F59E0B', selected: '#FDE047', stroke: '#FEF08A' },
  vietnam: { rest: '#FB923C', selected: '#FDE047', stroke: '#FEF08A' },
}

const COUNTRY_ORDER: TravelCountryId[] = ['india', 'england', 'wales', 'thailand', 'vietnam']

/**
 * High-Density 240x114 Pixelated World Map (rasterized from Natural Earth 110m boundaries)
 * Monochrome at rest (mono-to-color), reveals India in signature Home Blue (#38BDF8)
 * and visited countries (England, Wales, Thailand, Vietnam) in warm Amber/Gold (#F59E0B).
 */
export const PixelWorldMap: React.FC<{
  selectedCountry: TravelCountryId | null
  onSelectCountry: (id: TravelCountryId) => void
  className?: string
}> = ({ selectedCountry, onSelectCountry, className = '' }) => {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      className={`pixel-art w-full h-auto block ${className}`}
      aria-label="High-density pixelated world map highlighting India, England, Wales, Thailand, and Vietnam"
    >
      {/* Subtle ocean background & lat/lon pixel gridlines */}
      <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill="#09090B" />
      <rect x="0" y="28" width={MAP_WIDTH} height="1" fill="#18181B" />
      <rect x="0" y="66" width={MAP_WIDTH} height="1" fill="#27272A" opacity="0.55" />
      <rect x="0" y="92" width={MAP_WIDTH} height="1" fill="#18181B" />
      <rect x="60" y="0" width="1" height={MAP_HEIGHT} fill="#18181B" />
      <rect x="120" y="0" width="1" height={MAP_HEIGHT} fill="#18181B" />
      <rect x="180" y="0" width="1" height={MAP_HEIGHT} fill="#18181B" />

      {/* Base World Continents (Natural Earth 110m pixel scanlines) */}
      <g fill="#3F3F46">
        {WORLD_SPANS.map(([x, y, w], idx) => (
          <rect key={idx} x={x} y={y} width={w} height={1} />
        ))}
      </g>

      {/* Highlighted Countries (India in Blue + England, Wales, Thailand, Vietnam in Amber) */}
      {COUNTRY_ORDER.map((id) => {
        const isSel = selectedCountry === id
        const palette = COUNTRY_COLORS[id]
        const bounds = COUNTRY_BOUNDS[id]
        return (
          <g
            key={id}
            onClick={() => onSelectCountry(id)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          >
            {/* Generous transparent hit area so small countries like Wales & England are easy to click */}
            <rect
              x={bounds.x - 1}
              y={bounds.y - 1}
              width={bounds.w + 2}
              height={bounds.h + 2}
              fill="transparent"
            />
            {COUNTRY_SPANS[id].map(([x, y, w], idx) => (
              <rect
                key={idx}
                x={x}
                y={y}
                width={w}
                height={1}
                fill={isSel ? palette.selected : palette.rest}
              />
            ))}
            {/* Crisp Nainital home pixel inside India (29.38N, 79.45E -> x=171, y=41) */}
            {id === 'india' && <rect x="171" y="41" width="1" height="1" fill="#FAFAFA" />}
            {isSel && (
              <rect
                x={bounds.x}
                y={bounds.y}
                width={bounds.w}
                height={bounds.h}
                fill="none"
                stroke={palette.stroke}
                strokeWidth="0.9"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}

/**
 * John Cena's Iconic WWE Spinner Championship Belt (32x32)
 * Clicking spins the gold W center plate!
 */
export const PixelSpinnerBelt: React.FC<{
  spinning?: boolean
  className?: string
}> = ({ spinning = false, className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    className={`pixel-art ${className}`}
    aria-label="WWE Spinner Championship Belt"
  >
    {/* Black leather championship strap */}
    <rect x="1" y="11" width="30" height="10" fill="#09090B" />
    <rect x="2" y="12" width="28" height="8" fill="#18181B" />
    {/* Gold side plates */}
    <rect x="3" y="13" width="4" height="6" fill="#CA8A04" />
    <rect x="4" y="14" width="2" height="4" fill="#FACC15" />
    <rect x="25" y="13" width="4" height="6" fill="#CA8A04" />
    <rect x="26" y="14" width="2" height="4" fill="#FACC15" />

    {/* Large ornate gold center plate backing */}
    <rect x="9" y="6" width="14" height="20" fill="#09090B" />
    <rect x="10" y="7" width="12" height="18" fill="#CA8A04" />
    <rect x="11" y="8" width="10" height="16" fill="#FACC15" />
    {/* Diamond-studded top & bottom rims */}
    <rect x="12" y="7" width="8" height="1" fill="#FEF08A" />
    <rect x="12" y="24" width="8" height="1" fill="#FEF08A" />
    <rect x="13" y="8" width="6" height="1" fill="#FAFAFA" />
    <rect x="13" y="23" width="6" height="1" fill="#FAFAFA" />

    {/* Spinning Center Plate with Iconic "W" Emblem */}
    <g className={spinning ? 'animate-belt-spin' : ''}>
      <rect x="11" y="11" width="10" height="10" fill="#18181B" />
      <rect x="12" y="12" width="8" height="8" fill="#EAB308" />
      {/* Crisp pixel "W" */}
      <rect x="13" y="13" width="1" height="5" fill="#FAFAFA" />
      <rect x="14" y="17" width="1" height="2" fill="#FAFAFA" />
      <rect x="15" y="15" width="2" height="2" fill="#FAFAFA" />
      <rect x="17" y="17" width="1" height="2" fill="#FAFAFA" />
      <rect x="18" y="13" width="1" height="5" fill="#FAFAFA" />
      {/* Red underline swoosh */}
      <rect x="13" y="19" width="6" height="1" fill="#DC2626" />
    </g>
  </svg>
)

/**
 * Courage the Cowardly Dog (at rest) -> Eustace's Giant Green "OOGA BOOGA!" Mask (on click!) (32x32)
 */
export const PixelCourageMask: React.FC<{
  scaring?: boolean
  className?: string
}> = ({ scaring = false, className = '' }) =>
  scaring ? (
    <svg
      viewBox="0 0 32 32"
      className={`pixel-art animate-mask-scare ${className}`}
      aria-label="Eustace's giant green scary mask from Courage the Cowardly Dog"
    >
      {/* Wild tribal feathers / spikes on top of Eustace's mask */}
      <rect x="7" y="2" width="3" height="5" fill="#DC2626" />
      <rect x="12" y="1" width="3" height="6" fill="#FACC15" />
      <rect x="17" y="1" width="3" height="6" fill="#DC2626" />
      <rect x="22" y="2" width="3" height="5" fill="#FACC15" />

      {/* Giant carved green tribal mask face */}
      <rect x="5" y="6" width="22" height="22" fill="#09090B" />
      <rect x="6" y="7" width="20" height="20" fill="#15803D" />
      <rect x="7" y="8" width="18" height="18" fill="#22C55E" />
      {/* Carved brow & cheek stripes */}
      <rect x="7" y="9" width="18" height="2" fill="#14532D" />
      <rect x="7" y="16" width="3" height="2" fill="#FACC15" />
      <rect x="22" y="16" width="3" height="2" fill="#FACC15" />

      {/* Glowing furious yellow eyes */}
      <rect x="8" y="11" width="6" height="4" fill="#09090B" />
      <rect x="9" y="12" width="4" height="2" fill="#FEF08A" />
      <rect x="11" y="12" width="1" height="2" fill="#DC2626" />

      <rect x="18" y="11" width="6" height="4" fill="#09090B" />
      <rect x="19" y="12" width="4" height="2" fill="#FEF08A" />
      <rect x="20" y="12" width="1" height="2" fill="#DC2626" />

      {/* Wide screaming jagged mouth with white fangs ("OOGA BOOGA BOOGA!") */}
      <rect x="8" y="19" width="16" height="7" fill="#09090B" />
      <rect x="9" y="20" width="14" height="5" fill="#991B1B" />
      {/* Sharp teeth */}
      <rect x="9" y="19" width="2" height="2" fill="#FAFAFA" />
      <rect x="13" y="19" width="2" height="2" fill="#FAFAFA" />
      <rect x="17" y="19" width="2" height="2" fill="#FAFAFA" />
      <rect x="21" y="19" width="2" height="2" fill="#FAFAFA" />
      <rect x="11" y="24" width="2" height="2" fill="#FAFAFA" />
      <rect x="15" y="24" width="2" height="2" fill="#FAFAFA" />
      <rect x="19" y="24" width="2" height="2" fill="#FAFAFA" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 32 32"
      className={`pixel-art ${className}`}
      aria-label="Courage the Cowardly Dog pixel portrait"
    >
      {/* Iconic thin drooping jet-black ears sticking out from the top of Courage's head */}
      <rect x="3" y="4" width="6" height="2" fill="#09090B" />
      <rect x="2" y="6" width="4" height="3" fill="#09090B" />
      <rect x="3" y="9" width="2" height="3" fill="#09090B" />
      <rect x="4" y="5" width="4" height="1" fill="#27272A" />

      <rect x="23" y="4" width="6" height="2" fill="#09090B" />
      <rect x="26" y="6" width="4" height="3" fill="#09090B" />
      <rect x="27" y="9" width="2" height="3" fill="#09090B" />
      <rect x="24" y="5" width="4" height="1" fill="#27272A" />

      {/* Narrow top of Courage's pink head */}
      <rect x="10" y="3" width="12" height="4" fill="#09090B" />
      <rect x="11" y="4" width="10" height="3" fill="#F9A8D4" />

      {/* Main pink face & wide rounded cheeks/muzzle */}
      <rect x="8" y="7" width="16" height="11" fill="#09090B" />
      <rect x="9" y="7" width="14" height="10" fill="#F472B6" />
      <rect x="7" y="13" width="18" height="6" fill="#09090B" />
      <rect x="8" y="13" width="16" height="5" fill="#F9A8D4" />

      {/* Huge nervous wide white oval eyes touching at the bridge */}
      <rect x="9" y="7" width="6" height="6" fill="#09090B" />
      <rect x="10" y="8" width="4" height="4" fill="#FAFAFA" />
      <rect x="12" y="9" width="1" height="2" fill="#09090B" />

      <rect x="17" y="7" width="6" height="6" fill="#09090B" />
      <rect x="18" y="8" width="4" height="4" fill="#FAFAFA" />
      <rect x="19" y="9" width="1" height="2" fill="#09090B" />

      {/* Big iconic rounded black dog nose perched on the snout */}
      <rect x="13" y="12" width="6" height="3" fill="#09090B" />
      <rect x="14" y="15" width="4" height="1" fill="#09090B" />
      <rect x="14" y="12" width="2" height="1" fill="#52525B" />

      {/* Nervous chattering wide mouth with white teeth (including signature gap) */}
      <rect x="10" y="16" width="12" height="3" fill="#09090B" />
      <rect x="11" y="17" width="2" height="1" fill="#FAFAFA" />
      <rect x="14" y="17" width="2" height="1" fill="#FAFAFA" />
      <rect x="17" y="17" width="1" height="1" fill="#F43F5E" />
      <rect x="19" y="17" width="2" height="1" fill="#FAFAFA" />

      {/* Little pear-shaped pink body + signature black back spot */}
      <rect x="9" y="19" width="14" height="8" fill="#09090B" />
      <rect x="10" y="19" width="12" height="7" fill="#F472B6" />
      <rect x="17" y="21" width="4" height="3" fill="#18181B" />

      {/* Thin little pink legs & tiny feet */}
      <rect x="11" y="27" width="3" height="4" fill="#09090B" />
      <rect x="12" y="27" width="1" height="3" fill="#F9A8D4" />
      <rect x="18" y="27" width="3" height="4" fill="#09090B" />
      <rect x="19" y="27" width="1" height="3" fill="#F9A8D4" />
    </svg>
  )

/**
 * Retro Pixel CD / DVD Disc (28x28)
 * Crisp silver disc with holographic rainbow reflections that spins when playing!
 */
export const PixelCdDisc: React.FC<{
  spinning?: boolean
  className?: string
}> = ({ spinning = false, className = '' }) => (
  <svg
    viewBox="0 0 28 28"
    className={`pixel-art ${className}`}
    aria-label="Spinning pixel CD disc"
  >
    <g className={spinning ? 'animate-cd-spin' : ''}>
      {/* Outer dark rim */}
      <rect x="9" y="1" width="10" height="26" fill="#09090B" />
      <rect x="5" y="3" width="18" height="22" fill="#09090B" />
      <rect x="3" y="5" width="22" height="18" fill="#09090B" />
      <rect x="1" y="9" width="26" height="10" fill="#09090B" />

      {/* Silver metallic disc surface */}
      <rect x="9" y="2" width="10" height="24" fill="#D4D4D8" />
      <rect x="6" y="4" width="16" height="20" fill="#E4E4E7" />
      <rect x="4" y="6" width="20" height="16" fill="#D4D4D8" />
      <rect x="2" y="9" width="24" height="10" fill="#A1A1AA" />
      <rect x="4" y="8" width="20" height="12" fill="#E4E4E7" />

      {/* Holographic CD/DVD rainbow glint bands (top-left & bottom-right) */}
      <rect x="6" y="6" width="4" height="2" fill="#38BDF8" />
      <rect x="5" y="8" width="4" height="2" fill="#A78BFA" />
      <rect x="7" y="10" width="3" height="1" fill="#F472B6" />

      <rect x="18" y="17" width="3" height="1" fill="#FACC15" />
      <rect x="18" y="18" width="4" height="2" fill="#34D399" />
      <rect x="17" y="20" width="4" height="2" fill="#38BDF8" />

      {/* Bright specular reflection */}
      <rect x="15" y="4" width="4" height="2" fill="#FAFAFA" />
      <rect x="17" y="6" width="3" height="2" fill="#FAFAFA" />
      <rect x="8" y="20" width="3" height="2" fill="#FAFAFA" />

      {/* Inner clear plastic hub & spindle hole */}
      <rect x="11" y="10" width="6" height="8" fill="#71717A" />
      <rect x="10" y="11" width="8" height="6" fill="#71717A" />
      <rect x="12" y="11" width="4" height="6" fill="#A1A1AA" />
      <rect x="12" y="12" width="4" height="4" fill="#09090B" />
    </g>
  </svg>
)

export type JourneyStopId = 'nainital' | 'hyderabad' | 'groww' | 'jiohotstar' | 'cambridge'

/**
 * 2,084m to 6m: 3/4 Aerial Alpine Expedition Map (Everest / National Geographic style)
 * Sculpted faceted mountain relief with winding switchback expedition route, camp triangles,
 * ridge typography, and true SVG path-following mountaineer animation (zero jumping!).
 */
const EXPEDITION_PATH =
  'M 54 34 C 74 36, 78 52, 66 64 C 54 76, 86 86, 114 96 C 136 104, 152 84, 166 72 C 180 60, 198 66, 212 72 C 228 78, 242 64, 256 64 C 274 64, 282 86, 294 102 C 304 114, 316 118, 330 118'

const INITIAL_STOP_FRACTIONS: Record<JourneyStopId, number> = {
  nainital: 0.0,
  hyderabad: 0.3,
  groww: 0.51,
  jiohotstar: 0.75,
  cambridge: 1.0,
}

const CAMP_META: Array<{
  id: JourneyStopId
  campTag: string
  name: string
  alt: string
  color: string
  labelDx: number
  labelDy: number
}> = [
  {
    id: 'nainital',
    campTag: 'SUMMIT',
    name: 'NAINITAL',
    alt: '2,084m',
    color: '#38BDF8',
    labelDx: 36,
    labelDy: -14,
  },
  {
    id: 'hyderabad',
    campTag: 'VALLEY',
    name: 'HYDERABAD',
    alt: '542m',
    color: '#F59E0B',
    labelDx: 0,
    labelDy: 20,
  },
  {
    id: 'groww',
    campTag: 'RIDGE',
    name: 'GROWW',
    alt: '920m',
    color: '#34D399',
    labelDx: 0,
    labelDy: -18,
  },
  {
    id: 'jiohotstar',
    campTag: 'TRAVERSE',
    name: 'JIOHOTSTAR',
    alt: '920m',
    color: '#818CF8',
    labelDx: 4,
    labelDy: -18,
  },
  {
    id: 'cambridge',
    campTag: 'SEA LEVEL',
    name: 'CAMBRIDGE',
    alt: '6m',
    color: '#10B981',
    labelDx: -16,
    labelDy: 18,
  },
]

export const PixelElevationProfile: React.FC<{
  activeStop: JourneyStopId
  hiking?: boolean
  onSelectStop?: (id: JourneyStopId) => void
  className?: string
}> = ({ activeStop, hiking = false, onSelectStop, className = '' }) => {
  const pathRef = React.useRef<SVGPathElement | null>(null)
  const animRef = React.useRef<{ progress: number; rafId: number }>({
    progress: INITIAL_STOP_FRACTIONS[activeStop],
    rafId: 0,
  })

  const [pathLen, setPathLen] = React.useState(420)
  const [progress, setProgress] = React.useState(INITIAL_STOP_FRACTIONS[activeStop])
  const [campCoords, setCampCoords] = React.useState<Record<JourneyStopId, { x: number; y: number }>>({
    nainital: { x: 54, y: 34 },
    hyderabad: { x: 114, y: 96 },
    groww: { x: 174, y: 68 },
    jiohotstar: { x: 256, y: 64 },
    cambridge: { x: 330, y: 118 },
  })
  const [hikerPos, setHikerPos] = React.useState<{ x: number; y: number; facingLeft: boolean }>({
    x: 330,
    y: 118,
    facingLeft: false,
  })
  const [strideFrame, setStrideFrame] = React.useState(0)
  const [isMoving, setIsMoving] = React.useState(false)

  // Compute exact (x, y) coordinates for every camp directly from the SVG path so hiker & camps align 0.0px!
  React.useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return
    const total = pathEl.getTotalLength()
    setPathLen(total)

    const exactCoords = {} as Record<JourneyStopId, { x: number; y: number }>
    ;(Object.keys(INITIAL_STOP_FRACTIONS) as JourneyStopId[]).forEach((id) => {
      const p = pathEl.getPointAtLength(total * INITIAL_STOP_FRACTIONS[id])
      exactCoords[id] = { x: p.x, y: p.y }
    })
    setCampCoords(exactCoords)

    const pt = pathEl.getPointAtLength(total * animRef.current.progress)
    setHikerPos({ x: pt.x, y: pt.y, facingLeft: false })
  }, [])

  // Smoothly walk the mountaineer strictly along the winding switchback path (never jumping!)
  React.useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return
    const total = pathEl.getTotalLength()
    setPathLen(total)

    const target = INITIAL_STOP_FRACTIONS[activeStop]
    const start = animRef.current.progress
    const delta = target - start

    if (Math.abs(delta) < 0.001) {
      const pt = pathEl.getPointAtLength(total * target)
      setHikerPos((prev) => ({ ...prev, x: pt.x, y: pt.y }))
      setProgress(target)
      setIsMoving(false)
      return
    }

    if (animRef.current.rafId) cancelAnimationFrame(animRef.current.rafId)

    // Scale walk duration smoothly to distance along the trail (650ms..1350ms)
    const duration = Math.max(650, Math.min(1350, Math.abs(delta) * 1600))
    const startTime = performance.now()
    setIsMoving(true)

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      // Smooth ease-in-out cubic along the trail
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      const cur = start + delta * eased
      animRef.current.progress = cur

      const dist = Math.max(0, Math.min(total, total * cur))
      const pt = pathEl.getPointAtLength(dist)
      const lookAhead = pathEl.getPointAtLength(
        Math.max(0, Math.min(total, dist + (delta >= 0 ? 2 : -2))),
      )

      setProgress(cur)
      setHikerPos({
        x: pt.x,
        y: pt.y,
        facingLeft: lookAhead.x < pt.x - 0.1,
      })
      setStrideFrame(Math.floor((now - startTime) / 110) % 2)

      if (t < 1) {
        animRef.current.rafId = requestAnimationFrame(step)
      } else {
        const finalPt = pathEl.getPointAtLength(total * target)
        animRef.current.progress = target
        setProgress(target)
        setHikerPos((prev) => ({ ...prev, x: finalPt.x, y: finalPt.y }))
        setIsMoving(false)
      }
    }

    animRef.current.rafId = requestAnimationFrame(step)
    return () => {
      if (animRef.current.rafId) cancelAnimationFrame(animRef.current.rafId)
    }
  }, [activeStop])

  const camps = CAMP_META.map((meta) => ({
    ...meta,
    x: campCoords[meta.id].x,
    y: campCoords[meta.id].y,
  }))

  const walking = isMoving || hiking

  return (
    <svg
      viewBox="0 0 380 156"
      className={`pixel-art w-full h-auto block select-none ${className}`}
      role="img"
      aria-label="3/4 aerial alpine expedition map from Nainital Summit at 2,084 meters to Cambridge Base Camp at 6 meters"
    >
      <defs>
        <linearGradient id="alpine-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090D16" />
          <stop offset="55%" stopColor="#121A2B" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="valley-mist" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Atmospheric Alpine Sky */}
      <rect x="0" y="0" width="380" height="156" fill="url(#alpine-sky)" />

      {/* Subtle Horizon Glow behind the Himalayan Summit */}
      <ellipse cx="64" cy="30" rx="74" ry="20" fill="#F59E0B" opacity="0.09" />
      <ellipse cx="268" cy="36" rx="68" ry="18" fill="#38BDF8" opacity="0.07" />

      {/* === SCULPTED 3/4 AERIAL MOUNTAIN RELIEF (Light & Shadow Facets) === */}

      {/* Far background alpine peaks */}
      <polygon points="0,78 24,36 48,54 88,24 122,52 158,34 198,62 238,40 286,58 332,44 380,72 380,156 0,156" fill="#151D2C" />
      {/* Far snow-lit facets */}
      <polygon points="24,36 36,45 24,48" fill="#94A3B8" opacity="0.28" />
      <polygon points="88,24 105,38 90,42" fill="#BAE6FD" opacity="0.3" />
      <polygon points="158,34 176,46 160,50" fill="#94A3B8" opacity="0.22" />

      {/* Main Nainital Massif (Left-Top Summit: 2,084m): Dual-Facet Light vs Shadow */}
      {/* Dark granite shadow face (left) */}
      <polygon points="0,156 0,68 24,44 54,32 62,88 32,124 0,156" fill="#18202E" />
      {/* Sunlit snow-ribbed Southeast face (right of summit) */}
      <polygon points="54,32 96,56 124,96 78,120 42,96" fill="#293548" />
      {/* Crisp snow ridge & glacier icefall streaks */}
      <polygon points="54,32 76,46 66,54 48,44" fill="#E0F2FE" opacity="0.72" />
      <polygon points="54,32 42,46 49,49 58,40" fill="#BAE6FD" opacity="0.45" />
      <polygon points="74,52 94,68 84,74 66,60" fill="#CBD5E1" opacity="0.35" />

      {/* Central Valley Glacier / Deccan Saddle (Hyderabad: 542m) */}
      <polygon points="62,88 114,96 156,124 114,156 26,156" fill="#1B1F27" />
      <polygon points="84,82 126,96 112,118 76,102" fill="#334155" opacity="0.55" />

      {/* Secondary Ridge: Mysore / Bengaluru Plateau (Groww & JioHotstar: 920m) */}
      {/* Shadow face */}
      <polygon points="124,96 174,56 214,68 186,124 134,156 114,156" fill="#1C272B" />
      {/* Lit emerald-slate ridge face */}
      <polygon points="174,56 218,54 256,56 292,98 248,136 186,124" fill="#233336" />
      {/* Sunlit plateau snow/granite crest highlights */}
      <polygon points="174,56 196,60 184,72 164,66" fill="#94A3B8" opacity="0.32" />
      <polygon points="256,56 276,68 264,78 244,66" fill="#94A3B8" opacity="0.32" />

      {/* Right Descent into Fenland Basin (Cambridge Base Camp: 6m) */}
      <polygon points="256,56 306,88 354,114 380,118 380,156 226,156" fill="#13221F" />
      <polygon points="282,92 330,118 380,122 380,156 264,156" fill="#162C25" />

      {/* Soft Valley Cloud Wisps (like Everest's Western Cwm & Khumbu mist) */}
      <g opacity="0.22">
        <rect x="6" y="106" width="38" height="4" fill="#E2E8F0" />
        <rect x="14" y="102" width="22" height="4" fill="#E2E8F0" />
        <rect x="192" y="124" width="44" height="4" fill="#E2E8F0" />
        <rect x="202" y="120" width="24" height="4" fill="#E2E8F0" />
      </g>

      {/* Accurate Geographic Region Labels */}
      <text x="16" y="72" fill="#94A3B8" fontSize="4.4" fontStyle="italic" fontFamily="serif" opacity="0.65">
        Kumaon Himalayas
      </text>
      <text x="118" y="136" fill="#94A3B8" fontSize="4.4" fontStyle="italic" fontFamily="serif" opacity="0.6">
        Deccan Plateau
      </text>
      <text x="196" y="96" fill="#94A3B8" fontSize="4.4" fontStyle="italic" fontFamily="serif" opacity="0.6">
        Mysore Plateau
      </text>
      <text x="302" y="148" fill="#94A3B8" fontSize="4.4" fontStyle="italic" fontFamily="serif" opacity="0.6">
        The Fens
      </text>

      {/* Accurate Elevation Scale Indicator (Top Right: replaces geographic compass on a chronological traverse) */}
      <g transform="translate(340, 12)" opacity="0.65">
        <text x="16" y="4" textAnchor="middle" fill="#A1A1AA" fontSize="3.8" fontFamily="monospace">
          2,084M
        </text>
        <rect x="15.5" y="6" width="1" height="13" fill="#71717A" />
        <polygon points="16,5 14,8 18,8" fill="#F59E0B" />
        <polygon points="16,20 14,17 18,17" fill="#10B981" />
        <text x="16" y="25" textAnchor="middle" fill="#A1A1AA" fontSize="3.8" fontFamily="monospace">
          6M
        </text>
      </g>

      {/* === WINDING GOLDEN EXPEDITION ROUTE === */}
      {/* Full unvisited route (subtle dashed alpine track) */}
      <path
        ref={pathRef}
        d={EXPEDITION_PATH}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="1.75"
        strokeDasharray="3 3"
        opacity="0.32"
      />

      {/* Completed / Active Golden Expedition Route (draws smoothly along exact switchbacks!) */}
      <path
        d={EXPEDITION_PATH}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={Math.max(0, pathLen * (1 - progress))}
      />

      {/* Summit Pennant Flag at Nainital Peak (2,084m) */}
      <g transform="translate(52, 16)">
        <rect x="1" y="0" width="1.2" height="16" fill="#E4E4E7" />
        <polygon points="2.2,1 12,4 2.2,8" fill="#EF4444" />
        <rect x="3" y="3" width="2" height="2" fill="#FDE047" />
      </g>

      {/* Tiny Gothic Spires at Cambridge Base Camp (6m) */}
      <g transform="translate(344, 98)">
        <rect x="2" y="2" width="1" height="4" fill="#34D399" />
        <rect x="1" y="6" width="3" height="12" fill="#D4D4D8" />
        <rect x="4" y="10" width="7" height="8" fill="#A1A1AA" />
        <rect x="12" y="2" width="1" height="4" fill="#34D399" />
        <rect x="11" y="6" width="3" height="12" fill="#D4D4D8" />
        <rect x="6" y="13" width="3" height="5" fill="#18181B" />
      </g>

      {/* === INTERACTIVE CAMP MARKERS (Everest Triangle ▲ Pins + Callouts) === */}
      {camps.map((c) => {
        const isActive = c.id === activeStop
        const isReached = INITIAL_STOP_FRACTIONS[c.id] <= progress + 0.01
        return (
          <g
            key={c.id}
            onClick={() => onSelectStop?.(c.id)}
            className="cursor-pointer"
          >
            {/* Generous hit target */}
            <circle cx={c.x} cy={c.y} r="15" fill="transparent" />

            {/* Subtle pulsing halo on active camp */}
            {isActive && (
              <circle
                cx={c.x}
                cy={c.y}
                r="7"
                fill={c.color}
                opacity="0.22"
              />
            )}

            {/* Classic Expedition Camp Triangle (▲) */}
            <polygon
              points={`${c.x},${c.y - 4.5} ${c.x - 4.5},${c.y + 3.5} ${c.x + 4.5},${c.y + 3.5}`}
              fill={isActive ? c.color : isReached ? '#F59E0B' : '#27272A'}
              stroke={isActive ? '#FAFAFA' : '#FDE68A'}
              strokeWidth="1"
            />

            {/* Crisp Expedition Callout Label (Camp Tag + City + Altitude) */}
            <g transform={`translate(${c.x + c.labelDx}, ${c.y + c.labelDy})`}>
              <text
                x="0"
                y="0"
                textAnchor="middle"
                fill={isActive ? '#FDE047' : '#A1A1AA'}
                fontSize="4.2"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {c.campTag} · {c.alt}
              </text>
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fill={isActive ? '#FAFAFA' : '#CBD5E1'}
                fontSize="5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {c.name}
              </text>
            </g>
          </g>
        )
      })}

      {/* === PATH-FOLLOWING PIXEL MOUNTAINEER (Walks smoothly along every switchback!) === */}
      <g
        transform={`translate(${hikerPos.x}, ${hikerPos.y - 12}) scale(${hikerPos.facingLeft ? -1 : 1}, 1)`}
      >
        <g transform={`translate(-5, ${walking && strideFrame === 1 ? -1 : 0})`}>
          {/* Alpine Pack */}
          <rect x="0" y="3" width="3" height="5" fill="#F59E0B" />
          <rect x="0" y="4" width="2" height="2" fill="#FDE047" />
          {/* Red Beanie & Head */}
          <rect x="3" y="0" width="4" height="2" fill="#EF4444" />
          <rect x="3" y="2" width="4" height="3" fill="#F5CBA7" />
          <rect x="6" y="3" width="1" height="1" fill="#09090B" />
          {/* Parka */}
          <rect x="3" y="5" width="4" height="4" fill="#38BDF8" />
          {/* Alternating Stride Legs */}
          {walking && strideFrame === 1 ? (
            <>
              <rect x="2" y="9" width="2" height="3" fill="#1E293B" />
              <rect x="6" y="9" width="2" height="3" fill="#1E293B" />
            </>
          ) : (
            <>
              <rect x="3" y="9" width="2" height="3" fill="#1E293B" />
              <rect x="5" y="9" width="2" height="3" fill="#1E293B" />
            </>
          )}
          {/* Ice Axe / Trekking Pole */}
          <rect x="7" y="6" width="1" height="2" fill="#E4E4E7" />
          <rect x="8" y="8" width="1" height="4" fill="#E4E4E7" />
        </g>
      </g>
    </svg>
  )
}

const STOP_BOAT_X: Record<JourneyStopId, number> = {
  nainital: 28,
  hyderabad: 86,
  groww: 136,
  jiohotstar: 174,
  cambridge: 226,
}

/**
 * Continuous 260x88 Pixel River Panorama:
 * Nainital -> BITS Hyderabad -> Bangalore (Groww & JioHotstar) -> Cambridge (Queens' College)
 * Animated pixel rowing shell glides smoothly along the river between docks!
 */
export const PixelJourneyRiver: React.FC<{
  activeStop: JourneyStopId
  rowing: boolean
  onSelectStop: (id: JourneyStopId) => void
  className?: string
}> = ({ activeStop, rowing, onSelectStop, className = '' }) => {
  const boatX = STOP_BOAT_X[activeStop]
  const isAct = (id: JourneyStopId) => activeStop === id

  return (
    <svg
      viewBox="0 0 260 88"
      preserveAspectRatio="xMidYMid meet"
      className={`pixel-art w-full h-auto block ${className}`}
      aria-label="Animated pixel river journey from Nainital to BITS Hyderabad, Bangalore (Groww and JioHotstar), and Cambridge"
    >
      {/* === NIGHT-TO-DAWN PIXEL SKY === */}
      <rect x="0" y="0" width="260" height="58" fill="#09090B" />
      <rect x="0" y="34" width="260" height="24" fill="#111116" />
      {/* Subtle stars across the sky */}
      <rect x="14" y="7" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
      <rect x="48" y="11" width="1" height="1" fill="#FAFAFA" opacity="0.45" />
      <rect x="94" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.55" />
      <rect x="146" y="8" width="1" height="1" fill="#FAFAFA" opacity="0.5" />
      <rect x="206" y="7" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
      <rect x="242" y="12" width="1" height="1" fill="#FAFAFA" opacity="0.4" />

      {/* === STOP 1: NAINITAL HILLS & ACCURATE ST. JOSEPH'S COLLEGE (x=0..62) === */}
      <g onClick={() => onSelectStop('nainital')} className="cursor-pointer">
        <rect x="0" y="10" width="62" height="48" fill="transparent" />
        {/* Misty Himalayan ridges behind St. Joseph's */}
        <rect x="2" y="26" width="20" height="30" fill="#1E293B" />
        <rect x="7" y="20" width="10" height="6" fill="#334155" />
        <rect x="24" y="22" width="30" height="34" fill="#1E293B" />
        <rect x="31" y="17" width="16" height="5" fill="#334155" />

        {/* Left Stone Chapel Wing (matching photo) */}
        <rect x="5" y="40" width="12" height="16" fill="#78716C" />
        <rect x="7" y="37" width="8" height="3" fill="#78716C" />
        <rect x="9" y="35" width="4" height="2" fill="#A8A29E" />
        <rect x="10" y="44" width="2" height="4" fill="#292524" />

        {/* Main St. Joseph's Slate-Blue Wing + Twin Tall Pyramidal Red Roofs */}
        {/* Left Tower (slate blue walls + steep brick-red pyramidal roof + dormer) */}
        <rect x="18" y="36" width="11" height="20" fill={isAct('nainital') ? '#5B8FB9' : '#4A7296'} />
        <rect x="17" y="33" width="13" height="3" fill={isAct('nainital') ? '#B94A3E' : '#993B31'} />
        <rect x="19" y="29" width="9" height="4" fill={isAct('nainital') ? '#B94A3E' : '#993B31'} />
        <rect x="21" y="25" width="5" height="4" fill={isAct('nainital') ? '#C85346' : '#993B31'} />
        <rect x="23" y="22" width="1" height="3" fill={isAct('nainital') ? '#C85346' : '#993B31'} />
        {/* Dark dormer peak on left roof */}
        <rect x="22" y="31" width="3" height="3" fill="#27272A" />

        {/* Center Veranda & Arched Hall connecting the twin towers */}
        <rect x="29" y="41" width="14" height="15" fill={isAct('nainital') ? '#4E7FA8' : '#3E6282'} />
        <rect x="33" y="38" width="6" height="3" fill={isAct('nainital') ? '#5B8FB9' : '#4A7296'} />
        <rect x="35" y="36" width="2" height="2" fill={isAct('nainital') ? '#5B8FB9' : '#4A7296'} />
        {/* Red veranda balcony rail & dark colonnade arches */}
        <rect x="29" y="47" width="14" height="1" fill="#993B31" />
        <rect x="30" y="50" width="3" height="6" fill="#18181B" />
        <rect x="35" y="50" width="3" height="6" fill="#18181B" />
        <rect x="39" y="50" width="3" height="6" fill="#18181B" />

        {/* Right Tower (matching twin slate-blue tower + steep brick-red roof) */}
        <rect x="43" y="36" width="11" height="20" fill={isAct('nainital') ? '#5B8FB9' : '#4A7296'} />
        <rect x="42" y="33" width="13" height="3" fill={isAct('nainital') ? '#B94A3E' : '#993B31'} />
        <rect x="44" y="29" width="9" height="4" fill={isAct('nainital') ? '#B94A3E' : '#993B31'} />
        <rect x="46" y="25" width="5" height="4" fill={isAct('nainital') ? '#C85346' : '#993B31'} />
        <rect x="48" y="22" width="1" height="3" fill={isAct('nainital') ? '#C85346' : '#993B31'} />
        <rect x="47" y="31" width="3" height="3" fill="#27272A" />

        {/* Crisp Gothic arched windows on both towers */}
        <rect x="20" y="39" width="2" height="3" fill="#1E293B" />
        <rect x="25" y="39" width="2" height="3" fill="#1E293B" />
        <rect x="20" y="45" width="2" height="4" fill="#FEF08A" />
        <rect x="25" y="45" width="2" height="4" fill="#FEF08A" />
        <rect x="45" y="39" width="2" height="3" fill="#1E293B" />
        <rect x="50" y="39" width="2" height="3" fill="#1E293B" />
        <rect x="45" y="45" width="2" height="4" fill="#FEF08A" />
        <rect x="50" y="45" width="2" height="4" fill="#FEF08A" />

        {/* Lush hillside pine hedge along base */}
        <rect x="5" y="54" width="50" height="2" fill="#065F46" />
        {isAct('nainital') && <rect x="34" y="55" width="4" height="2" fill="#38BDF8" />}
      </g>

      {/* === STOP 2: HYDERABAD · BITS PILANI CAMPUS (x=64..116) === */}
      <g onClick={() => onSelectStop('hyderabad')} className="cursor-pointer">
        <rect x="64" y="10" width="52" height="48" fill="transparent" />
        {/* Warm Deccan horizon glow */}
        <rect x="68" y="38" width="44" height="18" fill="#27272A" opacity="0.5" />
        {/* BITS Hyderabad iconic geometric white campus dome & academic block */}
        <rect x="74" y="40" width="32" height="16" fill={isAct('hyderabad') ? '#E4E4E7' : '#A1A1AA'} />
        <rect x="81" y="32" width="18" height="8" fill={isAct('hyderabad') ? '#FAFAFA' : '#D4D4D8'} />
        <rect x="85" y="28" width="10" height="4" fill={isAct('hyderabad') ? '#FAFAFA' : '#D4D4D8'} />
        {/* BITS red/gold accent band */}
        <rect x="74" y="43" width="32" height="2" fill="#DC2626" />
        <rect x="81" y="38" width="18" height="1" fill="#F59E0B" />
        {/* Campus arch windows */}
        <rect x="77" y="47" width="3" height="5" fill="#18181B" />
        <rect x="84" y="47" width="3" height="5" fill="#18181B" />
        <rect x="93" y="47" width="3" height="5" fill="#18181B" />
        <rect x="100" y="47" width="3" height="5" fill="#18181B" />
        {/* Tiny Charminar silhouette in background right */}
        <rect x="108" y="44" width="6" height="12" fill="#52525B" />
        <rect x="108" y="39" width="1" height="5" fill="#71717A" />
        <rect x="113" y="39" width="1" height="5" fill="#71717A" />
        {isAct('hyderabad') && <rect x="88" y="55" width="4" height="2" fill="#F59E0B" />}
      </g>

      {/* === STOP 3A & 3B: BANGALORE TWIN SKYLINE (GROWW + JIOHOTSTAR, x=120..198) === */}
      {/* Shared Bangalore Garden City canopy connecting both towers */}
      <rect x="122" y="49" width="74" height="7" fill="#065F46" opacity="0.65" />
      <rect x="155" y="44" width="8" height="12" fill="#10B981" opacity="0.5" />

      {/* 3A. GROWW TOWER (x=124..156) */}
      <g onClick={() => onSelectStop('groww')} className="cursor-pointer">
        <rect x="122" y="10" width="36" height="48" fill="transparent" />
        <rect x="128" y="24" width="22" height="32" fill={isAct('groww') ? '#27272A' : '#18181B'} />
        <rect x="129" y="25" width="20" height="30" fill="#27272A" />
        {/* Groww Mint-Green & Sky-Blue Rising Chart Rooftop Emblem */}
        <rect x="131" y="19" width="16" height="5" fill="#09090B" />
        <rect x="133" y="22" width="3" height="2" fill="#00D09C" />
        <rect x="137" y="21" width="3" height="3" fill="#00D09C" />
        <rect x="141" y="19" width="4" height="5" fill="#38BDF8" />
        {/* Lit office windows */}
        <rect x="132" y="29" width="4" height="2" fill={isAct('groww') ? '#34D399' : '#52525B'} />
        <rect x="140" y="29" width="6" height="2" fill={isAct('groww') ? '#34D399' : '#52525B'} />
        <rect x="132" y="34" width="6" height="2" fill={isAct('groww') ? '#38BDF8' : '#52525B'} />
        <rect x="141" y="34" width="5" height="2" fill={isAct('groww') ? '#34D399' : '#52525B'} />
        <rect x="132" y="39" width="5" height="2" fill={isAct('groww') ? '#34D399' : '#52525B'} />
        <rect x="140" y="39" width="6" height="2" fill={isAct('groww') ? '#38BDF8' : '#52525B'} />
        <rect x="132" y="44" width="14" height="2" fill={isAct('groww') ? '#00D09C' : '#3F3F46'} />
        {isAct('groww') && <rect x="137" y="55" width="4" height="2" fill="#00D09C" />}
      </g>

      {/* 3B. JIOHOTSTAR TOWER (x=160..196, sleek streaming glass tower + rooftop play screen) */}
      <g onClick={() => onSelectStop('jiohotstar')} className="cursor-pointer">
        <rect x="160" y="10" width="38" height="48" fill="transparent" />
        <rect x="166" y="23" width="24" height="33" fill={isAct('jiohotstar') ? '#1E3A8A' : '#1E293B'} />
        <rect x="168" y="25" width="20" height="30" fill="#172554" />
        {/* Sleek rooftop streaming billboard with glowing pixel Play triangle (no church cross!) */}
        <rect x="169" y="15" width="18" height="8" fill="#09090B" />
        <rect x="170" y="16" width="16" height="6" fill={isAct('jiohotstar') ? '#2563EB' : '#1E40AF'} />
        <rect x="175" y="17" width="2" height="4" fill="#FAFAFA" />
        <rect x="177" y="18" width="2" height="2" fill="#FAFAFA" />
        <rect x="179" y="18" width="1" height="2" fill="#F472B6" />
        {/* Lit streaming glass rows */}
        <rect x="170" y="28" width="16" height="2" fill={isAct('jiohotstar') ? '#38BDF8' : '#334155'} />
        <rect x="170" y="33" width="16" height="2" fill={isAct('jiohotstar') ? '#818CF8' : '#334155'} />
        <rect x="170" y="38" width="16" height="2" fill={isAct('jiohotstar') ? '#F472B6' : '#334155'} />
        <rect x="170" y="43" width="16" height="2" fill={isAct('jiohotstar') ? '#38BDF8' : '#334155'} />
        <rect x="170" y="48" width="16" height="2" fill={isAct('jiohotstar') ? '#60A5FA' : '#334155'} />
        {isAct('jiohotstar') && <rect x="176" y="55" width="4" height="2" fill="#60A5FA" />}
      </g>

      {/* === STOP 4: CAMBRIDGE · KING'S COLLEGE CHAPEL (x=202..258) === */}
      <g onClick={() => onSelectStop('cambridge')} className="cursor-pointer">
        <rect x="202" y="10" width="58" height="48" fill="transparent" />
        {/* Iconic King's College Chapel pale cream limestone nave */}
        <rect x="210" y="30" width="36" height="26" fill={isAct('cambridge') ? '#E7E5E4' : '#D6D3D1'} />
        {/* Upper crenellated parapet & pitch roofline */}
        <rect x="212" y="27" width="32" height="3" fill={isAct('cambridge') ? '#D6D3D1' : '#A8A29E'} />
        {/* 4 Iconic Gothic Corner Pinnacles / Turrets rising tall */}
        <rect x="208" y="18" width="3" height="38" fill={isAct('cambridge') ? '#F5F5F4' : '#D6D3D1'} />
        <rect x="209" y="14" width="1" height="4" fill="#FAFAFA" />
        <rect x="214" y="21" width="2" height="9" fill="#A8A29E" />

        <rect x="245" y="18" width="3" height="38" fill={isAct('cambridge') ? '#F5F5F4' : '#D6D3D1'} />
        <rect x="246" y="14" width="1" height="4" fill="#FAFAFA" />
        <rect x="240" y="21" width="2" height="9" fill="#A8A29E" />

        {/* Vertical Gothic Buttresses & Tall Stained-Glass Lancet Windows */}
        <rect x="214" y="34" width="4" height="16" fill="#27272A" />
        <rect x="215" y="35" width="2" height="14" fill={isAct('cambridge') ? '#FDE047' : '#78716C'} opacity="0.8" />

        <rect x="221" y="34" width="4" height="16" fill="#27272A" />
        <rect x="222" y="35" width="2" height="14" fill={isAct('cambridge') ? '#38BDF8' : '#78716C'} opacity="0.75" />

        <rect x="228" y="34" width="4" height="16" fill="#27272A" />
        <rect x="229" y="35" width="2" height="14" fill={isAct('cambridge') ? '#FDE047' : '#78716C'} opacity="0.8" />

        <rect x="235" y="34" width="4" height="16" fill="#27272A" />
        <rect x="236" y="35" width="2" height="14" fill={isAct('cambridge') ? '#38BDF8' : '#78716C'} opacity="0.75" />

        {/* Emerald River Cam lawn & weeping willow on far bank */}
        <rect x="205" y="54" width="48" height="2" fill="#059669" />
        <rect x="251" y="38" width="7" height="11" fill="#047857" />
        <rect x="253" y="49" width="3" height="7" fill="#451A03" />
        {isAct('cambridge') && <rect x="226" y="55" width="4" height="2" fill="#10B981" />}
      </g>

      {/* === RIVERBANK EDGE === */}
      <rect x="0" y="56" width="260" height="2" fill="#27272A" />

      {/* === CONTINUOUS PIXEL RIVER === */}
      <rect x="0" y="58" width="260" height="30" fill="#0F172A" />
      <rect x="0" y="58" width="260" height="4" fill="#1E293B" />
      {/* Subtle shimmering river ripples */}
      <rect x="16" y="64" width="12" height="1" fill="#38BDF8" opacity="0.22" />
      <rect x="62" y="75" width="16" height="1" fill="#38BDF8" opacity="0.18" />
      <rect x="118" y="65" width="14" height="1" fill="#38BDF8" opacity="0.22" />
      <rect x="168" y="77" width="18" height="1" fill="#38BDF8" opacity="0.18" />
      <rect x="220" y="64" width="14" height="1" fill="#38BDF8" opacity="0.24" />

      {/* Subtle dotted journey lane in the water */}
      <line
        x1="28"
        y1="72"
        x2="232"
        y2="72"
        stroke="#38BDF8"
        strokeWidth="1"
        strokeDasharray="2 4"
        opacity="0.25"
      />

      {/* === ANIMATED PIXEL ROWING SHELL & ROWER === */}
      <g
        style={{
          transform: `translateX(${boatX}px)`,
          transition: 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* White pixel wake trailing behind the stern while rowing */}
        {rowing && (
          <g opacity="0.75">
            <rect x="-18" y="71" width="5" height="1" fill="#BAE6FD" />
            <rect x="-24" y="73" width="4" height="1" fill="#7DD3FC" />
            <rect x="-14" y="73" width="3" height="1" fill="#FAFAFA" />
          </g>
        )}

        {/* Sleek racing single scull hull (centered around x=0, y=69..73) */}
        <rect x="-13" y="70" width="26" height="2" fill="#FAFAFA" />
        <rect x="-11" y="72" width="22" height="1" fill="#10B981" />
        <rect x="13" y="70" width="3" height="1" fill="#FAFAFA" />
        <rect x="-15" y="70" width="2" height="1" fill="#D4D4D8" />

        {/* Pixel Rower (Nipun in Queens' dark green & white kit) */}
        <rect x="-2" y="61" width="4" height="4" fill="#E5A97C" />
        <rect x="-2" y="60" width="4" height="2" fill="#18181B" />
        <rect x="-3" y="65" width="6" height="5" fill="#10B981" />
        <rect x="-2" y="67" width="4" height="1" fill="#FAFAFA" />

        {/* Animated Dipping Oar with Queens' Green Blade! */}
        <g className={rowing ? 'animate-oar-dip' : ''}>
          <rect x="1" y="66" width="2" height="8" fill="#D4D4D8" />
          <rect x="0" y="73" width="4" height="3" fill="#10B981" />
        </g>
      </g>
    </svg>
  )
}
