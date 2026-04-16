import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count === 0) {
      const t = setTimeout(() => setShow(false), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c - 1), 420);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-[#070405]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Curtain split */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.9, ease: [0.85, 0, 0.3, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#3a0408] via-[#6e0d14] to-[#b01c24]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.3) 0 3px, transparent 3px 18px), linear-gradient(90deg, #3a0408, #6e0d14 60%, #b01c24)",
            }}
          />
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.85, 0, 0.3, 1] }}
            className="absolute inset-y-0 right-0 w-1/2"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(0,0,0,0.3) 0 3px, transparent 3px 18px), linear-gradient(270deg, #3a0408, #6e0d14 60%, #b01c24)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Countdown / leader */}
            <motion.div
              key={count}
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative flex h-48 w-48 items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border-2 border-[var(--color-gold)]" />
              <div className="absolute inset-4 rounded-full border border-[var(--color-gold)]/40" />
              {/* Crosshairs */}
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--color-gold)]/40" />
              <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-[var(--color-gold)]/40" />
              <span className="relative font-display text-9xl text-[var(--color-gold)] neon-outline">
                {count || "0"}
              </span>
            </motion.div>
            <div className="mt-10 font-mono text-xs uppercase tracking-[0.4em] text-[var(--color-gold)]/80">
              Loading Feature Presentation…
            </div>
            <div className="mt-4 flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
