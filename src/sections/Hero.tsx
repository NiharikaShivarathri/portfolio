import { motion } from "framer-motion";
import { Ticket, Clapperboard, Film } from "lucide-react";
import Bulbs from "../components/Bulbs";
import LightBeams from "../components/LightBeams";
import DustMotes from "../components/DustMotes";
import { profile, feature } from "../data";
import { scrollToId } from "../components/SmoothScroll";
import { useSound } from "../hooks/useSound";

export default function Hero() {
  const play = useSound();
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Theater drapes */}
      <div className="curtain-left" />
      <div className="curtain-right" />

      {/* Projector beams */}
      <div className="absolute inset-0 opacity-80">
        <LightBeams />
      </div>

      {/* Radial backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(176,28,36,0.18) 0%, rgba(7,4,5,1) 60%)",
        }}
      />

      <DustMotes count={50} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 text-center md:px-10">
        {/* Top marquee strip */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mx-auto mb-8 flex max-w-md items-center gap-3 border-y border-[var(--color-gold)]/30 px-6 py-2"
        >
          <Bulbs count={18} className="absolute inset-x-6 -top-[5px] opacity-0" />
          <Film className="h-3.5 w-3.5 text-[var(--color-gold)]" />
          <span className="flex-1 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Cineplex 01 · Hall A · Now Showing
          </span>
          <Film className="h-3.5 w-3.5 text-[var(--color-gold)]" />
        </motion.div>

        {/* Marquee sign — name */}
        <div className="relative mx-auto inline-block">
          {/* Bulbs border */}
          <div className="absolute -inset-4 rounded-[18px] border border-[var(--color-gold)]/40 md:-inset-7" />
          <div className="absolute -inset-4 md:-inset-7">
            <Bulbs count={40} className="-top-[5px] left-4 right-4" />
            <Bulbs
              count={40}
              className="bottom-[-5px] left-4 right-4 absolute"
            />
          </div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative px-6 py-8 font-display text-[14vw] leading-[0.85] tracking-tight md:px-12 md:text-[9vw] lg:text-[7.2rem]"
          >
            <span className="block gold-text flicker">{profile.name.split(" ")[0].toUpperCase()}</span>
            <span className="block red-text neon-red">
              {profile.name.split(" ").slice(1).join(" ").toUpperCase()}
            </span>
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="mt-12 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[var(--color-gold)]/70">
            — A One-of-One Feature —
          </span>
          <h2 className="font-serif text-2xl italic text-white/90 md:text-4xl">
            "{feature.subtitle}"
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/50">
            Starring · {feature.director} · {feature.releaseYear}
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            className="btn-ticket"
            data-hover
            data-cursor="View Projects"
            onMouseEnter={() => play("hover", 150)}
            onClick={() => {
              play("click");
              scrollToId("featured-films");
            }}
          >
            <Clapperboard className="h-5 w-5" />
            Now Showing
          </button>
          <a
            className="btn-ghost"
            data-hover
            data-cursor="About"
            onMouseEnter={() => play("hover", 150)}
            onClick={(e) => {
              e.preventDefault();
              play("click");
              scrollToId("now-showing");
            }}
            href="#now-showing"
          >
            <Film className="h-5 w-5" />
            View Trailer
          </a>
          <button
            className="btn-ticket btn-red"
            data-hover
            data-cursor="Contact"
            onMouseEnter={() => play("hover", 150)}
            onClick={() => {
              play("click");
              scrollToId("box-office");
            }}
            style={{ color: "#fff4b8" }}
          >
            <Ticket className="h-5 w-5" />
            Buy Ticket
          </button>
        </motion.div>

        {/* Metadata ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-0 overflow-hidden rounded-sm border border-[var(--color-gold)]/25 md:grid-cols-4"
        >
          <Meta label="Rating" value={feature.rating} sub={feature.ratingMeaning} />
          <Meta label="Runtime" value={feature.runtime} sub="Tech journey" />
          <Meta label="Genre" value="Software" sub={feature.genre} />
          <Meta label="Release" value={feature.releaseYear} sub={profile.graduation} />
        </motion.div>
      </div>
    </section>
  );
}

function Meta({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border-b border-[var(--color-gold)]/15 bg-black/40 px-5 py-4 text-left last:border-b-0 md:border-b-0 md:border-r">
      <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--color-gold)]/60">
        {label}
      </div>
      <div className="mt-1 font-display text-2xl leading-none tracking-wide text-white">
        {value}
      </div>
      {sub && <div className="mt-1 text-[11px] text-white/50">{sub}</div>}
    </div>
  );
}
