import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Layout, Server, Sigma, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionHeader from './SectionHeader';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Sigma,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-20 sm:py-24 dark:border-purple-400/15 dark:bg-[#190D2E]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Core technologies across Full-Stack, Data Science, Math, and Cloud."
          description="Organized by engineering layer—spanning MERN & Next.js, FastAPI & RAG pipelines, forecasting, DevOps, and CS fundamentals."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            const spanWide = idx === skillCategories.length - 1;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 transition hover:border-zinc-300 dark:border-purple-400/15 dark:bg-[#1E1138]/75 dark:hover:border-purple-400/35 ${
                  spanWide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-purple-600 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/70">
                  {category.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={`${category.id}-${skill.name}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:text-purple-100"
                    >
                      <span>{skill.name}</span>
                      <span className="font-mono text-[10px] text-zinc-400 dark:text-purple-300/60">
                        · {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
