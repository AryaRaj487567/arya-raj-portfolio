import { motion } from 'framer-motion';
import { BookOpen, Cpu, Database, GraduationCap, Target, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import SectionHeader from './SectionHeader';

const milestones = [
  {
    icon: GraduationCap,
    phase: 'Academic Foundation',
    title: 'Integrated M.Sc. in Mathematics & Computing',
    detail:
      'Pursuing a 5-year integrated degree at BIT Mesra (2022–2027, CGPA 8.34/10), building strong foundations in discrete mathematics, linear algebra, probability, and algorithmic computation.',
  },
  {
    icon: Database,
    phase: 'Full Stack & Backend Systems',
    title: 'MERN Architecture, APIs & Data Persistence',
    detail:
      'Building end-to-end applications with React, Node.js, Express.js, MongoDB Atlas, JWT access/refresh authentication, Socket.IO real-time messaging, and payment lifecycles.',
  },
  {
    icon: Terminal,
    phase: 'Competitive Programming',
    title: 'C++ Problem Solving & Algorithmic Rigor',
    detail:
      'Practicing Data Structures and Algorithms consistently in C++ across 400+ solved problems, competing in LeetCode and Codeforces timed contests.',
  },
  {
    icon: Cpu,
    phase: 'AI/ML & Data Intelligence',
    title: 'Intelligent Microservices & Forecasting',
    detail:
      'Integrating FastAPI microservices, FAISS vector search, Gemini API, and demand forecasting analytics into practical software products.',
  },
];

export default function About() {
  const { personal } = portfolioConfig;

  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-purple-400/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Mathematical thinking meets production-oriented engineering."
          description="Combining formal analytical training with hands-on full-stack architecture and AI integration."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Engineering Objective */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {personal.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-purple-100/75"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-purple-400/15 dark:bg-[#1E1138]/75">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                <Target className="h-3.5 w-3.5" />
                <span>Engineering Focus</span>
              </div>
              <p className="mt-2 text-sm text-zinc-700 dark:text-purple-100/85">
                Clean REST &amp; microservice boundaries, predictable data models, thorough debugging,
                and software products that solve concrete user and business problems.
              </p>
            </div>
          </motion.div>

          {/* Visual Journey Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-zinc-200 dark:before:bg-purple-400/20">
              {milestones.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.phase}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="relative rounded-xl border border-zinc-200/90 bg-white p-5 transition hover:border-zinc-300 dark:border-purple-400/15 dark:bg-[#1E1138]/70 dark:hover:border-purple-400/35"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-6 flex h-3 w-3 items-center justify-center rounded-full border-2 border-purple-400 bg-white dark:bg-[#130924]"
                    />
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-purple-600 dark:text-purple-300">
                          {item.phase}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/70">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
