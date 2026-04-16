import { useState } from "react";
import { motion } from "framer-motion";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Spotlight from "./components/Spotlight";
import ClickSpark from "./components/ClickSpark";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import ShowtimesNav from "./components/ShowtimesNav";
import BackgroundMusic from "./components/BackgroundMusic";
import Hero from "./sections/Hero";
import NowShowing from "./sections/NowShowing";
import FeaturedFilms from "./sections/FeaturedFilms";
import Screening from "./sections/Screening";
import Credits from "./sections/Credits";
import PressKit from "./sections/PressKit";
import BoxOffice from "./sections/BoxOffice";
import { setMuted, playTone } from "./hooks/useSound";
import { profile } from "./data";

export default function App() {
  const [muted, setMutedState] = useState(false);

  const toggle = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
    if (!next) playTone("chime");
  };

  return (
    <SmoothScroll>
      <Preloader />

      <div className="grain vignette relative min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
        <CustomCursor />
        <Spotlight />
        <ClickSpark />
        <ScrollProgress />
        <ShowtimesNav muted={muted} onToggleMute={toggle} />
        <BackgroundMusic />

        {/* Top-left name badge — always visible */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          data-hover
          data-cursor="Lobby"
          className="fixed left-5 top-5 z-40 flex items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--color-gold)]/40 bg-black/60 font-display text-xl text-[var(--color-gold)] backdrop-blur-md">
            N
          </span>
          <div className="leading-none">
            <div className="font-display text-base tracking-[0.08em] text-white md:text-lg">
              {profile.name}
            </div>
            <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--color-gold)]/70">
              The Feature Presentation · 2026
            </div>
          </div>
        </motion.a>

        {/* Top-right running status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="fixed right-5 top-5 z-40 hidden items-center gap-3 rounded-sm border border-[var(--color-gold)]/20 bg-black/50 px-4 py-2 backdrop-blur-md lg:flex"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/80">
            House Open · Now Booking 2026
          </span>
        </motion.div>

        <main>
          <Hero />
          <NowShowing />
          <FeaturedFilms />
          <Screening />
          <Credits />
          <PressKit />
          <BoxOffice />
        </main>
      </div>
    </SmoothScroll>
  );
}
