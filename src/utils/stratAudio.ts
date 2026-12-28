/**
 * Synthesizes a clean Fender Stratocaster neck-pickup arpeggio inspired by
 * Red Hot Chili Peppers' "Snow (Hey Oh)" (G#m -> E -> B -> F# picking pattern)
 * using the Web Audio API.
 */
let audioCtx: AudioContext | null = null
let barIndex = 0
let soundMuted = false

export function isSoundMuted(): boolean {
  return soundMuted
}

export function setSoundMuted(muted: boolean) {
  soundMuted = muted
  if (muted && audioCtx && audioCtx.state === 'running') {
    audioCtx.suspend().catch(() => {})
  } else if (!muted && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
}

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

/**
 * Helper: plays a booming Old Trafford stadium crowd roar + rhythmic Stretford End chant!
 * Uses layered bandpass crowd noise + multi-voice detuned formant choir + stadium claps.
 */
function playStadiumChant(
  syllables: Array<{ start: number; dur: number; freq: number; f1: number; f2: number }>,
  totalDuration: number,
  clapTimes: number[],
) {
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

    // 1. Booming Old Trafford Stadium Crowd Roar Bed
    const crowdBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * totalDuration), ctx.sampleRate)
    const crowdData = crowdBuf.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < crowdData.length; i++) {
      const white = Math.random() * 2 - 1
      // Warm pink-ish rumble for authentic stadium atmosphere
      crowdData[i] = (lastOut + 0.08 * white) / 1.08
      lastOut = crowdData[i]
      crowdData[i] *= 2.8
    }

    const crowdSrc = ctx.createBufferSource()
    crowdSrc.buffer = crowdBuf
    const crowdFilter = ctx.createBiquadFilter()
    crowdFilter.type = 'bandpass'
    crowdFilter.frequency.setValueAtTime(620, now)
    crowdFilter.Q.setValueAtTime(0.7, now)

    const crowdGain = ctx.createGain()
    crowdGain.gain.setValueAtTime(0.001, now)
    crowdGain.gain.linearRampToValueAtTime(0.085, now + 0.12)
    crowdGain.gain.setValueAtTime(0.08, now + totalDuration - 0.35)
    crowdGain.gain.exponentialRampToValueAtTime(0.0005, now + totalDuration)

    crowdSrc.connect(crowdFilter)
    crowdFilter.connect(crowdGain)
    crowdGain.connect(ctx.destination)
    crowdSrc.start(now)
    crowdSrc.stop(now + totalDuration)

    // 2. Rhythmic Stretford End Crowd Claps
    clapTimes.forEach((offset) => {
      const t = now + offset
      const clapDur = 0.09
      const clapBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * clapDur), ctx.sampleRate)
      const data = clapBuf.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.02))
      }
      const src = ctx.createBufferSource()
      src.buffer = clapBuf
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(1450, t)
      filter.Q.setValueAtTime(1.2, t)
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.09, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + clapDur)
      src.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      src.start(t)
      src.stop(t + clapDur)
    })

    // 3. Multi-Voice Detuned Stadium Crowd Choir (Formant-Filtered)
    const detunes = [-14, -5, 0, 6, 15] // 5 slightly detuned voices = crowd unison!
    syllables.forEach(({ start, dur, freq, f1, f2 }) => {
      const t = now + start
      const sylGain = ctx.createGain()
      sylGain.gain.setValueAtTime(0.0005, t)
      sylGain.gain.linearRampToValueAtTime(0.052, t + 0.04)
      sylGain.gain.setValueAtTime(0.046, t + dur - 0.06)
      sylGain.gain.exponentialRampToValueAtTime(0.0005, t + dur)

      const formant1 = ctx.createBiquadFilter()
      formant1.type = 'bandpass'
      formant1.frequency.setValueAtTime(f1, t)
      formant1.Q.setValueAtTime(4.5, t)

      const formant2 = ctx.createBiquadFilter()
      formant2.type = 'bandpass'
      formant2.frequency.setValueAtTime(f2, t)
      formant2.Q.setValueAtTime(5.0, t)

      formant1.connect(sylGain)
      formant2.connect(sylGain)
      sylGain.connect(ctx.destination)

      detunes.forEach((cents) => {
        const osc = ctx.createOscillator()
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(freq, t)
        osc.detune.setValueAtTime(cents, t)
        osc.connect(formant1)
        osc.connect(formant2)
        osc.start(t)
        osc.stop(t + dur + 0.02)
      })
    })
  } catch {
    // Silently ignore if browser blocks audio
  }
}

