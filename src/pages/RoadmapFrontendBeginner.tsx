import { useMemo, useState } from 'react';
import { ArrowLeft, Clock, ExternalLink, Play, Rocket, X, Zap } from 'lucide-react';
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
    accent: 'border-l-accent text-accent',
    blue: 'border-l-blue-400 text-blue-300',
    orange: 'border-l-orange-400 text-orange-300',
    pink: 'border-l-pink-400 text-pink-300',
    violet: 'border-l-violet-400 text-violet-300',
    cyan: 'border-l-cyan-400 text-cyan-300',
    yellow: 'border-l-yellow-400 text-yellow-300',
    red: 'border-l-accent text-accent-soft',
  };
  return map[c];
}

function edgeColor(c: RoadmapNode['color']) {
  const map: Record<RoadmapNode['color'], string> = {
    accent: '#E62E2D',
    blue: '#60a5fa',
    orange: '#fb923c',
    pink: '#f472b6',
    violet: '#a78bfa',
    cyan: '#22d3ee',
    yellow: '#facc15',
    red: '#E62E2D',
  };
  return map[c];
}

function NodeCard({
  node,
  onOpen,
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
        className={`group relative flex h-full cursor-pointer items-center gap-3 rounded-xl border border-ink-700 border-l-[3px] bg-ink-850 px-4 py-3 transition-all duration-200 hover:border-ink-600 hover:bg-ink-800 hover:shadow-[0_12px_30px_-12px_rgba(230,46,45,0.3)] ${colorClasses(
          node.color
        )}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-extrabold tracking-tight text-white">
              {node.label}
            </span>
            <span className="font-ar shrink-0 text-[11px] text-neutral-400" dir="rtl">
              {node.labelAr}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-neutral-500">
            {node.subTopics.length} subtopics · {node.resources.length}{' '}
            {node.resources.length === 1 ? 'course' : 'courses'}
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
            strokeOpacity={0.55}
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
  onClose,
}: {
  node: RoadmapNode;
  done: boolean;
  onClose: () => void;
  onToggleDone: () => void;
}) {
  const kindMeta = {
    bullet: {
      icon: Zap,
      badge: 'Short · AI Era',
      badgeClass: 'border-white/20 bg-white/10 text-white',
      iconClass: 'text-white',
    },
    course: {
      icon: Play,
      badge: 'Traditional · Full',
      badgeClass: 'border-accent/40 bg-accent-dim text-accent-soft',
      iconClass: 'text-accent',
    },
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <aside className="animate-drawer-in absolute bottom-0 left-0 top-0 w-full max-w-lg overflow-y-auto border-r border-ink-700 bg-ink-900 shadow-2xl">
        <div className="h-[3px] w-full bg-accent" />
        <div className="sticky top-0 flex items-center justify-between border-b border-ink-700 bg-ink-900/95 px-6 py-4 backdrop-blur">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight text-white">{node.label}</h3>
            <p className="font-ar text-xs text-neutral-400" dir="rtl">
              {node.labelAr}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-ink-700 bg-ink-850 p-2 text-neutral-400 transition-colors hover:border-accent/50 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 px-6 py-6">
          <p className="font-ar text-sm leading-relaxed text-neutral-300">{node.desc}</p>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
              <Clock className="h-4 w-4 text-accent" />
              What you'll learn
              <span className="font-ar text-xs font-normal text-neutral-500">ماذا ستتعلم</span>
            </h4>
            <ul className="space-y-2">
              {node.subTopics.map((s) => (
                <li
                  key={s.id}
                  className="rounded-lg border border-ink-700 bg-ink-850 px-4 py-3 transition-colors hover:border-ink-600"
                >
                  <div className="text-sm font-semibold text-neutral-100">{s.title}</div>
                  <p className="font-ar mt-1 text-xs leading-relaxed text-neutral-400" dir="rtl">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
              <Rocket className="h-4 w-4 text-accent" />
              Courses
              <span className="font-ar text-xs font-normal text-neutral-500">الدورات</span>
            </h4>
            <ul className="space-y-2.5">
              {node.resources.map((r) => {
                const meta = kindMeta[r.kind];
                const Icon = meta.icon;
                return (
                  <li key={`${r.kind}-${r.url}`}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg border border-ink-700 bg-ink-850 px-4 py-3 transition-all hover:border-accent/60 hover:bg-ink-800"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon className={`h-4 w-4 shrink-0 ${meta.iconClass}`} />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-neutral-100">
                            {r.title}
                          </div>
                          <span
                            className={`mt-1 inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold ${meta.badgeClass}`}
                          >
                            {meta.badge}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-neutral-500 transition-colors group-hover:text-accent" />
                    </a>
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

  return (
    <div className="animate-fade-up">
      {/* header */}
      <section className="brand-grid relative overflow-hidden border-b border-ink-700/80">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 60% at 50% -10%, rgba(230,46,45,0.28), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-12 pt-14 text-center">
          <button
            type="button"
            onClick={() => (window.location.hash = '')}
            className="mx-auto mb-6 flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all roadmaps
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-md">
            <Zap className="h-3 w-3 fill-current" />
            Frontend Beginner Roadmap
          </span>
          <h1 className="mt-6 text-4xl font-black italic tracking-tight text-white sm:text-5xl">
            Frontend
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Eight steps in the right order: start at HTML and follow the map down to Vitest. Click
            any step for details —{' '}
            <span className="font-ar text-neutral-300" dir="rtl">
              ثماني خطوات بالترتيب الصحيح، اضغط على أي خطوة للتفاصيل
            </span>
          </p>
        </div>
      </section>

      {/* graph */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <Graph onOpen={setOpen} isDone={isDone} toggle={toggle} />
      </section>

      {/* Role and Output Summary in Arabic */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-6">
        <div className="rounded-xl border border-ink-700 border-t-[3px] border-t-accent bg-ink-850 p-6 sm:p-8">
          <h2 className="mb-3 text-right text-xl font-bold text-white" dir="rtl">
            دور مطور الواجهات الأمامية (Frontend Developer) ومخرجات التعلم
          </h2>
          <p
            className="mb-4 text-right text-sm leading-relaxed text-neutral-300 sm:text-base"
            dir="rtl"
          >
            تتمثل الدور الرئيسي لمطور الواجهات الأمامية في تحويل التصاميم والأفكار إلى واجهات مستخدم
            تفاعلية، سريعة، وسهلة الاستخدام باستخدام أحدث التقنيات مثل HTML و CSS و JavaScript
            ومكتبة React.
          </p>
          <h3 className="mb-2 text-right text-lg font-semibold text-accent" dir="rtl">
            المخرجات النهائية للمسار:
          </h3>
          <ul className="space-y-2 text-right text-sm text-neutral-300 sm:text-base" dir="rtl">
            <li className="flex items-start justify-end gap-2">
              <span>بناء مواقع وتطبيقات ويب تفاعلية ومتجاوبة بالكامل مع جميع الشاشات.</span>
              <span className="font-bold text-accent">•</span>
            </li>
            <li className="flex items-start justify-end gap-2">
              <span>
                القدرة على إدارة حالة التطبيق (State Management) والتعامل مع واجهات البرمجة (APIs).
              </span>
              <span className="font-bold text-accent">•</span>
            </li>
            <li className="flex items-start justify-end gap-2">
              <span>
                كتابة كود نظيف، منظم، وقابل للاختبار والصيانة باستخدام أدوات المطورين الحديثة (Git,
                Vitest).
              </span>
              <span className="font-bold text-accent">•</span>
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
