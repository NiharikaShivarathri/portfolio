import { motion } from "framer-motion";
import { Play, Github, Clock, Star, Calendar } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { projects } from "../data";
import { useSound } from "../hooks/useSound";

export default function FeaturedFilms() {
  const play = useSound();
  return (
    <section id="featured-films" className="relative py-28 md:py-36">
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="02"
          title="Featured Projects."
          subtitle="Original productions · written, directed, and shipped"
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="poster spot group relative overflow-hidden rounded-sm bg-[#0b0605]/70"
            >
              {/* Poster artwork area */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.accent.from} ${p.accent.via} ${p.accent.to}`}
                />
                <div className="absolute inset-0 mix-blend-overlay opacity-30" style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                }} />
                {/* Letterbox bars */}
                <div className="absolute inset-x-0 top-0 h-6 bg-black/70" />
                <div className="absolute inset-x-0 bottom-0 h-6 bg-black/70" />
                {/* Scanlines */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 4px)",
                  }}
                />

                {/* Title on poster */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <div className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/80">
                    {p.genre}
                  </div>
                  <h3 className="mt-2 font-display text-6xl leading-none tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:text-8xl">
                    {p.name.toUpperCase()}
                  </h3>
                  <div className="mt-3 font-serif text-sm italic text-white/90 md:text-base">
                    "{p.tagline}"
                  </div>
                </div>

                {/* Screen number corner */}
                <div className="absolute right-3 top-3 z-10 font-mono text-[10px] uppercase tracking-widest text-white/80">
                  SCREEN {String(i + 1).padStart(2, "0")}
                </div>

                {/* Date */}
                <div className="absolute left-3 top-3 z-10 font-mono text-[10px] uppercase tracking-widest text-white/80">
                  {p.date}
                </div>
              </div>

              {/* Info strip */}
              <div className="relative border-t border-[var(--color-gold)]/20 p-6 md:p-8">
                {/* Meta chips */}
                <div className="mb-4 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> {p.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3 w-3" /> {p.runtime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-3 w-3 text-[var(--color-gold)]" /> {p.rating}
                  </span>
                </div>

                <p className="text-white/75">{p.synopsis}</p>

                {/* Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-sm border border-[var(--color-gold)]/20 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/75"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.trailer && (
                    <a
                      href={p.trailer}
                      onClick={() => play("click")}
                      onMouseEnter={() => play("hover", 150)}
                      data-hover
                      data-cursor="Play demo"
                      className="group/btn inline-flex items-center gap-2 rounded-sm bg-[var(--color-gold)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#1a0e0c] transition hover:bg-[var(--color-gold-2)]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Watch Trailer
                    </a>
                  )}
                  {p.code && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => play("click")}
                      onMouseEnter={() => play("hover", 150)}
                      data-hover
                      data-cursor="View code"
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-gold)]/40 bg-transparent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Behind the Scenes
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