/**
 * 10 Keepy-Uppies Easter Egg: Old Trafford "ROO-NEY! ROO-NEY!" Crowd Chant (~1.8s)
 */
export function playRooneyChant() {
  // Two booming calls of "ROO-NEY! ROO-NEY!" (vowel formants: /u:/ -> /i:/)
  playStadiumChant(
    [
      // "ROO-" (D3)
      { start: 0.08, dur: 0.36, freq: 146.83, f1: 320, f2: 880 },
      // "-NEY!" (C3)
      { start: 0.46, dur: 0.34, freq: 130.81, f1: 300, f2: 2200 },
      // "ROO-" (D3)
      { start: 0.94, dur: 0.36, freq: 146.83, f1: 320, f2: 880 },
      // "-NEY!" (C3)
      { start: 1.32, dur: 0.42, freq: 130.81, f1: 300, f2: 2200 },
    ],
    1.85,
    [0.08, 0.46, 0.94, 1.32],
  )
}

/**
 * 20 Keepy-Uppies Easter Egg: Stretford End "U-NI-TED! U-NI-TED!" Crowd Chant (~2.0s)
 */
export function playUnitedChant() {
  // Classic 3-beat Old Trafford "U-NI-TED! U-NI-TED!" rising chant
  playStadiumChant(
    [
      // "U-" (C3)
      { start: 0.08, dur: 0.22, freq: 130.81, f1: 320, f2: 920 },
      // "-NI-" (D3)
      { start: 0.32, dur: 0.24, freq: 146.83, f1: 660, f2: 1700 },
      // "-TED!" (E3)
      { start: 0.58, dur: 0.34, freq: 164.81, f1: 530, f2: 1840 },
      // "U-" (C3)
      { start: 1.04, dur: 0.22, freq: 130.81, f1: 320, f2: 920 },
      // "-NI-" (D3)
      { start: 1.28, dur: 0.24, freq: 146.83, f1: 660, f2: 1700 },
      // "-TED!" (E3)
      { start: 1.54, dur: 0.4, freq: 164.81, f1: 530, f2: 1840 },
    ],
    2.05,
    [0.08, 0.32, 0.58, 1.04, 1.28, 1.54],
  )
}

/**
 * Crisp tennis racquet string "POP!" for Rafa Nadal's left-handed topspin forehand winner.
 */
export function playTennisPop() {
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

    // Tight string-bed thwack
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(340, now)
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.085)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.11, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.11)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.12)
  } catch {
    // Ignore audio errors
  }
}

let missionAudio: HTMLAudioElement | null = null

/**
 * Plays the real GTA: San Andreas "MISSION PASSED! RESPECT +" audio clip (/mission-passed.mp3)
 * when a visitor unlocks all 10/10 Easter eggs!
 */
export function playMissionPassed() {
  if (soundMuted) return
  try {
    if (missionAudio) {
      missionAudio.pause()
      missionAudio.currentTime = 0
    } else {
      missionAudio = new Audio('/mission-passed.mp3?v=retro')
    }
    missionAudio.volume = 0.75
    missionAudio.play().catch(() => {
      // Ignore autoplay errors if browser blocks audio
    })
  } catch {
    // Ignore audio errors
  }
}

/**
 * Plays a crisp metallic ratchet spin + arena bell ding for John Cena's WWE Spinner Belt!
 */
export function playSpinnerBelt() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    // Rapid metallic ratchet clicks slowing down as the center plate spins
    const clickOffsets = [0, 0.05, 0.1, 0.16, 0.23, 0.31, 0.41, 0.53, 0.68]
    clickOffsets.forEach((off, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(1200 + (idx % 2) * 320, now + off)
      osc.frequency.exponentialRampToValueAtTime(420, now + off + 0.03)
      gain.gain.setValueAtTime(0.08, now + off)
      gain.gain.exponentialRampToValueAtTime(0.001, now + off + 0.035)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + off)
      osc.stop(now + off + 0.04)
    })

    // Crisp ringside bell ding at the lock-in
    const bell = ctx.createOscillator()
    const bellGain = ctx.createGain()
    bell.type = 'sine'
    bell.frequency.setValueAtTime(1046.5, now + 0.72)
    bellGain.gain.setValueAtTime(0.1, now + 0.72)
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + 1.25)
    bell.connect(bellGain)
    bellGain.connect(ctx.destination)
    bell.start(now + 0.72)
    bell.stop(now + 1.28)
  } catch {
    // Ignore audio errors
  }
}

/**
 * Plays a playful retro cartoon "Ooga Booga!" scare brass sting for Eustace's Mask!
 */
