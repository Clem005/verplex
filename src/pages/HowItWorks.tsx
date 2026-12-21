import { PageHero } from '../components/Layout';
import { BeforeAfterDiagram, FourDDiagram } from '../components/Diagrams';
import { CheckItem, Photo, Section, SectionHeading } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { phases } from '../content';
import { images } from '../config';
import { usePageMeta } from '../lib/meta';

const phaseImages = [images.office, images.meeting, images.team, images.warehouse];

export default function HowItWorks() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="The 4D framework"
          title="Fix how the business runs. Then build the system."
          intro="Most software projects start with the software. We start with how work actually moves through your business, because automating a messy process only makes the mess faster."
        />
      </PageHero>

      <Section className="pt-0">
        <FourDDiagram />
      </Section>

      <Section className="pt-0">
        <div className="space-y-24">
          {phases.map((p, i) => (
            <div key={p.key} className="grid items-center gap-10 md:grid-cols-2">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <div className="flex items-center gap-4">
                  <span className="icon-tile">
                    <p.icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <span className="text-sm font-medium uppercase tracking-widest text-neutral-500">Step 0{i + 1}</span>
                </div>
                <h2 className="text-silver mt-6 text-3xl font-medium tracking-tight sm:text-4xl">{p.name}</h2>
                <p className="mt-1 font-medium text-brand-light">{p.service}</p>
                <p className="mt-4 text-lg leading-relaxed text-neutral-400">{p.summary}</p>
                <ul className="mt-6 space-y-3 text-neutral-300">
                  {p.delivers.map((d) => (
                    <CheckItem key={d}>{d}</CheckItem>
                  ))}
                </ul>
                {p.key === 'diagnose' && (
                  <p className="mt-6 rounded-xl border border-fix/30 bg-fix/5 p-4 text-sm text-neutral-300">
                    <span className="font-semibold text-fix">Guarantee:</span> the audit is guaranteed to identify at least a
                    10x return in yearly value.
                  </p>
                )}
              </div>
              <Photo src={phaseImages[i]} alt="" className="aspect-[4/3]" />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="What it looks like when it is done." />
        <div className="mt-14">
          <BeforeAfterDiagram />
        </div>
      </Section>

      <CtaBand title="Start with the free Leak Check." />
    </>
  );
}
