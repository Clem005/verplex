import { FileText } from 'lucide-react';
import { PageHero } from '../components/Layout';
import { Section, SectionHeading } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { usePageMeta } from '../lib/meta';

// Add real case studies here once clients have agreed to be named.
// Keep every number real: time saved, revenue gained, turnaround before and after.
type CaseStudy = { client: string; industry: string; problem: string; change: string; result: string };
const caseStudies: CaseStudy[] = [];

export default function Results() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="Results"
          title="Real results, published with permission."
          intro="We only publish results our clients have agreed to share, with real numbers. Case studies are on the way."
        />
      </PageHero>

      <Section className="pt-0">
        {caseStudies.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {caseStudies.map((c) => (
              <article key={c.client} className="card p-8">
                <p className="text-sm text-neutral-500">{c.industry}</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">{c.client}</h2>
                <dl className="mt-6 space-y-4 text-neutral-400">
                  <div><dt className="text-sm font-medium text-leak">Before</dt><dd>{c.problem}</dd></div>
                  <div><dt className="text-sm font-medium text-neutral-300">What we changed</dt><dd>{c.change}</dd></div>
                  <div><dt className="text-sm font-medium text-fix">Result</dt><dd>{c.result}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        ) : (
          <div className="card mx-auto flex max-w-2xl flex-col items-center p-12 text-center">
            <span className="icon-tile">
              <FileText className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <h2 className="mt-6 text-xl font-semibold text-white">First case studies coming soon</h2>
            <p className="mt-2 text-neutral-400">
              In the meantime, the Leak Check shows you the numbers for your own business, which is the result that matters
              most.
            </p>
          </div>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
