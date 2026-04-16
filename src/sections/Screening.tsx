import { motion } from "framer-motion";
import { Clock, Ticket } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { experience } from "../data";

export default function Screening() {
  return (
    <section id="screening" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="03"
          title="Now Screening."
          subtitle="Featured films from my career · hall A, B & C"
        />

        <div className="grid gap-6 md:gap-8">
          {experience.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="ticket spot group grid gap-0 overflow-hidden rounded-sm md:grid-cols-12"
              data-hover
            >
              {/* Mini poster */}
              <div className={`relative col-span-12 aspect-video overflow-hidden md:col-span-3 md:aspect-auto`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${exp.poster.from} ${exp.poster.to}`} />
                <div
                  className="absolute inset-0 mix-blend-overlay opacity-25"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/70">
                    Featured Film
                  </div>
                  <div className="mt-2 font-display text-4xl leading-none tracking-tight text-white md:text-5xl">
                    {exp.company.split(" ")[0].toUpperCase()}
                  </div>
                  {exp.company.split(" ").length > 1 && (
                    <div className="font-display text-2xl leading-none tracking-tight text-white/70 md:text-3xl">
                      {exp.company.split(" ").slice(1).join(" ").toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="absolute left-2 top-2 rounded-sm border border-white/30 bg-black/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/90">
                  {exp.screen}
                </div>
              </div>

              {/* Details column */}
              <div className="col-span-12 flex flex-col gap-4 p-6 md:col-span-9 md:p-8">
                <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)]/75">
                  <span className="flex items-center gap-1.5">
                    <Ticket className="h-3 w-3" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {exp.runtime}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl font-bold leading-tight md:text-4xl">
                    {exp.company}
                  </h3>
                  <p className="mt-1 text-white/60">{exp.role}</p>
                </div>

                <ul className="space-y-3">
                  {exp.bullets.map((b, bi) => (
                    <motion.li
                      key={bi}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: bi * 0.05 }}
                      className="flex gap-3 text-white/80"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-gold)]" />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-1 flex flex-wrap gap-2">
                  {exp.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-sm border border-[var(--color-gold)]/20 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/75"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
