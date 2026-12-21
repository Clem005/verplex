import {
  CheckCircle2,
  Circle,
  Clock,
  FileUp,
  LayoutDashboard,
  MessageCircle,
  RefreshCw,
  Search,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { ScrollTilt } from './Motion';

// Illustrative screens of the kind of platform Verplex builds.
// Swap for real screenshots of the demo platform when it is ready.

function Frame({ dark, title, icon: Icon, children }: { dark?: boolean; title: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <div
      className={`flex aspect-[16/11] w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:w-[400px] ${
        dark ? 'border-white/10 bg-[#0f1012] text-neutral-200' : 'border-white/20 bg-[#f4f5f7] text-neutral-800'
      }`}
    >
      <div className={`flex items-center gap-2 border-b px-4 py-2.5 ${dark ? 'border-white/10' : 'border-black/10 bg-white'}`}>
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </span>
        <Icon className="ml-2 h-3.5 w-3.5 opacity-60" />
        <span className="text-[11px] font-semibold sm:text-xs">{title}</span>
        <Search className="ml-auto h-3.5 w-3.5 opacity-40" />
      </div>
      <div className="flex-1 p-3 text-[10px] sm:p-4 sm:text-[11px]">{children}</div>
    </div>
  );
}

function OpsDashboard() {
  const bars = [40, 55, 48, 70, 62, 85, 78];
  return (
    <Frame dark title="Operations overview" icon={LayoutDashboard}>
      <div className="grid grid-cols-3 gap-2">
        {[
          ['Open jobs', '48', 'text-white'],
          ['Waiting on client', '6', 'text-amber-400'],
          ['Done this week', '31', 'text-fix'],
        ].map(([l, v, c]) => (
          <div key={l} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <p className="opacity-50">{l}</p>
            <p className={`mt-1 text-lg font-semibold sm:text-xl ${c}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] p-2">
        <p className="opacity-50">Jobs completed per day</p>
        <div className="mt-2 flex h-16 items-end gap-2 sm:h-24">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/40 to-brand" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ClientPortal() {
  const items: [string, boolean][] = [
    ['Signed quote', true],
    ['Site access form', true],
    ['Proof of payment', false],
    ['Compliance certificate', false],
  ];
  return (
    <Frame title="Client portal" icon={Users}>
      <p className="text-sm font-semibold sm:text-base">Welcome back, Thandi</p>
      <p className="opacity-60">Project: Unit 4 fit-out · 2 documents needed</p>
      <div className="mt-3 space-y-1.5">
        {items.map(([t, done]) => (
          <div key={t} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-sm">
            {done ? <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> : <Circle className="h-3.5 w-3.5 text-neutral-400" />}
            <span className={done ? 'opacity-60' : 'font-medium'}>{t}</span>
            {!done && (
              <span className="ml-auto flex items-center gap-1 rounded-md bg-brand px-2 py-0.5 text-white">
                <FileUp className="h-3 w-3" /> Upload
              </span>
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function JobBoard() {
  const cols: [string, string[]][] = [
    ['New', ['Inspection · Bellville', 'Quote · Sandton']],
    ['In progress', ['Delivery #2041', 'Install · Durbanville', 'Service · Midrand']],
    ['Done', ['Invoice sent · #1987']],
  ];
  return (
    <Frame dark title="Job board" icon={Clock}>
      <div className="grid h-full grid-cols-3 gap-2">
        {cols.map(([name, cards]) => (
          <div key={name} className="rounded-lg bg-white/[0.03] p-1.5">
            <p className="mb-1.5 font-semibold opacity-70">{name}</p>
            <div className="space-y-1.5">
              {cards.map((c) => (
                <div key={c} className="rounded-md border border-white/10 bg-[#17181b] p-1.5">
                  <p className="font-medium leading-tight">{c}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-brand to-fix" />
                    <span className="opacity-50">Owner set</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function WhatsAppInbox() {
  return (
    <Frame title="WhatsApp requests" icon={MessageCircle}>
      <div className="space-y-2">
        <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">
          Hi, can you send the delivery note for order 5521?
        </div>
        <div className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 shadow-sm">
          Sent. You can also track it in your portal.
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-2.5 py-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
          <span>Logged as task · Assigned to Sipho · Due today</span>
        </div>
      </div>
    </Frame>
  );
}

function AccountingSync() {
  const rows = [
    ['INV-1987', 'R 18 450', 'Synced'],
    ['INV-1988', 'R 7 200', 'Synced'],
    ['INV-1989', 'R 32 900', 'Syncing'],
    ['INV-1990', 'R 4 650', 'Synced'],
  ];
  return (
    <Frame dark title="Invoices to accounting" icon={RefreshCw}>
      <div className="mb-2 flex gap-1.5">
        {['Sage', 'Xero', 'Pastel'].map((a, i) => (
          <span key={a} className={`rounded-md px-2 py-0.5 ${i === 1 ? 'bg-brand text-white' : 'bg-white/5 opacity-60'}`}>{a}</span>
        ))}
      </div>
      <div className="divide-y divide-white/5 rounded-lg border border-white/10">
        {rows.map(([n, a, s]) => (
          <div key={n} className="flex items-center justify-between px-2.5 py-1.5">
            <span className="font-medium">{n}</span>
            <span className="opacity-70">{a}</span>
            <span className={`rounded-full px-2 py-0.5 ${s === 'Synced' ? 'bg-fix/15 text-fix' : 'bg-amber-400/15 text-amber-400'}`}>{s}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const screens = [OpsDashboard, ClientPortal, JobBoard, WhatsAppInbox, AccountingSync];

/** Sliding strip of platform screens, tilting into place in 3D as you scroll. */
export function SystemsGallery() {
  const loop = [...screens, ...screens];
  return (
    <section aria-label="Examples of the platform screens Verplex builds" className="relative overflow-hidden py-6">
      <ScrollTilt>
        <div className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="ticker flex w-max gap-5 px-2 sm:gap-8" aria-hidden="true">
            {loop.map((Screen, i) => (
              <Screen key={i} />
            ))}
          </div>
        </div>
      </ScrollTilt>
      <p className="container-x mt-6 text-center text-xs text-neutral-600">Example screens. Every platform is built around your own processes.</p>
    </section>
  );
}
