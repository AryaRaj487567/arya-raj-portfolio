import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, RefreshCw, ShieldCheck, Trophy } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { codingStats } from '../data/codingStats';
import SectionHeader from './SectionHeader';

export default function CodingProfiles() {
  const { links, codingHandles } = portfolioConfig;
  const [liveCf, setLiveCf] = useState(null);
  const [cfStatus, setCfStatus] = useState('idle'); // idle | loading | ready | error

  const fetchCodeforces = async (handle) => {
    if (!handle) return;
    setCfStatus('loading');
    try {
      const response = await fetch(
        `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`
      );
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      if (data.status === 'OK' && data.result?.[0]) {
        setLiveCf(data.result[0]);
        setCfStatus('ready');
      } else {
        setCfStatus('error');
      }
    } catch {
      setCfStatus('error');
    }
  };

  useEffect(() => {
    if (codingHandles.codeforces) {
      fetchCodeforces(codingHandles.codeforces);
    }
  }, [codingHandles.codeforces]);

  return (
    <section
      id="coding"
      className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-purple-400/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="05"
            eyebrow="Coding & Problem Solving"
            title="Consistent algorithmic practice and competitive programming."
            description="Practicing Data Structures and Algorithms in C++ across LeetCode, Codeforces, and CodeChef."
          />

          <div className="mb-10 inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-600 sm:self-auto md:mb-14 dark:border-purple-400/20 dark:bg-[#1E1138] dark:text-purple-200/80">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              {cfStatus === 'ready' && liveCf?.rating
                ? `Live CF Sync (${liveCf.handle})`
                : codingStats.snapshotLabel}
            </span>
            {codingHandles.codeforces && (
              <button
                type="button"
                onClick={() => fetchCodeforces(codingHandles.codeforces)}
                aria-label="Refresh Codeforces statistics"
                className="ml-1 rounded p-0.5 text-zinc-500 transition hover:text-zinc-900 dark:text-purple-200/70 dark:hover:text-white"
              >
                <RefreshCw
                  className={`h-3 w-3 ${cfStatus === 'loading' ? 'animate-spin' : ''}`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Verified Highlight Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {codingStats.highlights.map((item, idx) => {
            const displayMetric =
              item.id === 'codeforces-rating' && cfStatus === 'ready' && liveCf?.rating
                ? String(liveCf.rating)
                : item.metric;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-zinc-200/90 bg-white p-5 transition hover:border-zinc-300 dark:border-purple-400/15 dark:bg-[#1E1138]/75 dark:hover:border-purple-400/35"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-purple-600 dark:text-purple-300">
                    {item.platform}
                  </span>
                  {item.id === 'leetcode-contest' ? (
                    <Trophy className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Code2 className="h-4 w-4 text-zinc-400 dark:text-purple-300/60" />
                  )}
                </div>

                <div className="mt-3 font-mono text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                  {displayMetric}
                </div>
                <div className="mt-1 text-sm font-semibold text-zinc-800 dark:text-purple-100">
                  {item.label}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-purple-100/70">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Platform Profile Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {codingStats.platforms.map((platform) => {
            const url = links[platform.linkKey] || '';
            const liveCfDisplay =
              platform.id === 'codeforces' && cfStatus === 'ready' && liveCf?.rating
                ? `Rating: ${liveCf.rating}${liveCf.rank ? ` (${liveCf.rank})` : ''}`
                : platform.stat;

            return (
              <div
                key={platform.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/60"
              >
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {platform.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs font-medium text-purple-600 dark:text-purple-300">
                    {liveCfDisplay}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-purple-200/65">
                    {platform.subStat}
                  </p>
                </div>

                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-purple-400/25 dark:bg-[#150A28] dark:text-purple-100 dark:hover:bg-[#2A184C]"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex shrink-0 cursor-not-allowed items-center rounded-lg border border-dashed border-zinc-300 px-3 py-1.5 font-mono text-[11px] text-zinc-500 dark:border-purple-400/20 dark:text-purple-200/50"
                  >
                    URL Pending
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
