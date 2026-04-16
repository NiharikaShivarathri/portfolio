import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { screens } from "../data";
import { scrollToId } from "./SmoothScroll";
import { playTone } from "../hooks/useSound";

type Props = {
  muted: boolean;
  onToggleMute: () => void;
};

export default function ShowtimesNav({ muted, onToggleMute }: Props) {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const sections = screens
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.2, duration: 0.6 }}
      className="fixed left-1/2 top-5 z-50 hidden -translate-x-1/2 md:block"
    >
      <div className="relative flex items-center gap-1 rounded-[6px] border border-[var(--color-gold)]/30 bg-[#0b0605]/90 px-2 py-2 backdrop-blur-xl">
        {/* Corner marquee bulbs */}
        <div className="absolute -top-1 left-2 flex gap-2">
          <span className="bulb" style={{ width: 4, height: 4 }} />
          <span className="bulb" style={{ width: 4, height: 4 }} />
        </div>
        <div className="absolute -top-1 right-2 flex gap-2">
          <span className="bulb" style={{ width: 4, height: 4 }} />
          <span className="bulb" style={{ width: 4, height: 4 }} />
        </div>

        <div className="mr-2 flex items-center gap-2 border-r border-white/10 py-1 pl-1 pr-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-gold)]/70">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          LIVE
        </div>

        {screens.map((s) => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                playTone("click");
                scrollToId(s.id);
              }}
              data-hover
              data-cursor={s.label}
              className={`group relative rounded-[4px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition ${
                isActive
                  ? "bg-[var(--color-gold)]/15 text-[var(--color-gold)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span className="mr-1.5 text-[9px] text-white/30 group-hover:text-[var(--color-gold)]/60">
                {s.number}
              </span>
              {s.label}
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-[4px] border border-[var(--color-gold)]/50"
                  style={{ boxShadow: "0 0 18px rgba(212,175,55,0.4) inset" }}
                />
              )}
            </button>
          );
        })}

        <button
          onClick={onToggleMute}
          data-hover
          data-cursor={muted ? "Unmute" : "Mute"}
          className="ml-2 flex h-8 w-8 items-center justify-center rounded-[4px] border border-white/10 text-white/60 transition hover:border-[var(--color-gold)]/50 hover:text-[var(--color-gold)]"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </motion.nav>
  );
}
