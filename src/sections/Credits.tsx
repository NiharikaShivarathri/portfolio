import { motion } from "framer-motion";
import ScreenHeader from "../components/ScreenHeader";
import { skills, marqueeTokens } from "../data";

export default function Credits() {
  return (
    <section id="credits" className="relative py-28 md:py-36">
      {/* Marquee strip */}
      <div className="marquee mb-16 overflow-hidden border-y border-[var(--color-gold)]/20 bg-black/50 py-4">
        <div className="marquee-track flex items-center gap-10">
          {[...marqueeTokens, ...marqueeTokens].map((t, i) => (
            <span
              key={i}
              className="font-display text-2xl uppercase tracking-[0.18em] text-[var(--color-gold)]/80"
            >
              <span className="mr-10 text-[var(--color-red-2)]">★</span>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="04"
          title="Production Credits."
          subtitle="The crew, the tools, the tech — a cinema of systems"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="spot group relative overflow-hidden rounded-sm border border-[var(--color-gold)]/20 bg-[#0b0605]/60 p-6"
              data-hover
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-red)]/10 blur-2xl transition group-hover:bg-[var(--color-gold)]/15" />
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]/70">
                  {group.subtitle}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Reel {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-bold leading-tight">
                {group.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.03 }}
                    className="rounded-sm border border-[var(--color-gold)]/15 bg-black/40 px-3 py-1.5 text-sm text-white/85 transition hover:border-[var(--color-gold)]/60 hover:bg-[var(--color-gold)]/10 hover:text-white"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Technical specs card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="ticket relative rounded-sm p-6 md:col-span-2 lg:col-span-1"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]/70">
                Technical Specs
              </span>
            </div>
            <div className="mt-4 space-y-2.5 font-mono text-xs">
              <SpecRow k="Aspect" v="Full-Stack · 2.39:1" />
              <SpecRow k="Format" v="Web · API · Systems" />
              <SpecRow k="Frame rate" v="Ship-fast / Ship-right" />
              <SpecRow k="Resolution" v="Pixel-perfect UI" />
              <SpecRow k="Color grade" v="Dark mode preferred" />
              <SpecRow k="Sound mix" v="Dolby · Type-safe" />
              <SpecRow k="MPAA" v="R for Relentless" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2 text-white/80 last:border-b-0 last:pb-0">
      <span className="uppercase tracking-[0.2em] text-white/50">{k}</span>
      <span className="text-right text-[var(--color-gold)]/90">{v}</span>
    </div>
  );
}
