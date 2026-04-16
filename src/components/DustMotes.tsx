import { useMemo } from "react";

export default function DustMotes({ count = 40 }: { count?: number }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        bottom: -Math.random() * 20,
        size: Math.random() * 2.4 + 0.8,
        duration: 12 + Math.random() * 18,
        delay: -Math.random() * 20,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute rounded-full bg-[var(--color-gold)]/70"
          style={{
            left: `${m.left}%`,
            bottom: `${m.bottom}%`,
            width: m.size,
            height: m.size,
            filter: "blur(0.5px)",
            animation: `dust ${m.duration}s linear ${m.delay}s infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
