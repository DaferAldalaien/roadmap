import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Clock, Play, BookOpen, Rocket, X } from 'lucide-react';
import { frontendBeginnerNodes, frontendBeginnerEdges, type RoadmapNode } from '@/data/frontendBeginner';
import { useProgress } from '@/hooks/useProgress';

/* single-column vertical graph layout */
const NODE_W = 260;
const NODE_H = 74;
const ROW_GAP = 64;
const TOP_PAD = 24;

const posById = new Map<string, { x: number; y: number }>();
frontendBeginnerNodes.forEach((n) => {
  posById.set(n.id, {
    x: 0,
    y: TOP_PAD + n.row * (NODE_H + ROW_GAP),
  });
});

function colorClasses(c: RoadmapNode['color']) {
  const map: Record<RoadmapNode['color'], string> = {
    accent: 'border-accent text-accent',
    blue: 'border-blue-400 text-blue-300',
    orange: 'border-orange-400 text-orange-300',
    pink: 'border-pink-400 text-pink-300',
    violet: 'border-violet-400 text-violet-300',
    cyan: 'border-cyan-400 text-cyan-300',
    yellow: 'border-yellow-400 text-yellow-300',
    red: 'border-red-400 text-red-300',
  };
  return map[c];
}

function edgeColor(c: RoadmapNode['color']) {
  const map: Record<RoadmapNode['color'], string> = {
    accent: '#2dd4a8',
    blue: '#60a5fa',
    orange: '#fb923c',
    pink: '#f472b6',
    violet: '#a78bfa',
    cyan: '#22d3ee',
    yellow: '#facc15',
    red: '#f87171',
  };
  return map[c];
}

function NodeCard({
  node,
  done,
  onOpen,
  onToggleDone,
}: {
  node: RoadmapNode;
  done: boolean;
  onOpen: () => void;
  onToggleDone: () => void;
}) {
  const pos = posById.get(node.id)!;

  return (
    <div
      className="absolute"
      style={{ top: pos.y, left: pos.x, width: NODE_W, height: NODE_H }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => e.key === 'Enter' && onOpen()}
        className={`group relative flex h-full cursor-pointer items-center gap-3 rounded-xl border border-ink-700 border-l-2 bg-ink-850 px-4 py-3 transition-all duration-200 hover:bg-ink-800 hover:shadow-lg ${colorClasses(
          node.color
        )}`}
      >
        <button
          type="button"
          aria-label={done ? 'Mark as not done' : 'Mark as done'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleDone();
          }}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
            done
              ? 'border-accent bg-accent text-ink-950'
              : 'border-ink-600 bg-transparent hover:border-accent'
          }`}
        >
          {done && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className={`text-sm font-bold ${done ? 'text-slate-400 line-through' : 'text-white'}`}>
              {node.label}
            </span>
            <span className="font-ar shrink-0 text-[11px] text-slate-500" dir="rtl">
              {node.labelAr}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            {node.subTopics.length} subtopics
          </p>
        </div>
      </div>
    </div>
  );
}

function Graph({
  onOpen,
  isDone,
  toggle,
}: {
  onOpen: (n: RoadmapNode) => void;
  isDone: (id: string) => boolean;
  toggle: (id: string) => void;
}) {
  const graphW = NODE_W;
  const graphH = TOP_PAD + frontendBeginnerNodes.length * (NODE_H + ROW_GAP) - ROW_GAP;

  const edges = useMemo(
    () =>
      frontendBeginnerEdges.map((e) => {
        const from = posById.get(e.from)!;
        const to = posById.get(e.to)!;
        const y1 = from.y + NODE_H;
        const y2 = to.y;
        const midY = (y1 + y2) / 2;
        const x = graphW / 2;
        return {
          d: `M ${x} ${y1} C ${x} ${midY}, ${x} ${midY}, ${x} ${y2}`,
          color: edgeColor(frontendBeginnerNodes.find((n) => n.id === e.from)!.color),
        };
      }),
    []
  );

  return (
    <div
      className="relative mx-auto"
      style={{ width: '100%', maxWidth: graphW + 40, height: graphH + 40 }}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${graphW} ${graphH + 40}`}
        fill="none"
      >
        {edges.map((e, i) => (
          <path
            key={i}
            d={e.d}
            stroke={e.color}
            strokeWidth={2}
            strokeOpacity={0.5}
            className="edge-line"
          />
        ))}
      </svg>
      {frontendBeginnerNodes.map((n) => (
        <NodeCard
          key={n.id}
          node={n}
          done={isDone(n.id)}
          onOpen={() => onOpen(n)}
          onToggleDone={() => toggle(n.id)}
        />
      ))}
    </div>
  );
}

