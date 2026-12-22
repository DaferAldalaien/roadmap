import {
  Layout,
  MonitorSmartphone,
  Server,
  Infinity as InfinityIcon,
  Layers,
  Brain,
  Atom,
  PenTool,
  FileCode,
  Terminal,
  Database,
  Network,
  ArrowRight,
  Clock,
  GitBranch,
  Zap,
} from 'lucide-react';
import type { RoadmapCard } from '@/data/roadmaps';
import { roadmaps } from '@/data/roadmaps';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layout,
  MonitorSmartphone,
  Server,
  Infinity: InfinityIcon,
  Layers,
  Brain,
  Atom,
  PenTool,
  FileCode,
  Terminal,
  Database,
  Network,
};

function levelColor(level: string) {
  if (level === 'Beginner') return 'border-accent/40 bg-accent-dim text-accent-soft';
  if (level === 'Intermediate') return 'border-neutral-600 bg-ink-800 text-neutral-200';
  return 'border-white/20 bg-white/5 text-white';
}

function Card({ r }: { r: RoadmapCard }) {
  const Icon = iconMap[r.icon] ?? Layout;
  const clickable = r.featured;

  return (
    <a
      href={clickable ? '#/frontend-beginner' : undefined}
      className={`group relative rounded-xl border bg-ink-850 p-6 transition-all duration-300 ${
        clickable
          ? 'cursor-pointer border-accent/50 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_20px_48px_-16px_rgba(230,46,45,0.38)]'
          : 'cursor-default border-ink-700 hover:border-ink-600'
      }`}
    >
      {r.featured && (
        <span className="absolute -top-3 left-5 flex items-center gap-1.5 rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
          <Zap className="h-3 w-3 fill-current" />
          Recommended
        </span>
      )}
      <div className="flex items-start justify-between">
        <div
          className={`rounded-lg border p-3 transition-colors ${
            r.featured
              ? 'border-accent/40 bg-accent-dim text-accent'
              : 'border-ink-700 bg-ink-800 text-neutral-300 group-hover:border-accent/40 group-hover:text-accent'
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span className={`rounded-full border px-3 py-1 text-[11px] font-medium ${levelColor(r.level)}`}>
          {r.level}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-extrabold tracking-tight text-white">{r.title}</h3>
      <p className="font-ar mt-2.5 text-sm leading-relaxed text-neutral-400" dir="rtl">
        {r.desc}
      </p>
      <div className="mt-5 flex items-center gap-4 border-t border-ink-700 pt-4 text-xs text-neutral-500">
        <span className="flex items-center gap-1">
          <GitBranch className="h-3.5 w-3.5" />
          {r.nodes} topics
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {r.hours} hours
        </span>
        {clickable && (
          <span className="ml-auto flex items-center gap-1 font-semibold text-accent transition-transform group-hover:translate-x-0.5">
            Start now
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </a>
  );
}

export default function Home() {
  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="brand-grid relative overflow-hidden border-b border-ink-700/80">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% -10%, rgba(230,46,45,0.28), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
          {/* Official ZiLab27 logo mark */}
          <div className="mx-auto inline-flex items-center justify-center overflow-hidden rounded-xl shadow-[0_14px_40px_-12px_rgba(230,46,45,0.55)] ring-1 ring-white/15">
            <img
              src="/zilab27-logo.png"
              alt="ZiLab27 — ZUJ Innovation Lab"
              className="h-14 w-auto sm:h-16"
            />
          </div>

          <h1 className="mx-auto mt-9 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
            Developer Roadmaps,
            <span className="text-accent"> explained in Arabic</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            Free, clear roadmaps from <strong className="font-semibold text-white">ZiLab27</strong>{' '}
            showing you what to learn, in what order, and where to start — with every topic
            explained in Arabic alongside the original English terms.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#/frontend-beginner"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_35px_-10px_rgba(230,46,45,0.7)] transition-all hover:bg-accent-hover hover:shadow-[0_14px_42px_-10px_rgba(230,46,45,0.85)]"
            >
              <Zap className="h-4 w-4 fill-current" />
              Start Frontend Path
            </a>
            <a
              href="#roadmaps"
              className="inline-flex items-center gap-2 rounded-lg border border-ink-600 bg-ink-850 px-7 py-3.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-white/40 hover:text-white"
            >
              Browse all roadmaps
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 sm:gap-6">
            {[
              { n: '12+', t: 'Roadmaps' },
              { n: '250+', t: 'Topics' },
              { n: '100%', t: 'Arabic explanations' },
            ].map((s) => (
              <div
                key={s.t}
                className="rounded-xl border border-ink-700 bg-ink-900/80 px-4 py-4 backdrop-blur-sm"
              >
                <div className="text-2xl font-black italic text-accent sm:text-3xl">{s.n}</div>
                <div className="mt-1 text-[11px] font-medium text-neutral-400">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps grid */}
      <section id="roadmaps" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Learning Paths
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              All roadmaps
            </h2>
          </div>
          <p className="text-sm text-neutral-400">Pick a path and start your journey today</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roadmaps.map((r) => (
            <Card key={r.slug} r={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