export function playEustaceMask() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    // Spooky retro cartoon "OOGA BOOGA!" 3-beat staccato sawtooth horn
    const notes = [
      { t: 0.0, f1: 155, f2: 110, d: 0.14 },
      { t: 0.16, f1: 196, f2: 130, d: 0.14 },
      { t: 0.34, f1: 233, f2: 82, d: 0.34 },
    ]
    notes.forEach(({ t, f1, f2, d }) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(f1, now + t)
      osc.frequency.exponentialRampToValueAtTime(f2, now + t + d)
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1100, now + t)
      gain.gain.setValueAtTime(0.11, now + t)
      gain.gain.exponentialRampToValueAtTime(0.001, now + t + d)
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + t)
      osc.stop(now + t + d + 0.02)
    })
  } catch {
    // Ignore audio errors
  }
}

/**
 * Plays a crisp, soothing River Cam rowing stroke: subtle oarlock "catch" click
 * followed by a gentle water blade pull splash!
 */
export function playOarStroke() {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    // 1. Subtle wooden oarlock "catch" clunk
    const clunk = ctx.createOscillator()
    const clunkGain = ctx.createGain()
    clunk.type = 'triangle'
    clunk.frequency.setValueAtTime(320, now)
    clunk.frequency.exponentialRampToValueAtTime(140, now + 0.045)
    clunkGain.gain.setValueAtTime(0.055, now)
    clunkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
    clunk.connect(clunkGain)
    clunkGain.connect(ctx.destination)
    clunk.start(now)
    clunk.stop(now + 0.06)

    // 2. Soft water blade pull splash (bandpass-filtered noise sweep)
    const dur = 0.42
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1
    }
    const src = ctx.createBufferSource()
    src.buffer = buf

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(950, now + 0.02)
    filter.frequency.exponentialRampToValueAtTime(380, now + dur)
    filter.Q.setValueAtTime(1.4, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.07, now + 0.08)
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(now + 0.01)
    src.stop(now + dur + 0.02)
  } catch {
    // Ignore audio errors
  }
}

/**
 * Tactile Micro-Sound: soft CD/DVD deck button click + subtle optical spin-up hum
 */
export function playCdClick() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    // Crisp mechanical button click
    const click = ctx.createOscillator()
    const clickGain = ctx.createGain()
    click.type = 'square'
    click.frequency.setValueAtTime(1400, now)
    click.frequency.exponentialRampToValueAtTime(340, now + 0.025)
    clickGain.gain.setValueAtTime(0.035, now)
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03)
    click.connect(clickGain)
    clickGain.connect(ctx.destination)
    click.start(now)
    click.stop(now + 0.035)

    // Subtle rising optical spin hum
    const whirr = ctx.createOscillator()
    const whirrGain = ctx.createGain()
    whirr.type = 'sine'
    whirr.frequency.setValueAtTime(220, now + 0.03)
    whirr.frequency.exponentialRampToValueAtTime(520, now + 0.22)
    whirrGain.gain.setValueAtTime(0.001, now + 0.03)
    whirrGain.gain.linearRampToValueAtTime(0.018, now + 0.1)
    whirrGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
    whirr.connect(whirrGain)
    whirrGain.connect(ctx.destination)
    whirr.start(now + 0.03)
    whirr.stop(now + 0.26)
  } catch {
    // Ignore audio errors
  }
}

/**
 * Tactile Micro-Sound: gentle paper page-turn rustle when picking a book on the shelf
 */
export function playPageTurn() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    const dur = 0.14
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1
    }
    const src = ctx.createBufferSource()
    src.buffer = buf

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(2400, now)
    filter.frequency.exponentialRampToValueAtTime(1100, now + dur)
    filter.Q.setValueAtTime(1.2, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.035, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(now)
    src.stop(now + dur + 0.01)
  } catch {
    // Ignore audio errors
  }
}

/**
 * Tactile Micro-Sound: crisp masking-tape press when fixing the torn BELIEVE poster
 */
export function playTapePress() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    const dur = 0.18
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1
    }
    const src = ctx.createBufferSource()
    src.buffer = buf

    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.setValueAtTime(1800, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.04, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(now)
    src.stop(now + dur + 0.01)
  } catch {
    // Ignore audio errors
  }
}

/**
 * Abbey Road Easter Egg: warm bright acoustic arpeggio ("Here Comes the Sun" vibe)
 */
