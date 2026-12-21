import { Plus } from 'lucide-react';
import type { Faq } from '../content';

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((f) => (
        <details key={f.q} className="card group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-medium text-white">
            {f.q}
            <Plus className="h-5 w-5 shrink-0 text-neutral-500 transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 leading-relaxed text-neutral-400">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
