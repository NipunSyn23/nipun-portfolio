import React from 'react'
import type { ProjectSpriteKey } from '../data/portfolio'

/**
 * Mathematical Bridge (Queens' College, Cambridge) Pixel Panorama
 * Crisp 160x64 pixel-art backdrop for the Clash-style hero banner.
 */
export const MathematicalBridgeBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 64"
    preserveAspectRatio="xMidYMid slice"
    className={`pixel-art w-full h-full ${className}`}
    aria-label="Pixel art of the Mathematical Bridge at Queens' College, Cambridge"
  >
    {/* Night Sky gradient bands */}
    <rect x="0" y="0" width="160" height="40" fill="#0B0C10" />
    <rect x="0" y="24" width="160" height="16" fill="#12141C" />
    <rect x="0" y="34" width="160" height="6" fill="#181B26" />

    {/* Pixel Stars & Crescent Moon */}
    <rect x="14" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.7" />
    <rect x="34" y="10" width="1" height="1" fill="#FAFAFA" opacity="0.5" />
    <rect x="62" y="5" width="1" height="1" fill="#FAFAFA" opacity="0.8" />
    <rect x="108" y="8" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
    <rect x="144" y="6" width="1" height="1" fill="#FAFAFA" opacity="0.8" />
    <rect x="132" y="14" width="1" height="1" fill="#FAFAFA" opacity="0.4" />
    {/* Moon */}
    <rect x="138" y="7" width="4" height="4" fill="#F4F4F5" />
    <rect x="140" y="7" width="2" height="3" fill="#0B0C10" />

    {/* Left Queens' College Brick Building (President's Lodge / Old Court) */}
    <rect x="0" y="12" width="28" height="32" fill="#272022" />
    <rect x="0" y="10" width="26" height="2" fill="#3B2D30" />
    <rect x="4" y="6" width="5" height="4" fill="#272022" />
    <rect x="16" y="7" width="4" height="3" fill="#272022" />
    {/* Warm lit Tudor windows */}
    <rect x="5" y="16" width="3" height="4" fill="#F59E0B" opacity="0.85" />
    <rect x="13" y="16" width="3" height="4" fill="#FBBF24" opacity="0.7" />
    <rect x="21" y="16" width="3" height="4" fill="#18181B" />
    <rect x="5" y="25" width="3" height="4" fill="#18181B" />
    <rect x="13" y="25" width="3" height="4" fill="#F59E0B" opacity="0.75" />
    <rect x="21" y="25" width="3" height="4" fill="#FBBF24" opacity="0.65" />

    {/* Right Queens' College Bank Building */}
    <rect x="132" y="14" width="28" height="30" fill="#231D1F" />
    <rect x="134" y="11" width="26" height="3" fill="#362A2D" />
    <rect x="138" y="18" width="3" height="4" fill="#F59E0B" opacity="0.8" />
    <rect x="146" y="18" width="3" height="4" fill="#18181B" />
    <rect x="153" y="18" width="3" height="4" fill="#FBBF24" opacity="0.7" />
    <rect x="138" y="27" width="3" height="4" fill="#FBBF24" opacity="0.6" />
    <rect x="146" y="27" width="3" height="4" fill="#F59E0B" opacity="0.85" />

    {/* Distant Willow Tree silhouettes along the Cam */}
    <rect x="30" y="26" width="12" height="12" fill="#141E19" />
    <rect x="32" y="22" width="8" height="4" fill="#182620" />
    <rect x="118" y="27" width="12" height="11" fill="#141E19" />
    <rect x="120" y="23" width="8" height="4" fill="#182620" />

    {/* River Cam Water */}
    <rect x="0" y="40" width="160" height="24" fill="#0F172A" />
    <rect x="0" y="42" width="160" height="4" fill="#131E36" />
    <rect x="0" y="52" width="160" height="12" fill="#0B1120" />
    {/* Water pixel reflections */}
    <rect x="8" y="45" width="10" height="1" fill="#334155" opacity="0.6" />
    <rect x="50" y="47" width="14" height="1" fill="#475569" opacity="0.5" />
    <rect x="92" y="45" width="16" height="1" fill="#334155" opacity="0.55" />
    <rect x="134" y="48" width="12" height="1" fill="#475569" opacity="0.5" />
    <rect x="32" y="55" width="18" height="1" fill="#1E293B" />
    <rect x="108" y="57" width="20" height="1" fill="#1E293B" />
    {/* Warm window reflections in the Cam */}
    <rect x="5" y="44" width="3" height="1" fill="#F59E0B" opacity="0.25" />
    <rect x="13" y="46" width="3" height="1" fill="#F59E0B" opacity="0.2" />
    <rect x="138" y="44" width="3" height="1" fill="#F59E0B" opacity="0.25" />

    {/* THE MATHEMATICAL BRIDGE — Iconic Tangent & Radial Timber Trusses */}
    {/* Stone abutments */}
    <rect x="26" y="34" width="10" height="12" fill="#3F3F46" />
    <rect x="124" y="34" width="10" height="12" fill="#3F3F46" />

    {/* Lower arch curve (pixel stepped) */}
    <rect x="36" y="36" width="8" height="2" fill="#785233" />
    <rect x="44" y="34" width="10" height="2" fill="#8C623E" />
    <rect x="54" y="32" width="14" height="2" fill="#9C6F47" />
    <rect x="68" y="31" width="24" height="2" fill="#A8794F" />
    <rect x="92" y="32" width="14" height="2" fill="#9C6F47" />
    <rect x="106" y="34" width="10" height="2" fill="#8C623E" />
    <rect x="116" y="36" width="8" height="2" fill="#785233" />

    {/* Upper handrail arch */}
    <rect x="34" y="29" width="10" height="2" fill="#A8794F" />
    <rect x="44" y="27" width="12" height="2" fill="#B8875B" />
    <rect x="56" y="25" width="14" height="2" fill="#C49366" />
    <rect x="70" y="24" width="20" height="2" fill="#D1A173" />
    <rect x="90" y="25" width="14" height="2" fill="#C49366" />
    <rect x="104" y="27" width="12" height="2" fill="#B8875B" />
    <rect x="116" y="29" width="10" height="2" fill="#A8794F" />

    {/* Geometric criss-cross Mathematical Bridge struts */}
    {[40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120].map((x) => (
      <g key={x}>
        <rect x={x} y={x > 55 && x < 105 ? 26 : 29} width="1" height="7" fill="#D1A173" opacity="0.9" />
        <rect x={x + 2} y={x > 55 && x < 105 ? 27 : 30} width="1" height="5" fill="#785233" opacity="0.8" />
        <rect x={x + 4} y={x > 55 && x < 105 ? 28 : 31} width="2" height="1" fill="#C49366" opacity="0.85" />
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
  </svg>
)

/**
 * Break-the-Frame Pixel Avatar (40x44) — Nipun doing keepy-ups with real gravity physics!
 * `ballOffsetY` (px, negative = upward) and `ballRotation` (deg) are driven by a rAF physics loop,
 * while `footLift` (0..1) raises his instep directly underneath the ball on each tap.
 */
export const PixelHeroAvatar: React.FC<{
  className?: string
  ballOffsetY?: number
  ballRotation?: number
  footLift?: number
}> = ({ className = '', ballOffsetY = 0, ballRotation = 0, footLift = 0 }) => {
  const isTapping = footLift > 0.25
  const liftPx = Math.round(footLift * 4)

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
      {/* Eyes focused on the ball */}
      <rect x="13" y="11" width="2" height="2" fill="#09090B" />
      <rect x="18" y="11" width="2" height="2" fill="#09090B" />
      <rect x="14" y="11" width="1" height="1" fill="#FAFAFA" />
      <rect x="19" y="11" width="1" height="1" fill="#FAFAFA" />
      {/* Confident grin */}
      <rect x="14" y="14" width="4" height="1" fill="#7C2D12" />
      <rect x="15" y="14" width="2" height="1" fill="#FAFAFA" />

      {/* Neck */}
      <rect x="13" y="16" width="5" height="2" fill="#09090B" />
      <rect x="14" y="16" width="3" height="2" fill="#D29164" />

      {/* === KIT / JERSEY === */}
      <rect x="8" y="18" width="15" height="11" fill="#09090B" />
      <rect x="9" y="19" width="13" height="9" fill="#27272A" />
      <rect x="13" y="18" width="5" height="2" fill="#FAFAFA" />
      <rect x="9" y="23" width="13" height="2" fill="#10B981" />
      <rect x="9" y="25" width="13" height="1" fill="#FAFAFA" opacity="0.85" />
      <rect x="9" y="19" width="3" height="1" fill="#DA291C" />
      <rect x="19" y="19" width="3" height="1" fill="#DA291C" />

      {/* === ARMS OUT FOR BALANCE (subtle counter-balance on tap) === */}
      <rect x="4" y={isTapping ? 19 : 21} width="5" height="4" fill="#09090B" />
      <rect x="5" y={isTapping ? 20 : 22} width="4" height="2" fill="#27272A" />
      <rect x="4" y={isTapping ? 20 : 22} width="2" height="2" fill="#E5A97C" />

      <rect x="22" y={isTapping ? 18 : 20} width="5" height="4" fill="#09090B" />
      <rect x="22" y={isTapping ? 19 : 21} width="3" height="2" fill="#27272A" />
      <rect x="25" y={isTapping ? 19 : 21} width="2" height="2" fill="#E5A97C" />

      {/* === SHORTS === */}
      <rect x="9" y="28" width="13" height="5" fill="#09090B" />
      <rect x="10" y="29" width="11" height="3" fill="#18181B" />
      <rect x="10" y="31" width="5" height="1" fill="#FAFAFA" opacity="0.7" />
      <rect x="16" y="31" width="5" height="1" fill="#FAFAFA" opacity="0.7" />

      {/* === PLANTED LEFT LEG & BOOT === */}
      <rect x="10" y="32" width="4" height="7" fill="#09090B" />
      <rect x="11" y="33" width="2" height="3" fill="#E5A97C" />
      <rect x="11" y="36" width="2" height="3" fill="#FAFAFA" />
      <rect x="9" y="39" width="6" height="3" fill="#09090B" />
      <rect x="10" y="40" width="4" height="1" fill="#DA291C" />

      {/* === RIGHT LEG & INSTEP DIRECTLY UNDERNEATH THE BALL (x=22..29) === */}
      <g transform={`translate(0, ${-liftPx})`}>
        {/* Bent knee lifting vertically */}
        <rect x="18" y="31" width="5" height="4" fill="#09090B" />
        <rect x="19" y="32" width="3" height="2" fill="#E5A97C" />
        {/* Lower leg + sock */}
        <rect x="20" y="34" width="4" height="4" fill="#09090B" />
        <rect x="21" y="35" width="2" height="2" fill="#FAFAFA" />
        {/* Flat instep boot positioned squarely under the football (x=21..29, y=36..39) */}
        <rect x="21" y="36" width="8" height="3" fill="#09090B" />
        <rect x="22" y="37" width="6" height="1" fill="#DA291C" />
      </g>

      {/* === CLASSIC FOOTBALL (10x10) DIRECTLY OVER THE INSTEP (cx=26, cy=31) === */}
      <g transform={`translate(0, ${ballOffsetY})`}>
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
  }
}

/**
 * The Beatles — Abbey Road Pixel Crosswalk Divider
 */
export const AbbeyRoadDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 28"
    className={`pixel-art w-full max-w-[360px] h-auto ${className}`}
    aria-label="Abbey Road pixel crosswalk Easter egg"
  >
    {/* Zebra Crossing Stripes */}
    <rect x="8" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />
    <rect x="36" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />
    <rect x="64" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />
    <rect x="92" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />
    <rect x="120" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />
    <rect x="148" y="22" width="16" height="3" fill="currentColor" opacity="0.22" />

    {/* 4 Beatles silhouettes striding right (George, Paul barefoot, Ringo, John in white!) */}
    {/* 1. George (Denim) */}
    <g transform="translate(36, 4)">
      <rect x="3" y="0" width="4" height="4" fill="#18181B" />
      <rect x="4" y="1" width="3" height="3" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#3B82F6" />
      <rect x="2" y="11" width="2" height="6" fill="#2563EB" />
      <rect x="6" y="11" width="2" height="5" fill="#2563EB" />
      <rect x="7" y="16" width="2" height="1" fill="#18181B" />
    </g>

    {/* 2. Paul (Suit, out of step, barefoot!) */}
    <g transform="translate(66, 4)">
      <rect x="3" y="0" width="4" height="4" fill="#27272A" />
      <rect x="4" y="1" width="3" height="3" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#3F3F46" />
      <rect x="1" y="11" width="2" height="6" fill="#3F3F46" />
      <rect x="6" y="11" width="2" height="6" fill="#3F3F46" />
      {/* Barefoot pixels */}
      <rect x="1" y="17" width="2" height="1" fill="#E5A97C" />
      <rect x="6" y="17" width="2" height="1" fill="#E5A97C" />
    </g>

    {/* 3. Ringo (Black suit) */}
    <g transform="translate(96, 4)">
      <rect x="3" y="1" width="4" height="3" fill="#18181B" />
      <rect x="4" y="2" width="3" height="2" fill="#E5A97C" />
      <rect x="2" y="5" width="5" height="6" fill="#18181B" />
      <rect x="2" y="11" width="2" height="6" fill="#18181B" />
      <rect x="6" y="11" width="2" height="6" fill="#18181B" />
    </g>

    {/* 4. John (Iconic All-White Suit leading the way) */}
    <g transform="translate(126, 4)">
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
 * Propped against the bookshelf — monochrome at rest, sunburst + maple on hover!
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
  <svg viewBox="0 0 24 10" className={`pixel-art ${className}`} aria-hidden="true">
    <rect x="2" y="6" width="20" height="2" fill="currentColor" />
    <rect x="22" y="7" width="2" height="1" fill="#10B981" />
    <rect x="9" y="3" width="2" height="3" fill="currentColor" />
    <rect x="9" y="1" width="2" height="2" fill="currentColor" />
    <rect x="6" y="5" width="8" height="1" fill="#10B981" />
  </svg>
)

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
 * Pixel-Art Tribute to "The Hunters in the Snow" (1565) — Pieter Bruegel the Elder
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
export const DuolingoStreakDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 28"
    className={`pixel-art w-full max-w-[360px] h-auto ${className}`}
    aria-label="Duolingo Spanish 1,100+ day streak pixel divider"
  >
    {/* Subtle pixel milestone dots leading up to the owl */}
    {[14, 24, 34, 44, 54].map((x) => (
      <rect key={x} x={x} y="16" width="4" height="2" fill="currentColor" opacity="0.25" />
    ))}

    {/* Pixel Owl (monochrome at rest -> Duolingo #58CC02 green on hover) */}
    <g transform="translate(66, 3)">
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

    {/* Pixel Streak Flame next to owl */}
    <g transform="translate(94, 7)">
      <rect x="4" y="1" width="2" height="2" fill="#F97316" />
      <rect x="3" y="3" width="4" height="3" fill="#F97316" />
      <rect x="2" y="6" width="6" height="5" fill="#EA580C" />
      <rect x="3" y="11" width="4" height="2" fill="#EA580C" />
      <rect x="4" y="7" width="2" height="4" fill="#FACC15" />
    </g>

    {/* Tiny Spanish flag bar (Red / Yellow / Red) */}
    <g transform="translate(112, 11)">
      <rect x="0" y="0" width="12" height="2" fill="#EF4444" />
      <rect x="0" y="2" width="12" height="4" fill="#FACC15" />
      <rect x="0" y="6" width="12" height="2" fill="#EF4444" />
    </g>

    {/* Trailing pixel milestone dots */}
    {[134, 144, 154, 164].map((x) => (
      <rect key={x} x={x} y="16" width="4" height="2" fill="currentColor" opacity="0.25" />
    ))}
  </svg>
)

