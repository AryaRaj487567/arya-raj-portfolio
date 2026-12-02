import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-10 md:mb-14 max-w-2xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase text-purple-600 dark:text-purple-300">
        <span className="text-zinc-400 dark:text-purple-400/50">{index}</span>
        <span aria-hidden="true" className="text-zinc-300 dark:text-purple-400/30">
          /
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl md:text-4xl dark:text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-purple-100/70">
          {description}
        </p>
      )}
    </motion.div>
  );
}
