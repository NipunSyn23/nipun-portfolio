/**
 * Synthesizes a clean Fender Stratocaster neck-pickup arpeggio inspired by
 * Red Hot Chili Peppers' "Snow (Hey Oh)" (G#m -> E -> B -> F# picking pattern)
 * using the Web Audio API.
 */
let audioCtx: AudioContext | null = null
let barIndex = 0

// 4-bar arpeggio phrases inspired by Snow (Hey Oh) in G# minor (Hz)
const SNOW_BARS: number[][] = [
  // Bar 1: G#m (G#3, B3, D#4, F#4, D#4, B3)
  [207.65, 246.94, 311.13, 369.99, 311.13, 246.94],
  // Bar 2: E (E3, B3, E4, F#4, E4, B3)
  [164.81, 246.94, 329.63, 369.99, 329.63, 246.94],
  // Bar 3: B (B2, F#3, B3, D#4, B3, F#3)
  [123.47, 185.0, 246.94, 311.13, 246.94, 185.0],
  // Bar 4: F# (F#3, A#3, C#4, D#4, C#4, A#3)
  [185.0, 233.08, 277.18, 311.13, 277.18, 233.08],
]

export function playStratChord() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return

    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }

    const notes = SNOW_BARS[barIndex % SNOW_BARS.length]
    barIndex += 1
    const now = audioCtx.currentTime

    notes.forEach((freq, i) => {
      if (!audioCtx) return
      const startTime = now + i * 0.095

      const osc = audioCtx.createOscillator()
      const harmonic = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      const filter = audioCtx.createBiquadFilter()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, startTime)

      harmonic.type = 'sine'
      harmonic.frequency.setValueAtTime(freq * 2, startTime)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(2600, startTime)
      filter.frequency.exponentialRampToValueAtTime(750, startTime + 0.55)

      gain.gain.setValueAtTime(0.0001, startTime)
      gain.gain.linearRampToValueAtTime(0.06, startTime + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.65)

      osc.connect(filter)
      harmonic.connect(filter)
      filter.connect(gain)
      gain.connect(audioCtx.destination)

      osc.start(startTime)
      harmonic.start(startTime)
      osc.stop(startTime + 0.7)
      harmonic.stop(startTime + 0.7)
    })
  } catch {
    // Silently ignore if browser blocks audio
  }
}

/**
 * Synthesizes a short, realistic aerosol spray-paint hiss for the GTA Grove Street tag!
 */
export function playSprayHiss() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return

    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }

    const duration = 1.05
    const bufferSize = Math.floor(audioCtx.sampleRate * duration)
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const noise = audioCtx.createBufferSource()
    noise.buffer = buffer

    const bandpass = audioCtx.createBiquadFilter()
    bandpass.type = 'bandpass'
    bandpass.frequency.setValueAtTime(3400, audioCtx.currentTime)
    bandpass.Q.setValueAtTime(1.1, audioCtx.currentTime)

    const gain = audioCtx.createGain()
    const now = audioCtx.currentTime
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.045, now + 0.08)
    gain.gain.setValueAtTime(0.04, now + 0.85)
    gain.gain.exponentialRampToValueAtTime(0.0005, now + duration)

    noise.connect(bandpass)
    bandpass.connect(gain)
    gain.connect(audioCtx.destination)

    noise.start(now)
    noise.stop(now + duration)
  } catch {
    // Silently ignore if browser blocks audio
  }
}

/**
 * Synthesizes the iconic 3-part Assassin's Creed Leap of Faith audio sequence:
 * 1. Piercing eagle/hawk screech (0.0s - 0.85s)
 * 2. Dramatic plummeting wind rush (0.55s - 2.15s)
 * 3. Cushioned hay-cart landing thud + straw rustle + Animus sync chime (2.15s - 2.85s)
 */
