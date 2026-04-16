import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Cinema viewfinder cursor: a gold 4-corner bracket that snaps onto
 * interactive elements, with a small center dot.
 */
export default function CustomCursor() {
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const cx = useMotionValue(-200);
  const cy = useMotionValue(-200);
  const cw = useMotionValue(26);
  const ch = useMotionValue(26);

  const scx = useSpring(cx, { stiffness: 650, damping: 40, mass: 0.4 });
  const scy = useSpring(cy, { stiffness: 650, damping: 40, mass: 0.4 });
  const scw = useSpring(cw, { stiffness: 300, damping: 28 });
  const sch = useSpring(ch, { stiffness: 300, damping: 28 });

  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);

      const el = e.target as HTMLElement;
      const interactive = el.closest?.("a,button,[data-hover]") as HTMLElement | null;

      if (interactive) {
        const r = interactive.getBoundingClientRect();
        const pad = 10;
        cx.set(r.left + r.width / 2);
        cy.set(r.top + r.height / 2);
        cw.set(Math.min(r.width + pad * 2, 560));
        ch.set(Math.min(r.height + pad * 2, 420));
        setHover(true);
        setLabel(interactive.getAttribute("data-cursor"));
      } else {
        cx.set(e.clientX);
        cy.set(e.clientY);
        cw.set(26);
        ch.set(26);
        setHover(false);
        setLabel(null);
      }
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
    };
  }, [mx, my, cx, cy, cw, ch]);

  return (
    <>
      {/* Precise tracking dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[200]"
        style={{ x: mx, y: my }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-gold-2)]"
          animate={{
            width: hover ? 0 : 4,
            height: hover ? 0 : 4,
            scale: down ? 0.6 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ boxShadow: "0 0 10px rgba(244,196,48,0.9)" }}
        />
      </motion.div>

      {/* Viewfinder */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[199]"
        style={{ x: scx, y: scy }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
          style={{ width: scw, height: sch }}
          animate={{ rotate: hover ? 0 : 45 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
        >
          <Corner position="tl" hover={hover} />
          <Corner position="tr" hover={hover} />
          <Corner position="bl" hover={hover} />
          <Corner position="br" hover={hover} />
        </motion.div>
      </motion.div>

      {label && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-[201]"
          style={{ x: mx, y: my }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span
            className="ml-4 mt-3 block whitespace-nowrap px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1a0e0c]"
            style={{
              background: "linear-gradient(180deg,#f4c430,#d4af37)",
              borderRadius: 2,
              boxShadow: "0 0 20px rgba(244,196,48,0.6)",
            }}
          >
            {label}
          </span>
        </motion.div>
      )}
    </>
  );
}

function Corner({
  position,
  hover,
}: {
  position: "tl" | "tr" | "bl" | "br";
  hover: boolean;
}) {
  const size = 10;
  const border = hover ? 2 : 1.5;
  const color = hover ? "#f4c430" : "#f5e6c8";

  const base: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    transition: "border-color 0.2s",
  };

  if (position === "tl")
    return (
      <div
        style={{
          ...base,
          top: 0,
          left: 0,
          borderTop: `${border}px solid ${color}`,
          borderLeft: `${border}px solid ${color}`,
        }}
      />
    );
  if (position === "tr")
    return (
      <div
        style={{
          ...base,
          top: 0,
          right: 0,
          borderTop: `${border}px solid ${color}`,
          borderRight: `${border}px solid ${color}`,
        }}
      />
    );
  if (position === "bl")
    return (
      <div
        style={{
          ...base,
          bottom: 0,
          left: 0,
          borderBottom: `${border}px solid ${color}`,
          borderLeft: `${border}px solid ${color}`,
        }}
      />
    );
  return (
    <div
      style={{
        ...base,
        bottom: 0,
        right: 0,
        borderBottom: `${border}px solid ${color}`,
        borderRight: `${border}px solid ${color}`,
      }}
    />
  );
}
