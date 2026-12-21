import { Boxes, GraduationCap, Puzzle, Workflow } from 'lucide-react';
import { PageHero } from '../components/Layout';
import { CellMark, Section, SectionHeading } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { comparison } from '../content';
import { usePageMeta } from '../lib/meta';

const alternatives = [
  {
    icon: Boxes,
    name: 'ERP systems',
    text: 'Powerful, but you change your business to fit the software. Long projects, per-user licences, and the process problems usually come along for the ride.',
  },
  {
    icon: Puzzle,
    name: 'Off-the-shelf SaaS',
    text: 'Quick to start, but each tool fixes one corner. You end up with five logins, and someone still copies data between them.',
  },
  {
    icon: GraduationCap,
    name: 'Business coaches',
    text: 'Good advice on how to run things, but nobody builds the system, so the new process depends on people remembering it.',
  },
];

export default function WhyVerplex() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="Why Verplex"
          title="We fix the process and build the system."
          intro="Other options do one or the other. Verplex does both, then stays on to improve it every month."
        />
      </PageHero>

      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {alternatives.map((a) => (
            <div key={a.name} className="card p-8">
              <span className="icon-tile">
                <a.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-6 text-xl font-semibold text-white">{a.name}</h2>
              <p className="mt-2 leading-relaxed text-neutral-400">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading title="Side by side." />
        <div className="card mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <caption className="sr-only">Comparison of Verplex with ERP systems, off-the-shelf SaaS and business coaches</caption>
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="p-5 text-sm font-medium text-neutral-500" />
                {comparison.columns.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`p-5 text-center text-sm font-semibold ${i === 0 ? 'bg-brand/10 text-white' : 'text-neutral-300'}`}
                  >
                    {i === 0 ? (
                      <span className="inline-flex items-center gap-2">
                        <Workflow className="h-4 w-4 text-brand-light" /> {c}
                      </span>
                    ) : (
                      c
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((r) => (
                <tr key={r.label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="p-5 text-sm font-normal text-neutral-300">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`p-5 text-center ${i === 0 ? 'bg-brand/10' : ''}`}>
                      <CellMark value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-center text-sm text-neutral-600">General comparison. Individual products and providers vary.</p>
      </Section>

      <CtaBand title="See what fixing the process is worth to you." />
    </>
  );
}
