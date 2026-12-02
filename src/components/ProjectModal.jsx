import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import ProjectVisual from './ProjectVisual';

function ActionLink({ href, label, icon: Icon, primary = false }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
        primary
          ? 'bg-purple-600 text-white hover:bg-purple-500'
          : 'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-purple-400/25 dark:bg-[#1E1138] dark:text-purple-100 dark:hover:bg-[#2A184C]'
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{label}</span>
    </a>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-purple-400/20 dark:bg-[#170C2D]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-purple-400/15">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-purple-600 dark:text-purple-300">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-purple-200/75">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project walkthrough"
                className="rounded-lg border border-zinc-200 p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-purple-400/20 dark:text-purple-200/75 dark:hover:bg-purple-500/20 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual type={project.visualType} />

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                  Problem &amp; Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-purple-100/90">
                  {project.problemSolved}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/75">
                  {project.walkthrough.overview}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                  <Layers className="h-3.5 w-3.5 text-purple-400" />
                  <span>System &amp; Data Flow Walkthrough</span>
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.walkthrough.dataFlow.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 text-sm text-zinc-700 dark:border-purple-400/15 dark:bg-[#1E1138]/75 dark:text-purple-100/85"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/20 font-mono text-[11px] font-semibold text-purple-600 dark:text-purple-200">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.mainFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                    Architecture Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.architectureHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/75"
                      >
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fuchsia-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-purple-400/25 bg-purple-500/10 p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                  Engineering Focus
                </div>
                <p className="mt-1 text-sm text-zinc-700 dark:text-purple-100/90">
                  {project.walkthrough.engineeringFocus}
                </p>
              </div>

              <div>
                <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-800 dark:border-purple-400/20 dark:bg-[#1E1138] dark:text-purple-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-purple-400/15">
                <div className="flex flex-wrap gap-2.5">
                  <ActionLink
                    href={project.githubUrl || `${portfolioConfig.links.github}?tab=repositories`}
                    label={project.githubUrl ? 'GitHub Repo' : 'GitHub Repositories'}
                    icon={Github}
                  />
                  <ActionLink
                    href={project.liveUrl}
                    label={project.id === 'project-foresight' ? 'Live Dashboard' : 'Live Demo'}
                    icon={ExternalLink}
                    primary
                  />
                  {project.docsUrl && (
                    <ActionLink
                      href={project.docsUrl}
                      label={project.id === 'project-foresight' ? 'API Docs' : 'Backend API'}
                      icon={FileText}
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 dark:text-purple-200/75 dark:hover:bg-purple-500/15"
                >
                  Close Walkthrough
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