export function playHereComesTheSun() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    // Bright A-major sunlit arpeggio: C#5 -> A4 -> B4 -> C#5 -> A4 -> E5
    const notes = [554.37, 440.0, 493.88, 554.37, 440.0, 659.25]
    notes.forEach((freq, i) => {
      const t = now + i * 0.11
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, t)

      gain.gain.setValueAtTime(0.0008, t)
      gain.gain.linearRampToValueAtTime(0.045, t + 0.018)
      gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.36)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.38)
    })
  } catch {
    // Ignore audio errors
  }
}

/**
 * Duolingo Divider Easter Egg: cheerful ascending XP chime
 */
export function playDuoChime() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const t = now + i * 0.065
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.045, t + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.24)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.26)
    })
  } catch {
    // Ignore audio errors
  }
}

/**
 * Alpine Hike: realistic rhythmic boot-on-packed-snow footsteps (crunch... crunch...)
 */
export function playSnowCrunch(steps = 2) {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    for (let s = 0; s < steps; s++) {
      const t = now + s * 0.28

      // 1. Soft packed-snow boot weight thump
      const thud = ctx.createOscillator()
      const thudGain = ctx.createGain()
      thud.type = 'sine'
      thud.frequency.setValueAtTime(92, t)
      thud.frequency.exponentialRampToValueAtTime(44, t + 0.08)
      thudGain.gain.setValueAtTime(0.001, t)
      thudGain.gain.linearRampToValueAtTime(0.032, t + 0.012)
      thudGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.09)
      thud.connect(thudGain)
      thudGain.connect(ctx.destination)
      thud.start(t)
      thud.stop(t + 0.1)

      // 2. Granular snow-crystal crunch (modulated bandpass noise)
      const dur = 0.15
      const len = Math.floor(ctx.sampleRate * dur)
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) {
        // Subtle crystalline grain envelope
        const env = Math.sin((i / len) * Math.PI)
        const grain = 0.55 + 0.45 * Math.sin(i * 0.045 + s * 2.1)
        data[i] = (Math.random() * 2 - 1) * env * grain
      }

      const src = ctx.createBufferSource()
      src.buffer = buf

      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.setValueAtTime(1900 + s * 160, t)
      bp.frequency.exponentialRampToValueAtTime(3200, t + dur)
      bp.Q.setValueAtTime(0.85, t)

      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.065, t + 0.035)
      gain.gain.exponentialRampToValueAtTime(0.0008, t + dur)

      src.connect(bp)
      bp.connect(gain)
      gain.connect(ctx.destination)
      src.start(t)
      src.stop(t + dur + 0.01)
    }
  } catch {
    // Ignore audio errors
  }
}

/**
 * Mathematical Bridge / Newton Myth: crisp juicy apple bite crunch
 */
export function playAppleDrop() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime

    // Crisp apple-skin snap + juicy flesh crunch (short high-mid bandpass noise burst)
    const dur = 0.13
    const len = Math.floor(ctx.sampleRate * dur)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) {
      const p = i / len
      // Sharp initial skin snap followed by crisp cellular crunch
      const env = p < 0.18 ? p / 0.18 : Math.pow(1 - (p - 0.18) / 0.82, 1.5)
      const snap = p < 0.25 ? 1.3 : 0.75 + 0.25 * Math.sin(i * 0.08)
      data[i] = (Math.random() * 2 - 1) * env * snap
    }

    const src = ctx.createBufferSource()
    src.buffer = buf

    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.setValueAtTime(2400, now)
    bp.frequency.exponentialRampToValueAtTime(1400, now + dur)
    bp.Q.setValueAtTime(1.1, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.095, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur)

    src.connect(bp)
    bp.connect(gain)
    gain.connect(ctx.destination)
    src.start(now)
    src.stop(now + dur + 0.01)
  } catch {
    // Ignore audio errors
  }
}

/**
 * 4-City Pixel Runner: crisp retro hop sound
 */
export function playRunnerJump() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(260, now)
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.085)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.025, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.11)
  } catch {
    // Ignore audio errors
  }
}

/**
 * 4-City Pixel Runner: soft 2-note chime when crossing into a new city
 */
export function playRunnerCityChime() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    ;[587.33, 880.0].forEach((freq, i) => {
      const t = now + i * 0.08
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.035, t + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0006, t + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.24)
    })
  } catch {
    // Ignore audio errors
  }
}

/**
 * 4-City Pixel Runner: gentle low stumble thud
 */
export function playRunnerStumble() {
  if (soundMuted) return
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!audioCtx) audioCtx = new AudioContextClass()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const ctx = audioCtx
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(170, now)
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.12)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.045, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.14)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.15)
  } catch {
    // Ignore audio errors
  }
}
