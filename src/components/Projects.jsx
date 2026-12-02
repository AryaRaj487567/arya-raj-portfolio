import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, ExternalLink, FileText, Github } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { projectCategories, projects } from '../data/projects';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisual';
import SectionHeader from './SectionHeader';

function RepoOrDemoButton({ href, label, icon: Icon }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-purple-400/25 dark:bg-[#1E1138] dark:text-purple-100 dark:hover:bg-[#2A184C]"
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{label}</span>
    </a>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.filterGroup === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-purple-400/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Production-oriented systems across Full Stack, AI, and Data."
            description="Select any project to inspect its architecture, problem statement, data flow, and technical implementation."
          />

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="mb-10 flex flex-wrap gap-1.5 md:mb-14"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-purple-500 dark:text-white'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-purple-400/20 dark:bg-[#1E1138]/70 dark:text-purple-200/75 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isHeroSpan = selectedCategory === 'All' && index === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 transition hover:border-zinc-300 hover:shadow-sm dark:border-purple-400/15 dark:bg-[#1E1138]/75 dark:hover:border-purple-400/35 ${
                  isHeroSpan ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8' : ''
                }`}
              >
                <div className={isHeroSpan ? 'lg:col-span-5 lg:flex lg:flex-col lg:justify-between' : ''}>
                  <ProjectVisual type={project.visualType} />

                  {isHeroSpan && (
                    <div className="mt-4 hidden rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 lg:block dark:border-purple-400/15 dark:bg-[#150A28]/80">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-purple-300/75">
                        Problem Being Solved
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/70">
                        {project.problemSolved}
                      </p>
                    </div>
                  )}
                </div>

                <div className={`mt-5 flex flex-1 flex-col ${isHeroSpan ? 'lg:col-span-7 lg:mt-0' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-purple-50 px-2.5 py-1 font-mono text-[11px] font-medium text-purple-700 dark:bg-purple-500/20 dark:text-purple-200">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-purple-300/70">
                        Flagship Build
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-500 dark:text-purple-200/70">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-purple-100/80">
                    {project.shortDescription}
                  </p>

                  {!isHeroSpan && (
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-500 dark:text-purple-200/70">
                      <span className="font-semibold text-zinc-700 dark:text-purple-100">
                        Problem:{' '}
                      </span>
                      {project.problemSolved}
                    </p>
                  )}

                  <ul className="mt-4 space-y-1.5 border-t border-zinc-200/80 pt-4 dark:border-purple-400/15">
                    {project.architectureHighlights.slice(0, isHeroSpan ? 3 : 2).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/70"
                      >
                        <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-purple-400/15 dark:bg-[#150A28]/80 dark:text-purple-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                    <div className="flex flex-wrap gap-2">
                      <RepoOrDemoButton
                        href={project.githubUrl || `${portfolioConfig.links.github}?tab=repositories`}
                        label={project.githubUrl ? 'GitHub' : 'GitHub Profile'}
                        icon={Github}
                      />
                      <RepoOrDemoButton
                        href={project.liveUrl}
                        label={project.id === 'project-foresight' ? 'Live Dashboard' : 'Live Demo'}
                        icon={ExternalLink}
                      />
                      {project.docsUrl && (
                        <RepoOrDemoButton
                          href={project.docsUrl}
                          label={project.id === 'project-foresight' ? 'API Docs' : 'Backend API'}
                          icon={FileText}
                        />
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-purple-500 dark:text-white dark:hover:bg-purple-400"
                    >
                      <span>Project Walkthrough</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
