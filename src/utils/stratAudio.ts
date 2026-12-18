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
