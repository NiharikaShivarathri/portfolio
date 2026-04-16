import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Follows the cursor with a large warm spotlight cone — a cinema vibe layer.
 */
export default function Spotlight() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[40]"
      style={{ x: sx, y: sy }}
    >
      <div
        className="relative -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle at center, rgba(244, 196, 48, 0.08) 0%, rgba(244, 196, 48, 0.03) 30%, transparent 60%)",
          filter: "blur(10px)",
        }}
      />
    </motion.div>
  );
}
