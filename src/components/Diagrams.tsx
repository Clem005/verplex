import {
  ArrowRight,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  RefreshCw,
  User,
  Users,
  Briefcase,
  Calculator,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';
import { phases } from '../content';

/** The 4D framework: Diagnose, Design, Deploy, Develop, looping back. */
export function FourDDiagram() {
  return (
    <figure aria-label="The 4D framework: Diagnose, Design, Deploy, Develop">
      <ol className="grid gap-4 md:grid-cols-4">
        {phases.map((p, i) => (
          <li key={p.key} className="relative">
            <div className="card h-full p-6">
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <p.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <span className="text-sm font-medium text-neutral-600">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm font-medium text-brand-light">{p.service}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{p.summary}</p>
            </div>
            {i < phases.length - 1 && (
              <span className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black text-neutral-400 md:flex">
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 flex items-center justify-center gap-2 text-sm text-neutral-500">
        <RefreshCw className="h-4 w-4 text-fix" />
        Develop feeds the next Diagnose, so the system keeps improving every month.
      </figcaption>
    </figure>
  );
}

type Node = { icon: LucideIcon; label: string };

const beforeNodes: Node[] = [
  { icon: FileSpreadsheet, label: 'Spreadsheets' },
  { icon: Mail, label: 'Email threads' },
  { icon: MessageCircle, label: 'WhatsApp groups' },
  { icon: Users, label: 'Your team' },
  { icon: Briefcase, label: 'Your clients' },
  { icon: Calculator, label: 'Accounting' },
];

function Hub({
  nodes,
  center,
  tone,
}: {
  nodes: Node[];
  center: { icon: LucideIcon; label: string; sub: string };
  tone: 'leak' | 'fix';
}) {
  const color = tone === 'leak' ? '#ef4444' : '#22c55e';
  // Positions around a circle, as percentages of the box.
  const pts = nodes.map((_, i) => {
    const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38 };
  });
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        {pts.map((p, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={p.x}
            y2={p.y}
            stroke={color}
            strokeOpacity={tone === 'leak' ? 0.55 : 0.6}
            strokeWidth="0.4"
            strokeDasharray={tone === 'leak' ? '1.5 1.2' : undefined}
          />
        ))}
        {tone === 'leak' &&
          pts.map((p, i) => {
            const q = pts[(i + 2) % pts.length];
            return (
              <line key={`x${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={color} strokeOpacity="0.25" strokeWidth="0.3" strokeDasharray="1 1.4" />
            );
          })}
      </svg>
      {nodes.map((n, i) => (
        <div
          key={n.label}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface-raised text-neutral-300 sm:h-12 sm:w-12">
            <n.icon className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <span className="whitespace-nowrap text-[0.7rem] text-neutral-400 sm:text-xs">{n.label}</span>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <span
          className="flex h-16 w-16 items-center justify-center rounded-2xl border bg-black sm:h-20 sm:w-20"
          style={{ borderColor: color, boxShadow: `0 0 40px ${color}55` }}
        >
          <center.icon className="h-7 w-7 sm:h-8 sm:w-8" style={{ color }} strokeWidth={1.6} />
        </span>
        <span className="mt-2 flex flex-col rounded-md bg-surface/90 px-2 py-0.5">
          <span className="text-sm font-semibold text-white">{center.label}</span>
          <span className="text-xs text-neutral-500">{center.sub}</span>
        </span>
      </div>
    </div>
  );
}

/** Before and after: everything runs through the owner, versus one platform. */
export function BeforeAfterDiagram() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-leak">
          <span className="h-2 w-2 rounded-full bg-leak" /> Before
        </div>
        <h3 className="mt-2 text-xl font-semibold text-white">Everything comes back to you</h3>
        <p className="mt-2 text-sm text-neutral-400">
          Work lives in six places. Your team asks you where things stand. Every new client adds more admin.
        </p>
        <div className="mt-6">
          <Hub nodes={beforeNodes} center={{ icon: User, label: 'You', sub: 'the bottleneck' }} tone="leak" />
        </div>
      </div>
      <div className="card p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-fix">
          <span className="h-2 w-2 rounded-full bg-fix" /> After
        </div>
        <h3 className="mt-2 text-xl font-semibold text-white">One place where work gets done</h3>
        <p className="mt-2 text-sm text-neutral-400">
          Every task has an owner. Clients see their own status. You check one screen instead of asking around.
        </p>
        <div className="mt-6">
          <Hub
            nodes={beforeNodes}
            center={{ icon: LayoutDashboard, label: 'Your platform', sub: 'one source of truth' }}
            tone="fix"
          />
        </div>
      </div>
    </div>
  );
}
