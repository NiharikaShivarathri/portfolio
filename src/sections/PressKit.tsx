import { motion } from "framer-motion";
import { Download, FileText, ExternalLink } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { profile, feature } from "../data";
import { useSound } from "../hooks/useSound";

export default function PressKit() {
  const play = useSound();
  return (
    <section id="press-kit" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <ScreenHeader
          number="05"
          title="Press Kit."
          subtitle="Official screening copy · for your review"
        />

        <div className="grid gap-8 md:grid-cols-12">
          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <div className="poster relative aspect-[3/4] overflow-hidden rounded-sm">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(26,14,12,0.9) 0%, rgba(11,6,5,1) 50%, rgba(26,14,12,0.9) 100%)",
                }}
              />
              {/* Document markings */}
              <div className="absolute inset-6 flex flex-col border border-[var(--color-gold)]/25 p-6 font-mono text-xs text-white/75">
                <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 pb-3">
                  <span className="uppercase tracking-[0.3em] text-[var(--color-gold)]">
                    Official Document
                  </span>
                  <span className="uppercase tracking-widest text-white/40">2026</span>
                </div>
                <div className="mt-6 flex-1 space-y-3">
                  <InfoLine k="Title" v={profile.name} />
                  <InfoLine k="Subtitle" v={feature.subtitle} />
                  <InfoLine k="Release" v={profile.graduation} />
                  <InfoLine k="Format" v="PDF · 1 page · 8.5 × 11" />
                  <InfoLine k="Classification" v="Résumé / CV" />
                  <InfoLine k="Stamp" v="APPROVED" approved />
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--color-gold)]/20 pt-3">
                  <span className="uppercase tracking-widest text-white/40">
                    Distributed by
                  </span>
                  <span className="gold-text text-sm tracking-widest">NS STUDIOS</span>
                </div>
              </div>
              {/* Top red stripe */}
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-[var(--color-red)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />
            </div>
          </motion.div>

          {/* CTA column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-7"
          >
            <h3 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
              Get the <span className="gold-text">official screening copy.</span>
            </h3>
            <p className="mt-4 max-w-xl text-lg text-white/70">
              One-page PDF. Every credit, every production, every tool in the rig —
              formatted for the casting directors and hiring managers in the back row.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => play("click")}
                onMouseEnter={() => play("hover", 150)}
                data-hover
                data-cursor="Download"
                className="btn-ticket"
              >
                <Download className="h-5 w-5" />
                Download Press Kit
              </a>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => play("click")}
                onMouseEnter={() => play("hover", 150)}
                data-hover
                data-cursor="Open PDF"
                className="btn-ghost"
              >
                <ExternalLink className="h-5 w-5" />
                Open Preview
              </a>
            </div>

            {/* Fact sheet */}
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 sm:grid-cols-3">
              <Fact k="File" v="PDF" icon={<FileText className="h-3.5 w-3.5" />} />
              <Fact k="Weight" v="< 200 KB" />
              <Fact k="Pages" v="1" />
              <Fact k="Language" v="English" />
              <Fact k="Updated" v="Apr 2026" />
              <Fact k="Rating" v="Recruiter Approved" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoLine({ k, v, approved }: { k: string; v: string; approved?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-1 last:border-b-0 last:pb-0">
      <span className="uppercase tracking-[0.2em] text-white/40">{k}</span>
      <span className={approved ? "gold-text font-bold tracking-[0.3em]" : "text-right text-white/85"}>
        {v}
      </span>
    </div>
  );
}

function Fact({ k, v, icon }: { k: string; v: string; icon?: React.ReactNode }) {
  return (
    <div className="bg-[#0b0605]/80 p-4">
      <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
        {icon}
        {k}
      </div>
      <div className="mt-1 text-sm text-white/85">{v}</div>
    </div>
  );
}
