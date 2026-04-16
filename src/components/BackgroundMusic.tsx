import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3, Music, Pause, Play, Volume2 } from "lucide-react";

/**
 * Background music widget.
 *
 * 1. If you drop a `bgm.mp3` file into `/public/`, it will play that track.
 *    (Suggested: a Kenny G / smooth-jazz track you own the rights to.)
 * 2. Otherwise, a synthesized smooth-jazz chord pad + sax-like lead plays
 *    via the Web Audio API as a tasteful fallback.
 *
 * Starts muted — the user clicks the vinyl to begin (browser autoplay rules).
 */

const FILE_URL = "/bgm.mp3";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<JazzSynth | null>(null);
  const [mode, setMode] = useState<"file" | "synth" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [expanded, setExpanded] = useState(false);

  // Probe for bgm.mp3; fall back to synth if missing or not audio
  useEffect(() => {
    let cancelled = false;
    fetch(FILE_URL, { method: "HEAD" })
      .then((r) => {
        if (cancelled) return;
        const ct = r.headers.get("content-type") || "";
        const isAudio = r.ok && (ct.startsWith("audio/") || ct.includes("mpeg"));
        if (isAudio) {
          const audio = new Audio(FILE_URL);
          audio.loop = true;
          audio.volume = volume;
          audioRef.current = audio;
          setMode("file");
        } else {
          synthRef.current = new JazzSynth(volume);
          setMode("synth");
        }
      })
      .catch(() => {
        if (cancelled) return;
        synthRef.current = new JazzSynth(volume);
        setMode("synth");
      });
    return () => {
      cancelled = true;
      audioRef.current?.pause();
      synthRef.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    synthRef.current?.setVolume(volume);
  }, [volume]);

  const toggle = async () => {
    if (!mode) return;
    if (playing) {
      audioRef.current?.pause();
      synthRef.current?.stop();
      setPlaying(false);
    } else {
      if (mode === "file" && audioRef.current) {
        try {
          await audioRef.current.play();
          setPlaying(true);
        } catch {
          /* autoplay blocked — will resolve on user gesture */
        }
      } else if (mode === "synth" && synthRef.current) {
        synthRef.current.start();
        setPlaying(true);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.6 }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-[var(--color-gold)]/30 bg-black/70 px-2 py-2 backdrop-blur-xl"
      style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.6)" }}
    >
      <button
        onClick={toggle}
        data-hover
        data-cursor={playing ? "Pause music" : "Play music"}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-gradient-to-br from-[#1a0e0c] to-black transition hover:border-[var(--color-gold)]"
      >
        <motion.span
          className="absolute inset-1 rounded-full"
          style={{
            background:
              "repeating-conic-gradient(#1a0e0c 0deg 10deg, #2a1815 10deg 12deg)",
          }}
          animate={{ rotate: playing ? 360 : 0 }}
          transition={{ duration: 4, ease: "linear", repeat: playing ? Infinity : 0 }}
        />
        <span className="absolute h-2 w-2 rounded-full bg-[var(--color-gold)]" />
        {!playing && (
          <Play className="relative z-10 h-3.5 w-3.5 fill-[var(--color-gold)] text-[var(--color-gold)]" />
        )}
        {playing && <Pause className="relative z-10 h-3 w-3 fill-[var(--color-gold)] text-[var(--color-gold)]" />}
      </button>

      <div className="flex flex-col overflow-hidden leading-none">
        <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--color-gold)]/80">
          {playing ? <Disc3 className="h-2.5 w-2.5" /> : <Music className="h-2.5 w-2.5" />}
          Now Playing
        </div>
        <div className="mt-1 max-w-[140px] truncate font-serif text-xs italic text-white/90">
          {mode === "file" ? "Kenny G · Selected Works" : "Smooth Jazz · Lobby Mix"}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 overflow-hidden whitespace-nowrap pl-1 pr-2"
          >
            <Volume2 className="h-3.5 w-3.5 text-white/60" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 accent-[var(--color-gold)]"
              data-hover
              data-cursor="Volume"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------------------------------------------------------------------- */
/* Web Audio smooth-jazz fallback — chord pad + sax-like lead melody       */
/* ---------------------------------------------------------------------- */

type Chord = { name: string; notes: number[]; lead: number[] };

// ii-V-I-vi in C major (classic jazz). Freqs for midi notes.
const CHORDS: Chord[] = [
  { name: "Dm9", notes: [62, 65, 69, 72, 76], lead: [74, 72, 69, 67, 65] }, // D F A C E
  { name: "G13", notes: [55, 59, 62, 65, 69], lead: [71, 69, 67, 65, 62] }, // G B D F A
  { name: "Cmaj7", notes: [60, 64, 67, 71, 74], lead: [76, 74, 72, 71, 67] }, // C E G B D
  { name: "Am9", notes: [57, 60, 64, 67, 71], lead: [72, 71, 69, 67, 64] }, // A C E G B
];

function mtof(m: number) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

class JazzSynth {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  convolver: ConvolverNode | null = null;
  vol = 0.35;
  playing = false;
  scheduler: number | null = null;
  nextTime = 0;
  chordIdx = 0;
  noteIdx = 0;
  beat = 0;

  constructor(vol: number) {
    this.vol = vol;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.vol;

      // Simple reverb via convolution (impulse noise decay)
      this.convolver = this.ctx.createConvolver();
      const sr = this.ctx.sampleRate;
      const len = sr * 2.5;
      const buf = this.ctx.createBuffer(2, len, sr);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        }
      }
      this.convolver.buffer = buf;
      const wet = this.ctx.createGain();
      wet.gain.value = 0.35;
      const dry = this.ctx.createGain();
      dry.gain.value = 0.7;

      const bus = this.ctx.createGain();
      bus.connect(dry).connect(this.master);
      bus.connect(this.convolver).connect(wet).connect(this.master);

      // rewire master into a bus so voices go into `bus`
      this.master.connect(this.ctx.destination);
      (this as any)._bus = bus;
    }
  }

  setVolume(v: number) {
    this.vol = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx!.currentTime, 0.1);
  }

  playChord(chord: Chord, time: number, duration: number) {
    if (!this.ctx) return;
    const bus: GainNode = (this as any)._bus;
    for (const m of chord.notes) {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc2.type = "sine";
      osc1.frequency.value = mtof(m);
      osc2.frequency.value = mtof(m) * 1.002; // slight detune
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0, time);
      g.gain.linearRampToValueAtTime(0.06, time + 0.8);
      g.gain.linearRampToValueAtTime(0.04, time + duration - 0.6);
      g.gain.linearRampToValueAtTime(0, time + duration);

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      filter.Q.value = 0.7;

      osc1.connect(g);
      osc2.connect(g);
      g.connect(filter).connect(bus);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + duration + 0.05);
      osc2.stop(time + duration + 0.05);
    }

    // Soft bass
    const bassOsc = this.ctx.createOscillator();
    bassOsc.type = "triangle";
    bassOsc.frequency.value = mtof(chord.notes[0] - 24);
    const bassG = this.ctx.createGain();
    bassG.gain.setValueAtTime(0, time);
    bassG.gain.linearRampToValueAtTime(0.06, time + 0.3);
    bassG.gain.linearRampToValueAtTime(0, time + duration);
    bassOsc.connect(bassG).connect(bus);
    bassOsc.start(time);
    bassOsc.stop(time + duration + 0.05);
  }

  playSaxNote(m: number, time: number, dur: number) {
    if (!this.ctx) return;
    const bus: GainNode = (this as any)._bus;
    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = mtof(m);

    // Vibrato
    const vibrato = this.ctx.createOscillator();
    vibrato.frequency.value = 5;
    const vibAmt = this.ctx.createGain();
    vibAmt.gain.value = 2.5;
    vibrato.connect(vibAmt).connect(osc.frequency);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(900, time);
    filter.frequency.exponentialRampToValueAtTime(1800, time + 0.2);
    filter.Q.value = 2;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(0.1, time + 0.05);
    g.gain.exponentialRampToValueAtTime(0.06, time + 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter).connect(g).connect(bus);
    osc.start(time);
    vibrato.start(time);
    osc.stop(time + dur + 0.05);
    vibrato.stop(time + dur + 0.05);
  }

  schedule = () => {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;
    const BEAT = 0.8; // seconds per beat (~75 bpm)
    const CHORD_BEATS = 8;

    while (this.nextTime < now + 1.0) {
      const chord = CHORDS[this.chordIdx];
      if (this.beat === 0) {
        this.playChord(chord, this.nextTime, CHORD_BEATS * BEAT);
      }
      // Sax lead every couple of beats
      if (this.beat % 2 === 0 && Math.random() < 0.75) {
        const note = chord.lead[this.noteIdx % chord.lead.length];
        this.playSaxNote(note, this.nextTime + 0.02, BEAT * 1.8);
        this.noteIdx++;
      }
      this.beat++;
      if (this.beat >= CHORD_BEATS) {
        this.beat = 0;
        this.chordIdx = (this.chordIdx + 1) % CHORDS.length;
      }
      this.nextTime += BEAT;
    }
    this.scheduler = window.setTimeout(this.schedule, 250);
  };

  start() {
    this.ensureCtx();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.playing = true;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.chordIdx = 0;
    this.noteIdx = 0;
    this.beat = 0;
    this.schedule();
  }

  stop() {
    this.playing = false;
    if (this.scheduler) {
      clearTimeout(this.scheduler);
      this.scheduler = null;
    }
  }
}
