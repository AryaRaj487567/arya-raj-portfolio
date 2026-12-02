import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

function ProfileLinkButton({ href, label, icon: Icon }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={`${label} URL can be configured via environment variables`}
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-100/60 px-3 py-1.5 text-xs font-medium text-zinc-500 dark:border-purple-400/20 dark:bg-[#1E1138]/50 dark:text-purple-200/50"
      >
        <Icon className="h-3.5 w-3.5" />
        <span>{label}</span>
        <span className="font-mono text-[10px] opacity-75">· Pending</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
      className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-purple-400/20 dark:bg-[#1E1138]/80 dark:text-purple-100 dark:hover:border-purple-400/40 dark:hover:bg-[#271649] dark:hover:text-white"
    >
      <Icon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
      <span>{label}</span>
    </a>
  );
}

const pillars = [
  {
    icon: Layers,
    title: 'Full Stack & Multi-Tenant SaaS',
    meta: 'React · Next.js 15 · TypeScript · Node/Express · Docker',
    detail:
      'Built MedCore HMS (hospitalId tenant isolation, Redis, Socket.IO), Enterprise E-Commerce, and DevHash with CI/CD.',
  },
  {
    icon: Terminal,
    title: 'Algorithms & Problem Solving',
    meta: 'C++ · 500+ LeetCode · Rating 1906',
    detail:
      'Consistent competitive problem solver with Rank 587 (Top 10.29%) in LeetCode Biweekly Contest 189.',
  },
  {
    icon: BrainCircuit,
    title: 'Data Science, ML & RAG Systems',
    meta: 'FastAPI · pandas · scikit-learn · FAISS · Gemini API',
    detail:
      'Shipped Project FORESIGHT (WAPE-backtested forecasting + 7-page Streamlit suite) and VertexLearn RAG AI Tutor.',
  },
];

export default function Hero() {
  const { personal, availability, links, resume } = portfolioConfig;

  const emailHref = links.email ? `mailto:${links.email}` : '';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 dark:border-purple-400/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
      >
        <div className="h-80 w-[44rem] rounded-full bg-gradient-to-tr from-purple-600/20 via-fuchsia-500/12 to-transparent dark:from-purple-600/35 dark:via-violet-500/20" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs backdrop-blur-sm dark:border-purple-400/20 dark:bg-[#1E1138]/85 dark:text-purple-100">
              {availability.configured ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>{availability.configuredLabel}</span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  <span>{availability.neutralLabel}</span>
                </>
              )}
              <span className="text-zinc-300 dark:text-purple-400/30">|</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-purple-200/75">
                <MapPin className="h-3 w-3" />
                {personal.location}
              </span>
            </div>

            <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-300">
              {personal.name}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white">
              {personal.headline}
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-zinc-700 sm:text-base dark:text-purple-100/90">
              {personal.subheadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-purple-100/75">
              Integrated M.Sc. Mathematics &amp; Computing student at{' '}
              <span className="font-medium text-zinc-900 dark:text-white">
                BIT Mesra (CGPA 8.34/10)
              </span>{' '}
              with 2 internships across Full-Stack Development and Data Science. I build
              production React/Next.js applications, FastAPI &amp; RAG systems, and demand
              forecasting pipelines—backed by 500+ solved DSA problems (LeetCode rating 1906).
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {resume.isAvailable ? (
                <a
                  href={resume.url}
                  download="Arya_Raj_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-purple-400/25 dark:bg-[#1E1138]/85 dark:text-purple-50 dark:hover:bg-[#271649]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50 dark:border-purple-400/25 dark:bg-[#1E1138]/85 dark:text-purple-50 dark:hover:bg-[#271649]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-purple-200 dark:hover:bg-purple-500/15 dark:hover:text-white"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <ProfileLinkButton href={links.github} label="GitHub" icon={Github} />
              <ProfileLinkButton href={links.linkedin} label="LinkedIn" icon={Linkedin} />
              <ProfileLinkButton href={links.leetcode} label="LeetCode" icon={Code2} />
              <ProfileLinkButton href={emailHref} label="Email" icon={Mail} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200/90 bg-white/90 p-5 shadow-sm backdrop-blur-md sm:p-6 dark:border-purple-400/20 dark:bg-[#1E1138]/75">
              <div className="mb-5 flex items-center justify-between border-b border-zinc-200/80 pb-4 dark:border-purple-400/15">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-400/70" />
                  <span className="font-mono text-xs font-medium text-zinc-600 dark:text-purple-200/75">
                    engineer.profile.ts
                  </span>
                </div>
                <span className="rounded-md bg-purple-50 px-2 py-0.5 font-mono text-[11px] font-medium text-purple-700 dark:bg-purple-500/20 dark:text-purple-200">
                  Class of 2027
                </span>
              </div>

              <div className="space-y-4">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-4 transition hover:border-zinc-300 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:hover:border-purple-400/30"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {pillar.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] text-purple-600 dark:text-purple-300">
                            {pillar.meta}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/70">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-zinc-200/80 pt-4 text-center dark:border-purple-400/15">
                <div>
                  <div className="font-mono text-base font-bold text-zinc-900 dark:text-white">
                    1906
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-purple-200/70">LC Rating</div>
                </div>
                <div>
                  <div className="font-mono text-base font-bold text-zinc-900 dark:text-white">
                    500+
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-purple-200/70">DSA Solved</div>
                </div>
                <div>
                  <div className="font-mono text-base font-bold text-zinc-900 dark:text-white">
                    2
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-purple-200/70">Internships</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
