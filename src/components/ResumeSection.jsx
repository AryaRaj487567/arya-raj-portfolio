import { motion } from 'framer-motion';
import { Clock, Download, FileText, Info } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import SectionHeader from './SectionHeader';

export default function ResumeSection() {
  const { personal, resume } = portfolioConfig;

  return (
    <section
      id="resume"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-20 sm:py-24 dark:border-purple-400/15 dark:bg-[#190D2E]/55"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Resume"
          title="Recruiter-ready summary & downloadable PDF."
          description="Structured overview of education, internships, technical stack, and core builds, with a configurable PDF download slot."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8 dark:border-purple-400/15 dark:bg-[#1E1138]/80">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-5 dark:border-purple-400/15">
              <div>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                  {personal.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-zinc-600 dark:text-purple-200/75">
                  {personal.degree} · BIT Mesra ({personal.duration})
                </p>
              </div>
              <span className="rounded-md bg-purple-50 px-2.5 py-1 font-mono text-xs font-semibold text-purple-700 dark:bg-purple-500/20 dark:text-purple-200">
                CGPA: {personal.cgpa}
              </span>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                  Core Technical Stack
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700 dark:text-purple-100/85">
                  <li>
                    <span className="font-semibold">Languages:</span> Python, C++, C, JavaScript,
                    TypeScript, Java, SQL
                  </li>
                  <li>
                    <span className="font-semibold">Full Stack:</span> React.js, Next.js 15,
                    Node.js, Express.js, FastAPI, Socket.IO
                  </li>
                  <li>
                    <span className="font-semibold">Data &amp; Cloud:</span> MongoDB, Redis, FAISS,
                    Docker, Nginx, GitHub Actions, Render, Vercel
                  </li>
                  <li>
                    <span className="font-semibold">ML &amp; AI:</span> pandas, scikit-learn,
                    Streamlit, RAG, Embeddings, Gemini API
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                  Internships, Builds &amp; DSA
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700 dark:text-purple-100/85">
                  <li>
                    <span className="font-semibold">Internmo Pvt. Ltd.:</span> MedCore HMS (Next.js
                    15, Docker, Redis, Socket.IO)
                  </li>
                  <li>
                    <span className="font-semibold">Zidio Development:</span> Project FORESIGHT
                    (WAPE backtesting, FastAPI, Streamlit)
                  </li>
                  <li>
                    <span className="font-semibold">Core Projects:</span> VertexLearn AI (RAG
                    LMS), Enterprise E-Commerce, DevHash
                  </li>
                  <li>
                    <span className="font-semibold">Problem Solving:</span> LeetCode Rating 1906,
                    500+ Solved, Biweekly 189 Rank 587
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 lg:col-span-4 dark:border-purple-400/15 dark:bg-[#1E1138]/80">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-purple-600 dark:border-purple-400/20 dark:bg-purple-500/15 dark:text-purple-300">
                <FileText className="h-5 w-5" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                Resume PDF
              </h3>

              <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-purple-200/70">
                <Clock className="h-3.5 w-3.5" />
                <span>Last updated: {resume.lastUpdated}</span>
              </div>

              {resume.isAvailable ? (
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/75">
                  Download the latest formatted PDF copy of my resume for offline review and ATS
                  screening.
                </p>
              ) : (
                <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Info className="h-3.5 w-3.5 shrink-0" />
                    <span>PDF Placeholder Active</span>
                  </div>
                  <p className="mt-1.5 opacity-90">
                    Place your PDF at <code className="font-mono">public/resume.pdf</code> and set{' '}
                    <code className="font-mono">VITE_RESUME_AVAILABLE=true</code> to enable
                    instant downloads.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6">
              {resume.isAvailable ? (
                <a
                  href={resume.url}
                  download="Arya_Raj_Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-500 dark:border-purple-400/20 dark:bg-[#150A28]/70 dark:text-purple-200/60"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume PDF Pending Upload</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
