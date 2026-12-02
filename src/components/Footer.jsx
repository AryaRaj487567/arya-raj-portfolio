import { ArrowUpRight, Code2, Github, Linkedin, Mail, Phone, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

function FooterLink({ href, label, icon: Icon }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={`${label} URL pending configuration`}
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-zinc-300 px-2.5 py-1.5 font-mono text-[11px] text-zinc-500 dark:border-purple-400/20 dark:text-purple-200/50"
      >
        <Icon className="h-3.5 w-3.5" />
        <span>{label}</span>
        <span className="opacity-70">· Pending</span>
      </span>
    );
  }

  const isExternal = href.startsWith('http');
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-purple-400/20 dark:bg-[#1E1138] dark:text-purple-100 dark:hover:border-purple-400/40 dark:hover:bg-[#2A184C] dark:hover:text-white"
    >
      <Icon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
      <span>{label}</span>
      {isExternal && <ArrowUpRight className="h-3 w-3 opacity-60" />}
    </a>
  );
}

export default function Footer() {
  const { personal, links } = portfolioConfig;

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-12 dark:border-purple-400/15 dark:bg-[#10061E]/90">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-200/80 pb-8 md:flex-row md:items-center dark:border-purple-400/15">
          <div>
            <div className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              {personal.name}
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-purple-200/70">
              {personal.degree} · BIT Mesra · {personal.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <FooterLink
              href={links.email ? `mailto:${links.email}` : ''}
              label={links.email || 'Email'}
              icon={Mail}
            />
            <FooterLink
              href={links.phone ? `tel:${links.phone.replace(/\s+/g, '')}` : ''}
              label={links.phone || 'Phone'}
              icon={Phone}
            />
            <FooterLink href={links.github} label="GitHub" icon={Github} />
            <FooterLink href={links.linkedin} label="LinkedIn" icon={Linkedin} />
            <FooterLink href={links.leetcode} label="LeetCode" icon={Code2} />
            <FooterLink href={links.codeforces} label="Codeforces" icon={Terminal} />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-zinc-500 dark:text-purple-200/65">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion.
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600 dark:text-purple-200/75"
          >
            <a href="#about" className="transition hover:text-zinc-950 dark:hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-zinc-950 dark:hover:text-white">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-zinc-950 dark:hover:text-white">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-zinc-950 dark:hover:text-white">
              Experience
            </a>
            <a href="#coding" className="transition hover:text-zinc-950 dark:hover:text-white">
              Coding
            </a>
            <a href="#resume" className="transition hover:text-zinc-950 dark:hover:text-white">
              Resume
            </a>
            <a href="#contact" className="transition hover:text-zinc-950 dark:hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