export function playLeapOfFaith() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return

    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }

    const ctx = audioCtx
    const now = ctx.currentTime

    // --- 1. EAGLE / RED-TAILED HAWK CRY (0.0s - 0.88s) ---
    const screechOsc = ctx.createOscillator()
    const screechHarm = ctx.createOscillator()
    const vibrato = ctx.createOscillator()
    const vibratoGain = ctx.createGain()
    const screechFilter = ctx.createBiquadFilter()
    const screechGain = ctx.createGain()

    screechOsc.type = 'sawtooth'
    screechHarm.type = 'triangle'
    // Iconic descending hawk screech contour
    screechOsc.frequency.setValueAtTime(2950, now)
    screechOsc.frequency.linearRampToValueAtTime(3280, now + 0.08)
    screechOsc.frequency.exponentialRampToValueAtTime(1650, now + 0.85)

    screechHarm.frequency.setValueAtTime(1475, now)
    screechHarm.frequency.linearRampToValueAtTime(1640, now + 0.08)
    screechHarm.frequency.exponentialRampToValueAtTime(825, now + 0.85)

    // Subtle raspy vibrato on the eagle cry
    vibrato.type = 'sine'
    vibrato.frequency.setValueAtTime(36, now)
    vibratoGain.gain.setValueAtTime(65, now)
    vibrato.connect(vibratoGain)
    vibratoGain.connect(screechOsc.frequency)

    screechFilter.type = 'bandpass'
    screechFilter.frequency.setValueAtTime(2600, now)
    screechFilter.frequency.exponentialRampToValueAtTime(1500, now + 0.85)
    screechFilter.Q.setValueAtTime(3.2, now)

    screechGain.gain.setValueAtTime(0.0005, now)
    screechGain.gain.linearRampToValueAtTime(0.055, now + 0.06)
    screechGain.gain.setValueAtTime(0.048, now + 0.42)
    screechGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.88)

    screechOsc.connect(screechFilter)
    screechHarm.connect(screechFilter)
    screechFilter.connect(screechGain)
    screechGain.connect(ctx.destination)

    screechOsc.start(now)
    screechHarm.start(now)
    vibrato.start(now)
    screechOsc.stop(now + 0.9)
    screechHarm.stop(now + 0.9)
    vibrato.stop(now + 0.9)

    // --- 2. FALLING WIND RUSH (0.45s - 2.2s) ---
    const windDur = 1.8
    const windBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * windDur), ctx.sampleRate)
    const windData = windBuf.getChannelData(0)
    for (let i = 0; i < windData.length; i++) {
      windData[i] = Math.random() * 2 - 1
    }
    const windSrc = ctx.createBufferSource()
    windSrc.buffer = windBuf

    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'bandpass'
    windFilter.frequency.setValueAtTime(320, now + 0.45)
    windFilter.frequency.exponentialRampToValueAtTime(1450, now + 1.95)
    windFilter.frequency.exponentialRampToValueAtTime(480, now + 2.2)
    windFilter.Q.setValueAtTime(1.4, now + 0.45)

    const windGain = ctx.createGain()
    windGain.gain.setValueAtTime(0.0005, now + 0.45)
    windGain.gain.linearRampToValueAtTime(0.045, now + 1.55)
    windGain.gain.linearRampToValueAtTime(0.06, now + 2.05)
    windGain.gain.exponentialRampToValueAtTime(0.0005, now + 2.22)

    windSrc.connect(windFilter)
    windFilter.connect(windGain)
    windGain.connect(ctx.destination)
    windSrc.start(now + 0.45)
    windSrc.stop(now + 2.25)

    // --- 3. HAY CART LANDING THUD + STRAW RUSTLE (2.16s) ---
    const landTime = now + 2.16

    // Soft cushioned low thud
    const thudOsc = ctx.createOscillator()
    const thudGain = ctx.createGain()
    thudOsc.type = 'sine'
    thudOsc.frequency.setValueAtTime(118, landTime)
    thudOsc.frequency.exponentialRampToValueAtTime(42, landTime + 0.18)
    thudGain.gain.setValueAtTime(0.001, landTime)
    thudGain.gain.linearRampToValueAtTime(0.11, landTime + 0.015)
    thudGain.gain.exponentialRampToValueAtTime(0.0008, landTime + 0.24)
    thudOsc.connect(thudGain)
    thudGain.connect(ctx.destination)
    thudOsc.start(landTime)
    thudOsc.stop(landTime + 0.26)

    // Crisp straw rustle burst
    const rustleDur = 0.32
    const rustleBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * rustleDur), ctx.sampleRate)
    const rustleData = rustleBuf.getChannelData(0)
    for (let i = 0; i < rustleData.length; i++) {
      rustleData[i] = Math.random() * 2 - 1
    }
    const rustleSrc = ctx.createBufferSource()
    rustleSrc.buffer = rustleBuf
    const rustleFilter = ctx.createBiquadFilter()
    rustleFilter.type = 'highpass'
    rustleFilter.frequency.setValueAtTime(2200, landTime)
    const rustleGain = ctx.createGain()
    rustleGain.gain.setValueAtTime(0.001, landTime)
    rustleGain.gain.linearRampToValueAtTime(0.055, landTime + 0.03)
    rustleGain.gain.exponentialRampToValueAtTime(0.0005, landTime + rustleDur)
    rustleSrc.connect(rustleFilter)
    rustleFilter.connect(rustleGain)
    rustleGain.connect(ctx.destination)
    rustleSrc.start(landTime)
    rustleSrc.stop(landTime + rustleDur)

    // Subtle Animus Synchronization crystalline chime (D5 + A5 + F#6)
    const chimeTime = now + 2.26
    ;[587.33, 880.0, 1479.98].forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, chimeTime + idx * 0.05)
      gain.gain.setValueAtTime(0.0005, chimeTime + idx * 0.05)
      gain.gain.linearRampToValueAtTime(0.025, chimeTime + idx * 0.05 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0005, chimeTime + idx * 0.05 + 0.65)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(chimeTime + idx * 0.05)
      osc.stop(chimeTime + idx * 0.05 + 0.7)
    })
  } catch {
    // Silently ignore if browser blocks audio
  }
}
