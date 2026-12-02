import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import { achievements, certifications } from '../data/achievements';
import SectionHeader from './SectionHeader';

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-20 sm:py-24 dark:border-purple-400/15 dark:bg-[#190D2E]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Achievements & Certifications"
          title="Verified milestones across contests, academics, and ML certifications."
          description="Grounded in verified competitive programming results, internship deliveries, and DeepLearning.AI coursework."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-zinc-200/90 bg-white p-6 transition hover:border-zinc-300 dark:border-purple-400/15 dark:bg-[#1E1138]/75 dark:hover:border-purple-400/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-purple-600 dark:text-purple-300">
                  <Award className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <span className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs font-semibold text-zinc-800 dark:bg-purple-500/20 dark:text-purple-100">
                  {item.metric}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-8">
          <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/75">
            Verified Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/75"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-300">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-purple-100/70">
                      {cert.issuer}
                    </p>
                    <span className="mt-1 inline-block font-mono text-[11px] text-zinc-500 dark:text-purple-300/60">
                      Issued {cert.date}
                    </span>
                  </div>
                </div>

                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-purple-400/25 dark:bg-[#150A28] dark:text-purple-100 dark:hover:bg-[#2A184C]"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex shrink-0 cursor-not-allowed items-center rounded-lg border border-dashed border-zinc-300 px-3 py-1.5 font-mono text-[11px] text-zinc-500 dark:border-purple-400/20 dark:text-purple-200/50"
                  >
                    Link Pending
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
