import {
  Activity,
  BarChart3,
  BookOpen,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  Lock,
  MessageSquare,
  Search,
  Server,
  ShieldCheck,
} from 'lucide-react';

function NodeBox({ icon: Icon, label, sub, highlight = false }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left ${
        highlight
          ? 'border-purple-500/40 bg-purple-500/15 text-purple-700 dark:text-purple-200'
          : 'border-zinc-200 bg-white/90 text-zinc-800 dark:border-purple-400/20 dark:bg-[#1E1138]/90 dark:text-purple-100'
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0 opacity-85" />
      <div className="min-w-0">
        <div className="truncate font-mono text-[10px] font-semibold leading-tight">{label}</div>
        {sub && (
          <div className="truncate text-[9px] leading-tight text-zinc-500 dark:text-purple-200/65">
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }) {
  if (type === 'vertexlearn') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-3.5 dark:border-purple-400/20 dark:bg-[#140926]/95">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
            Dual-Service AI Architecture
          </span>
          <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:bg-purple-500/20 dark:text-purple-200">
            MERN + FastAPI
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5 rounded-lg border border-zinc-200/80 bg-white/60 p-2 dark:border-purple-400/15 dark:bg-[#1E1138]/60">
            <div className="font-mono text-[9px] font-medium text-zinc-500 dark:text-purple-200/70">
              CORE LMS SERVICE
            </div>
            <NodeBox icon={BookOpen} label="React + Node/Express" sub="Courses & Cloudinary" />
            <NodeBox icon={Lock} label="JWT + Mongoose" sub="Auth & Progress" />
          </div>

          <div className="space-y-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 p-2">
            <div className="font-mono text-[9px] font-medium text-purple-600 dark:text-purple-300">
              RAG AI MICROSERVICE
            </div>
            <NodeBox icon={Cpu} label="FastAPI + Gemini" sub="Contextual Q&A" highlight />
            <NodeBox icon={Search} label="FAISS Vector Index" sub="Top-k Similarity" highlight />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ecommerce') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-3.5 dark:border-purple-400/20 dark:bg-[#140926]/95">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
            Commerce &amp; Payment Lifecycle
          </span>
          <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:bg-purple-500/20 dark:text-purple-200">
            20+ REST APIs
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <NodeBox icon={ShieldCheck} label="Role Auth" sub="Refresh Rotation" highlight />
          <NodeBox icon={CreditCard} label="Checkout" sub="Razorpay + COD" />
          <NodeBox icon={BarChart3} label="Admin Panel" sub="Sales Analytics" />
        </div>

        <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white/90 px-3 py-1.5 font-mono text-[10px] text-zinc-600 dark:border-purple-400/20 dark:bg-[#1E1138] dark:text-purple-200/80">
          <span>React + Cloudinary</span>
          <span aria-hidden="true">→</span>
          <span>Express + SMTP</span>
          <span aria-hidden="true">→</span>
          <span>MongoDB Atlas</span>
        </div>
      </div>
    );
  }

  if (type === 'devhash') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-3.5 dark:border-purple-400/20 dark:bg-[#140926]/95">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
            Editorial &amp; Publishing Flow
          </span>
          <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:bg-purple-500/20 dark:text-purple-200">
            MERN + Markdown
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-zinc-200 bg-white/90 p-2.5 font-mono text-[10px] text-zinc-600 dark:border-purple-400/20 dark:bg-[#1E1138] dark:text-purple-200/75">
            <div className="mb-1 flex items-center gap-1.5 text-zinc-900 dark:text-purple-100">
              <FileCode2 className="h-3 w-3 text-purple-400" />
              <span className="font-semibold">draft.md</span>
            </div>
            <div># REST API Notes</div>
            <div className="opacity-70">tags: [node, mongo]</div>
          </div>
          <div className="space-y-1.5">
            <NodeBox icon={Lock} label="Draft State" sub="Author-only edit" />
            <NodeBox icon={Server} label="Published Feed" sub="Tag-indexed MongoDB" highlight />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'foresight') {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-3.5 dark:border-purple-400/20 dark:bg-[#140926]/95">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
            Zidio · Demand &amp; Risk Suite
          </span>
          <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:bg-purple-500/20 dark:text-purple-200">
            FastAPI + Streamlit
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white/90 p-2.5 dark:border-purple-400/20 dark:bg-[#1E1138]">
          <svg
            viewBox="0 0 140 48"
            className="h-12 w-32 shrink-0"
            aria-label="Conceptual demand forecast and backtest diagram"
          >
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-zinc-400 dark:text-purple-300/40"
              points="4,36 28,30 52,33 76,22 96,25"
            />
            <polyline
              fill="none"
              stroke="#a855f7"
              strokeWidth="2.2"
              strokeDasharray="4 2"
              points="96,25 116,15 136,11"
            />
            <circle cx="96" cy="25" r="3" fill="#a855f7" />
          </svg>
          <div className="min-w-0 space-y-1">
            <div className="font-mono text-[10px] font-semibold text-zinc-800 dark:text-purple-100">
              WAPE Backtest &amp; PO API
            </div>
            <div className="text-[10px] text-zinc-500 dark:text-purple-200/70">
              7-page Streamlit suite · Render
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <NodeBox icon={Activity} label="Rolling-Origin CV" />
          <NodeBox icon={BarChart3} label="Stockout Risk & PO" highlight />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-3.5 dark:border-purple-400/20 dark:bg-[#140926]/95">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
          Multi-Tenant SaaS · Next.js 15
        </span>
        <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-[9px] text-zinc-700 dark:bg-purple-500/20 dark:text-purple-200">
          Docker + CI/CD
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <NodeBox icon={Server} label="hospitalId Isolation" sub="Access-Control Middleware" />
        <NodeBox icon={Database} label="Redis + MongoDB" sub="Caching & PDF Docs" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <NodeBox icon={MessageSquare} label="Socket.IO Bus" sub="Live Notifications" highlight />
        <NodeBox icon={ShieldCheck} label="Nginx + Actions" sub="Containerized Ops" />
      </div>
    </div>
  );
}