/**
 * Favourite Games Pixel Icons (32x32 — bold, high-contrast, immediately recognizable)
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
 * Architecturally Accurate Pixel-Art Tribute to St. Joseph's College (SEM), Nainital (Est. 1888)
 * Based on the iconic heritage facade:
 * - Grey stone chapel on the left with peaked gable, cross, and entrance porch
 * - Distinctive slate-blue main building with TWIN TALL PYRAMIDAL RED-ROOFED TOWERS,
 *   dark pointed dormers, slender spire finials, triple arched windows,
 *   central cross-topped gable + circular crest, red-railed upper balcony, and arched colonnade
 * - Tall dramatic vantage-point framing for an authentic slow-motion Assassin's Creed Leap of Faith!
 */
export const PixelStJosephsLeap: React.FC<{ leaping: boolean; className?: string }> = ({
  leaping,
  className = '',
}) => (
  <svg
    viewBox="0 0 220 118"
    preserveAspectRatio="xMidYMid slice"
    className={`pixel-art w-full h-full ${className}`}
    aria-label="Pixel art of St. Joseph's College, Nainital with Assassin's Creed Leap of Faith"
  >
    {/* === HIGH HIMALAYAN VANTAGE SKY === */}
    <rect x="0" y="0" width="220" height="104" fill="#0B1324" />
    <rect x="0" y="34" width="220" height="36" fill="#132038" />
    <rect x="0" y="66" width="220" height="38" fill="#1B2B47" />
    {/* Subtle stars & misty mountain air */}
    <rect x="18" y="10" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
    <rect x="52" y="14" width="1" height="1" fill="#FAFAFA" opacity="0.5" />
    <rect x="112" y="8" width="1" height="1" fill="#FAFAFA" opacity="0.7" />
    <rect x="186" y="12" width="1" height="1" fill="#FAFAFA" opacity="0.6" />
    <rect x="204" y="24" width="1" height="1" fill="#FAFAFA" opacity="0.4" />

    {/* Distant Nainital misty hill ridges */}
    <polygon points="0,84 26,56 62,84" fill="#162338" />
    <polygon points="154,88 194,50 220,70 220,88" fill="#162338" />

    {/* === 1. LEFT GREY STONE CHAPEL (matches photo left wing) === */}
    {/* Red side roof behind chapel */}
    <polygon points="0,68 18,62 18,74 0,74" fill="#8C3737" />
    {/* Stone chapel gable & body */}
    <polygon points="14,68 35,51 56,68" fill="#6E6A63" />
    <rect x="14" y="68" width="42" height="38" fill="#66625B" />
    <rect x="16" y="68" width="38" height="38" fill="#757068" />
    {/* Chapel gable cross & side finials */}
    <rect x="34" y="45" width="2" height="6" fill="#D6D3D1" />
    <rect x="33" y="47" width="4" height="1" fill="#D6D3D1" />
    <rect x="15" y="63" width="2" height="5" fill="#57534E" />
    <rect x="53" y="63" width="2" height="5" fill="#57534E" />
    {/* Chapel circular medallion & arched windows */}
    <rect x="33" y="59" width="4" height="4" fill="#57534E" />
    <rect x="21" y="75" width="5" height="9" fill="#3B2E26" />
    <rect x="32" y="72" width="6" height="10" fill="#3B2E26" />
    <rect x="44" y="75" width="5" height="9" fill="#3B2E26" />
    {/* Warm candle glow in chapel windows */}
    <rect x="22" y="77" width="3" height="5" fill="#D97706" opacity="0.55" />
    <rect x="33" y="74" width="4" height="6" fill="#F59E0B" opacity="0.6" />
    <rect x="45" y="77" width="3" height="5" fill="#D97706" opacity="0.55" />
    {/* Tiny pitched red-roofed chapel entrance porch */}
    <polygon points="28,94 35,88 42,94" fill="#9B3A3A" />
    <rect x="29" y="94" width="12" height="12" fill="#44403C" />
    <rect x="32" y="96" width="6" height="10" fill="#1C1917" />

    {/* === 2. MAIN SLATE-BLUE BUILDING + CENTRAL CROSS GABLE & COLONNADE === */}
    {/* Red sloped roof behind central block */}
    <rect x="92" y="62" width="50" height="8" fill="#9B3A3A" />
    {/* Central slate-blue facade */}
    <rect x="92" y="68" width="50" height="38" fill="#476F8E" />
    <rect x="94" y="68" width="46" height="38" fill="#527E9F" />
    {/* Central peaked gable with circular school crest & cross */}
    <polygon points="107,68 117,57 127,68" fill="#527E9F" />
    <rect x="116" y="51" width="2" height="6" fill="#E4E4E7" />
    <rect x="115" y="53" width="4" height="1" fill="#E4E4E7" />
    {/* Circular SEM crest */}
    <rect x="115" y="62" width="4" height="4" fill="#E4E4E7" />
    <rect x="116" y="63" width="2" height="2" fill="#1E3A5F" />
    {/* Upper floor arched windows */}
    {[98, 105, 113, 121, 129, 136].map((x) => (
      <g key={x}>
        <rect x={x} y="74" width="3" height="7" fill="#293C4D" />
        <rect x={x + 1} y="75" width="1" height="5" fill="#F59E0B" opacity="0.55" />
      </g>
    ))}
    {/* Iconic Red-Railed Upper Balcony */}
    <rect x="92" y="83" width="50" height="3" fill="#8C3737" />
    <rect x="92" y="86" width="50" height="2" fill="#3B5E7A" />
    {/* Grand Ground-Floor Arched Colonnade (4 dark arches) */}
    {[96, 107, 118, 129].map((x) => (
      <g key={x}>
        <rect x={x} y="91" width="7" height="15" fill="#16222E" />
        <rect x={x + 1} y="89" width="5" height="2" fill="#16222E" />
      </g>
    ))}

    {/* === 3. LEFT TALL PYRAMIDAL TOWER (Slate-Blue + Steep Red Roof + Dormer) === */}
    {/* Tall tower shaft */}
    <rect x="62" y="52" width="32" height="54" fill="#476F8E" />
    <rect x="64" y="52" width="28" height="54" fill="#5582A3" />
    {/* Dark stone eaves under the roof */}
    <rect x="60" y="50" width="36" height="3" fill="#3B2B2B" />
    {/* Steep Red Pyramidal Roof */}
    <polygon points="58,50 78,19 98,50" fill="#9B3A3A" />
    <polygon points="78,19 86,50 98,50" fill="#7D2D2D" />
    {/* Slender spire rod */}
    <rect x="77" y="13" width="2" height="6" fill="#D4D4D8" />
    {/* Dark pointed dormer window on roof */}
    <polygon points="74,40 78,31 82,40" fill="#291D1D" />
    {/* Triple Arched Windows (Upper & Middle Floors) */}
    {[67, 75, 83].map((x) => (
      <g key={x}>
        <rect x={x} y="57" width="4" height="7" fill="#233747" />
        <rect x={x + 1} y="58" width="2" height="5" fill="#F59E0B" opacity="0.45" />
        <rect x={x} y="71" width="4" height="9" fill="#233747" />
        <rect x={x + 1} y="72" width="2" height="6" fill="#F59E0B" opacity="0.65" />
        <rect x={x} y="89" width="4" height="11" fill="#16222E" />
      </g>
    ))}

    {/* === 4. RIGHT TALL PYRAMIDAL VANTAGE TOWER (Tallest Point for Leap of Faith!) === */}
    {/* Tall tower shaft */}
    <rect x="140" y="48" width="32" height="58" fill="#476F8E" />
    <rect x="142" y="48" width="28" height="58" fill="#5582A3" />
    {/* Dark eaves */}
    <rect x="138" y="46" width="36" height="3" fill="#3B2B2B" />
    {/* Soaring Steep Red Pyramidal Roof */}
    <polygon points="136,46 156,12 176,46" fill="#9B3A3A" />
    <polygon points="156,12 164,46 176,46" fill="#7D2D2D" />
    {/* Tall Vantage-Point Spire Finial */}
    <rect x="155" y="6" width="2" height="7" fill="#FAFAFA" />
    {/* Dark pointed dormer window on roof */}
    <polygon points="152,36 156,27 160,36" fill="#291D1D" />
    {/* Triple Arched Windows */}
    {[145, 153, 161].map((x) => (
      <g key={x}>
        <rect x={x} y="54" width="4" height="7" fill="#233747" />
        <rect x={x + 1} y="55" width="2" height="5" fill="#F59E0B" opacity="0.5" />
        <rect x={x} y="69" width="4" height="9" fill="#233747" />
        <rect x={x + 1} y="70" width="2" height="6" fill="#F59E0B" opacity="0.7" />
        <rect x={x} y="88" width="4" height="12" fill="#16222E" />
      </g>
    ))}

    {/* Far-right wing hint */}
    <rect x="172" y="66" width="20" height="40" fill="#3F6582" />
    <polygon points="172,66 196,60 196,66" fill="#8C3737" />

    {/* === 5. TERRACE HEDGES, TREES & COURTYARD === */}
    <rect x="0" y="106" width="220" height="12" fill="#18181B" />
    <rect x="0" y="105" width="220" height="2" fill="#27272A" />
    {/* Lush green terrace foliage (just like the real photo) */}
    <rect x="6" y="100" width="22" height="6" fill="#166534" />
    <rect x="34" y="99" width="18" height="7" fill="#15803D" />
    <rect x="86" y="97" width="16" height="9" fill="#14532D" />
    <rect x="110" y="96" width="24" height="10" fill="#166534" />
    <rect x="114" y="92" width="14" height="5" fill="#15803D" />

    {/* === 6. GOLDEN HAY CART AT THE BASE OF THE VANTAGE TOWER (x=180..202, y=97..106) === */}
    <rect x="180" y="100" width="22" height="6" fill="#78350F" />
    <rect x="181" y="96" width="20" height="5" fill="#EAB308" />
    <rect x="183" y="94" width="16" height="3" fill="#FACC15" />
    <rect x="186" y="93" width="10" height="2" fill="#FEF08A" />
    {/* Cart wheels */}
    <rect x="182" y="105" width="4" height="4" fill="#09090B" />
    <rect x="196" y="105" width="4" height="4" fill="#09090B" />

    {/* Dramatic Straw Explosion on Landing */}
    {leaping && (
      <g className="animate-hay-burst" style={{ opacity: 0 }}>
        <rect x="181" y="90" width="2" height="2" fill="#FEF08A" />
        <rect x="186" y="86" width="2" height="3" fill="#FACC15" />
        <rect x="191" y="88" width="2" height="2" fill="#FDE047" />
        <rect x="196" y="85" width="2" height="3" fill="#FACC15" />
        <rect x="200" y="90" width="2" height="2" fill="#EAB308" />
      </g>
    )}

    {/* Subtle Animus Synchronization Ring at the Spire */}
    {leaping && (
      <circle
        cx="156"
        cy="12"
        r="5"
        fill="none"
        stroke="#FAFAFA"
        strokeWidth="0.8"
        className="animate-sync-pulse"
        style={{ opacity: 0 }}
      />
    )}

    {/* Soaring Pixel Eagle Sweeping Across the High Sky */}
    {leaping && (
      <g className="animate-eagle-soar">
        <rect x="20" y="18" width="6" height="1" fill="#FAFAFA" />
        <rect x="17" y="17" width="3" height="1" fill="#E4E4E7" />
        <rect x="26" y="17" width="3" height="1" fill="#E4E4E7" />
        <rect x="22" y="19" width="2" height="1" fill="#D4D4D8" />
      </g>
    )}

    {/* === 7. HOODED PIXEL ASSASSIN PERCHED ON THE HIGHEST SPIRE (x=156, y=10) === */}
    <g className={leaping ? 'animate-leap-dive' : ''}>
      {/* Pointed white Assassin's hood */}
      <rect x="157" y="7" width="3" height="3" fill="#FAFAFA" />
      {/* Outstretched arms / dramatic cape silhouette */}
      <rect x="154" y="10" width="9" height="2" fill="#E4E4E7" />
      {/* Torso + crimson sash */}
      <rect x="157" y="10" width="3" height="4" fill="#FAFAFA" />
      <rect x="157" y="12" width="3" height="1" fill="#DC2626" />
      {/* Dark boots */}
      <rect x="157" y="14" width="3" height="2" fill="#09090B" />
    </g>
  </svg>
)
