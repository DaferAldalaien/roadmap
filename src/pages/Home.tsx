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
  Sparkles,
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
  if (level === 'Beginner') return 'bg-accent-dim text-accent-soft border-accent/30';
  if (level === 'Intermediate') return 'bg-yellow-950/40 text-yellow-300 border-yellow-500/30';
  return 'bg-pink-950/40 text-pink-300 border-pink-500/30';
}

function Card({ r }: { r: RoadmapCard }) {
  const Icon = iconMap[r.icon] ?? Layout;
  const clickable = r.featured;

  return (
    <a
      href={clickable ? '#/frontend-beginner' : undefined}
      className={`group relative rounded-2xl border border-ink-700 bg-ink-850 p-6 transition-all duration-300 ${
        clickable
          ? 'cursor-pointer hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_20px_50px_-15px_rgba(45,212,168,0.25)]'
          : 'cursor-default hover:border-ink-600'
      }`}
    >
      {r.featured && (
        <span className="absolute -top-3 left-5 flex items-center gap-1 rounded-full border border-accent/40 bg-accent-dim px-3 py-1 text-xs font-bold text-accent-soft">
          <Sparkles className="h-3 w-3" />
          Recommended for beginners
        </span>
      )}
      <div className="flex items-start justify-between">
        <div
          className={`rounded-xl border p-3 transition-colors ${
            r.featured
              ? 'border-accent/30 bg-accent-dim text-accent'
              : 'border-ink-600 bg-ink-800 text-slate-300 group-hover:text-accent'
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs ${levelColor(r.level)}`}>
          {r.level}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-white">{r.title}</h3>
      <p className="font-ar mt-3 text-sm leading-relaxed text-slate-400" dir="rtl">
        {r.desc}
      </p>
      <div className="mt-5 flex items-center gap-4 border-t border-ink-700 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <GitBranch className="h-3.5 w-3.5" />
          {r.nodes} topics
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {r.hours} hours
        </span>
        {clickable && (
          <span className="flex items-center gap-1 text-accent opacity-0 transition-opacity group-hover:opacity-100">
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
      <section className="relative overflow-hidden border-b border-ink-800">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(45,212,168,0.25), transparent)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 text-center sm:pb-32 sm:pt-28">
          <span className="font-ar inline-block rounded-full border border-accent/30 bg-accent-dim/50 px-4 py-1.5 text-sm text-accent-soft" dir="rtl">
            خرائط طريق بالعربية
          </span>
          <h1 className="mx-auto mt-8 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl sm:leading-[1.15]">
            Developer Roadmaps,
            <span className="text-accent"> explained in Arabic</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Free, clear roadmaps that show you what to learn, in what order, and where to start —
            with every topic explained in Arabic alongside the original English terms.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#/frontend-beginner"
              className="group flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 font-bold text-ink-950 shadow-[0_10px_40px_-10px_rgba(45,212,168,0.5)] transition-all hover:shadow-[0_15px_50px_-10px_rgba(45,212,168,0.7)] hover:brightness-110"
            >
              Start the Frontend Roadmap
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#roadmaps"
              className="rounded-xl border border-ink-600 bg-ink-800 px-8 py-3.5 font-bold text-slate-200 transition-colors hover:bg-ink-700"
            >
              Browse all roadmaps
            </a>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 text-center">
            {[
              { n: '12+', t: 'Roadmaps' },
              { n: '250+', t: 'Topics' },
              { n: '100%', t: 'Arabic explanations' },
            ].map((s) => (
              <div key={s.t}>
                <div className="text-3xl font-extrabold text-accent">{s.n}</div>
                <div className="mt-1 text-xs text-slate-500">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps grid */}
      <section id="roadmaps" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">All roadmaps</h2>
          <p className="mt-2 text-sm text-slate-400">Pick a path and start your journey today</p>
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
