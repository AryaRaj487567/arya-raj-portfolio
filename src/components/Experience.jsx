import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { experienceEntries } from '../data/experience';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-20 sm:py-24 dark:border-purple-400/15 dark:bg-[#190D2E]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Internship experience across Full-Stack & Data Science."
          description="Shipping multi-tenant web platforms, containerized deployments, and SKU-level forecasting products in remote engineering teams."
        />

        <div className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-zinc-200 dark:before:bg-purple-400/20">
          {experienceEntries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 dark:border-purple-400/15 dark:bg-[#1E1138]/75"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-8 h-3 w-3 rounded-full border-2 border-purple-400 bg-white dark:bg-[#130924]"
              />

              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-purple-400/15">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-purple-600 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-300">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      {entry.designation}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-zinc-700 dark:text-purple-100/90">
                      <span>{entry.organization}</span>
                      {entry.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 dark:text-purple-200/70">
                          <MapPin className="h-3 w-3" />
                          {entry.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-mono text-xs font-medium text-zinc-700 dark:text-purple-100">
                    {entry.duration}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-purple-200/70">
                    {entry.type}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/75">
                {entry.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/75">
                  Key Deliverables &amp; Impact
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {entry.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zinc-700 dark:text-purple-100/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200/80 pt-4 dark:border-purple-400/15">
                {entry.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:text-purple-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
