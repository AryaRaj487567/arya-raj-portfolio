import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, School } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import SectionHeader from './SectionHeader';

const academicPillars = [
  'Discrete Mathematics & Graph Theory',
  'Data Structures & Algorithms',
  'Linear Algebra & Probability',
  'DBMS, OS & Software Engineering',
];

export default function Education() {
  const { personal } = portfolioConfig;

  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-purple-400/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Education"
          title="Academic foundation in Mathematics and Computing."
          description="Connecting mathematical rigor with algorithmic problem solving, machine learning, and software systems."
        />

        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-purple-400/15 dark:bg-[#1E1138]/75"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-zinc-200/80 pb-6 md:flex-row md:items-center dark:border-purple-400/15">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-purple-600 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-300">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {personal.university}
                  </h3>
                  <p className="mt-1 text-base font-medium text-zinc-700 dark:text-purple-100/90">
                    Integrated M.Sc. — Mathematics and Computing
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-center dark:border-purple-400/15 dark:bg-[#150A28]/80">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                    Timeline
                  </div>
                  <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Nov 2022 – Present
                  </div>
                </div>

                <div className="rounded-xl border border-purple-400/30 bg-purple-500/15 px-4 py-2 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-purple-600 dark:text-purple-300">
                    Current CGPA
                  </div>
                  <div className="font-mono text-sm font-bold text-purple-700 dark:text-purple-200">
                    {personal.cgpa}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
              <p className="text-sm leading-relaxed text-zinc-600 md:col-span-7 dark:text-purple-100/75">
                The Integrated M.Sc. in Mathematics and Computing curriculum blends quantitative
                reasoning, probability &amp; statistics, computational theory, and modern software
                engineering—forming the foundation behind my C++ problem solving, full-stack
                architecture design, and ML pipelines.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:col-span-5">
                {academicPillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-3 py-2 text-xs font-medium text-zinc-700 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:text-purple-100"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-purple-400" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Senior Secondary Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:flex-row sm:items-center dark:border-purple-400/15 dark:bg-[#1E1138]/75"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-200">
                <School className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                  Delhi Public School (DPS), Bokaro Steel City
                </h3>
                <p className="mt-0.5 text-sm text-zinc-600 dark:text-purple-100/75">
                  Class XII — Senior Secondary
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-center font-mono text-xs text-zinc-700 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:text-purple-100">
                2019 – 2021
              </div>
              <div className="rounded-lg border border-zinc-200 bg-zinc-100 px-3.5 py-1.5 text-center font-mono text-xs font-bold text-zinc-900 dark:border-purple-400/25 dark:bg-purple-500/20 dark:text-purple-100">
                93%
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
