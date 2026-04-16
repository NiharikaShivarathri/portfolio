import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #b01c24, #d4af37, #f4c430)",
        boxShadow: "0 0 14px rgba(244, 196, 48, 0.6)",
      }}
    />
  );
}