function Drawer({
  node,
  done,
  onClose,
  onToggleDone,
}: {
  node: RoadmapNode;
  done: boolean;
  onClose: () => void;
  onToggleDone: () => void;
}) {
  const typeIcon = { video: Play, read: BookOpen, practice: Rocket };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <aside className="animate-drawer-in absolute bottom-0 left-0 top-0 w-full max-w-lg overflow-y-auto border-r border-ink-700 bg-ink-900 shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-ink-800 bg-ink-900/95 px-6 py-4 backdrop-blur">
          <div>
            <h3 className="text-lg font-bold text-white">{node.label}</h3>
            <p className="font-ar text-xs text-slate-500" dir="rtl">
              {node.labelAr}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-ink-700 p-2 text-slate-400 transition-colors hover:bg-ink-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 px-6 py-6">
          <p className="font-ar text-sm leading-relaxed text-slate-300">{node.desc}</p>

          <button
            type="button"
            onClick={onToggleDone}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold transition-all ${
              done
                ? 'border border-accent/40 bg-accent-dim text-accent-soft'
                : 'bg-accent text-ink-950 hover:brightness-110'
            }`}
          >
            <Check className={`h-4 w-4 ${done ? '' : 'opacity-50'}`} />
            {done ? 'Completed — great job!' : 'Mark as complete'}
          </button>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
              <Clock className="h-4 w-4 text-accent" />
              What you'll learn
              <span className="font-ar text-xs font-normal text-slate-500">ماذا ستتعلم</span>
            </h4>
            <ul className="space-y-2">
              {node.subTopics.map((s) => (
                <li
                  key={s.id}
                  className="rounded-lg border border-ink-800 bg-ink-850 px-4 py-3 transition-colors hover:border-ink-700"
                >
                  <div className="text-sm font-medium text-slate-100">{s.title}</div>
                  <p className="font-ar mt-1 text-xs leading-relaxed text-slate-500" dir="rtl">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
              <Rocket className="h-4 w-4 text-accent" />
              Suggested resources
            </h4>
            <ul className="space-y-2">
              {node.resources.map((r) => {
                const Icon = typeIcon[r.type];
                return (
                  <li
                    key={r.title}
                    className="group flex cursor-pointer items-center justify-between rounded-lg border border-ink-800 bg-ink-850 px-4 py-3 transition-colors hover:border-accent/40"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-accent" />
                      <span className="text-sm text-slate-100">{r.title}</span>
                    </div>
                    <ArrowLeft className="h-3.5 w-3.5 text-slate-600 transition-transform group-hover:-translate-x-1" />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function RoadmapFrontendBeginner() {
  const { isDone, toggle } = useProgress();
  const [open, setOpen] = useState<RoadmapNode | null>(null);
  const doneCount = frontendBeginnerNodes.filter((n) => isDone(n.id)).length;
  const pct = Math.round((doneCount / frontendBeginnerNodes.length) * 100);

  return (
    <div className="animate-fade-up">
      {/* header */}
      <section className="relative overflow-hidden border-b border-ink-800">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 50% 60% at 50% -10%, rgba(45,212,168,0.25), transparent)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-12 pt-14 text-center">
          <button
            type="button"
            onClick={() => (window.location.hash = '')}
            className="mx-auto mb-6 flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all roadmaps
          </button>
          <span className="inline-block rounded-full border border-accent/30 bg-accent-dim/50 px-4 py-1.5 text-xs font-medium tracking-wider text-accent-soft">
            FRONTEND BEGINNER ROADMAP
          </span>
          <h1 className="mt-6 text-3xl font-extrabold text-white sm:text-5xl">
            Frontend
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Eight steps in the right order: start at HTML and follow the map down to Vitest. Click
            any step for details, and check it off to track your progress —{' '}
            <span className="font-ar" dir="rtl">
              ثماني خطوات بالترتيب الصحيح، علّم على كل خطوة لتتبع تقدمك
            </span>
          </p>

          {/* progress */}
          <div className="mx-auto mt-8 max-w-md">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>Your progress</span>
              <span className="font-bold text-accent">{pct}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-ink-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {doneCount} of {frontendBeginnerNodes.length} topics completed
            </p>
          </div>
        </div>
      </section>

      {/* graph */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <Graph onOpen={setOpen} isDone={isDone} toggle={toggle} />
      </section>

      {/* Role and Output Summary in Arabic */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-6">
        <div className="rounded-2xl border border-ink-800 bg-ink-900/80 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-3 text-right" dir="rtl">
            دور مطور الواجهات الأمامية (Frontend Developer) ومخرجات التعلم
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-right mb-4" dir="rtl">
            تتمثل الدور الرئيسي لمطور الواجهات الأمامية في تحويل التصاميم والأفكار إلى واجهات مستخدم تفاعلية، سريعة، وسهلة الاستخدام باستخدام أحدث التقنيات مثل HTML و CSS و JavaScript ومكتبة React.
          </p>
          <h3 className="text-lg font-semibold text-accent mb-2 text-right" dir="rtl">
            المخرجات النهائية للمسار:
          </h3>
          <ul className="space-y-2 text-slate-300 text-sm sm:text-base text-right" dir="rtl">
            <li className="flex items-start justify-end gap-2">
              <span>بناء مواقع وتطبيقات ويب تفاعلية ومتجاوبة بالكامل مع جميع الشاشات.</span>
              <span className="text-accent font-bold">•</span>
            </li>
            <li className="flex items-start justify-end gap-2">
              <span>القدرة على إدارة حالة التطبيق (State Management) والتعامل مع واجهات البرمجة (APIs).</span>
              <span className="text-accent font-bold">•</span>
            </li>
            <li className="flex items-start justify-end gap-2">
              <span>كتابة كود نظيف، منظم، وقابل للاختبار والصيانة باستخدام أدوات المطورين الحديثة (Git, Vitest).</span>
              <span className="text-accent font-bold">•</span>
            </li>
          </ul>
        </div>
      </section>

      {open && (
        <Drawer
          node={open}
          done={isDone(open.id)}
          onClose={() => setOpen(null)}
          onToggleDone={() => toggle(open.id)}
        />
      )}
    </div>
  );
}
