import { motion } from "framer-motion";

export default function ScreenHeader({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="screen-badge"
        >
          <span className="flex h-2 w-2 rounded-full bg-[var(--color-gold)]" />
          <span>Screen · {number}</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-5 font-serif text-5xl font-bold leading-[1] tracking-tight md:text-7xl lg:text-8xl"
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 max-w-xl font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-gold)]/70"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
