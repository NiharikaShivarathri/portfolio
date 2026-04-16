import { motion } from "framer-motion";
import { Star, MapPin, Calendar, Clock, Film, Languages } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { profile, feature } from "../data";

export default function NowShowing() {
  return (
    <section id="now-showing" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="01"
          title="Currently Showing."
          subtitle="The featured presentation · playing all weekend"
        />

        <div className="grid gap-10 md:grid-cols-12">
          {/* Movie Poster */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <Poster />
          </motion.div>

          {/* Metadata Block */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]/80"
            >
              <span className="flex h-2 w-2 rounded-full bg-red-500" />
              In theaters now · 35mm & digital
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-3 font-serif text-5xl font-bold leading-[0.95] md:text-7xl"
            >
              <span className="gold-text">{profile.name}</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-3 max-w-xl font-serif text-lg italic text-white/70 md:text-xl"
            >
              "{feature.synopsis}"
            </motion.p>

            {/* Stars */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-5 flex items-center gap-3"
            >
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[var(--color-gold)] text-[var(--color-gold)]"
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-white/60">
                5.0 · “Recruiter Approved”
              </span>
            </motion.div>

            {/* Metadata table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 grid gap-px overflow-hidden rounded-sm border border-[var(--color-gold)]/15 bg-[var(--color-gold)]/5 sm:grid-cols-2"
            >
              <MetaRow icon={<Film />} label="Genre" value={feature.genre} />
              <MetaRow icon={<Clock />} label="Runtime" value={feature.runtime} />
              <MetaRow icon={<Star />} label="Rating" value={`${feature.rating} · ${feature.ratingMeaning}`} />
              <MetaRow icon={<Calendar />} label="Release" value={feature.releaseYear} />
              <MetaRow icon={<Languages />} label="Language" value={feature.language} />
              <MetaRow icon={<MapPin />} label="Filmed in" value={profile.location} />
            </motion.div>

            {/* Critic quotes */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 space-y-2"
            >
              {feature.criticQuotes.map((q, i) => (
                <div
                  key={i}
                  className="flex items-baseline gap-3 border-l-2 border-[var(--color-red)] pl-3 text-sm"
                >
                  <span className="font-serif italic text-white/85">"{q.quote}"</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    {q.source}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Poster() {
  return (
    <div
      className="poster group relative aspect-[2/3] w-full overflow-hidden rounded-sm"
      data-hover
      data-cursor="Feature Poster"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(229,57,53,0.6) 0%, rgba(176,28,36,0.35) 35%, rgba(7,4,5,1) 80%)",
        }}
      />
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
      {/* Spotlight from top */}
      <div
        className="absolute inset-x-0 top-0 h-2/3 opacity-70 transition group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(244,196,48,0.35), transparent 60%)",
        }}
      />

      {/* Top mark */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]/80">
        <span>Feature</span>
        <span>2026</span>
      </div>

      {/* Central silhouette initials */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="font-display text-[30vw] leading-none tracking-tighter text-white/10 md:text-[16vw] lg:text-[14rem]">
            NS
          </div>
        </div>
      </div>

      {/* Bottom tag */}
      <div className="absolute inset-x-0 bottom-0 space-y-1 bg-gradient-to-t from-black to-transparent p-5">
        <div className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--color-gold)]">
          A Production by
        </div>
        <div className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
          Niharika Shivarathri
        </div>
        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/60">
          Rated R · For Relentlessly Shipping
        </div>
      </div>

      {/* Rating patch */}
      <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--color-gold)]/60 bg-black/60 font-display text-base text-[var(--color-gold)]">
        R
      </div>

      {/* Scanline */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 3px)",
        }}
      />
    </div>
  );
}

function MetaRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-[#0b0605]/80 p-4">
      <span className="mt-0.5 text-[var(--color-gold)]">{icon}</span>
      <div>
        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
          {label}
        </div>
        <div className="mt-1 text-sm text-white/90">{value}</div>
      </div>
    </div>
  );
}
