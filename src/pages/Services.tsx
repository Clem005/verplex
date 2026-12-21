import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/Layout';
import { BookButton, CheckItem, Section, SectionHeading } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { addOns, guarantees, leakCheck, operatingPartner, phases } from '../content';
import { usePageMeta } from '../lib/meta';

export default function Services() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="Services"
          title="Everything you need to grow without the admin."
          intro="Start with a free Leak Check. If it makes sense, we take you through the full rebuild: Diagnose, Design, Deploy, Develop."
        />
      </PageHero>

      {/* Entry point */}
      <Section className="pt-0">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <span className="icon-tile !h-16 !w-16">
              <leakCheck.icon className="h-7 w-7" strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-fix">Start here · Free</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">{leakCheck.name}</h2>
              <p className="mt-2 max-w-2xl text-neutral-400">{leakCheck.text}</p>
            </div>
            <BookButton label="Book it" />
          </div>
        </div>
      </Section>

      {/* Main offer */}
      <Section className="pt-0">
        <SectionHeading
          badge="The full rebuild"
          title="Four services. One outcome."
          intro="Each step builds on the last. Most clients go through all four, and stay on Develop as the business grows."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {phases.map((p, i) => (
            <div key={p.key} className="card flex flex-col p-8">
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <p.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400">
                  {i + 1}. {p.name}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-white">{p.service}</h3>
              <p className="mt-2 text-neutral-400">{p.summary}</p>
              <ul className="mt-6 space-y-3 text-sm text-neutral-300">
                {p.delivers.map((d) => (
                  <CheckItem key={d}>{d}</CheckItem>
                ))}
              </ul>
              {i === 0 && <p className="mt-6 text-sm text-neutral-500">The first step. Backed by the 10x return guarantee.</p>}
            </div>
          ))}
        </div>
      </Section>

      {/* Operating Partner */}
      <Section className="pt-0">
        <div className="card grid items-center gap-8 border-brand/30 p-8 sm:p-12 md:grid-cols-[1fr_auto]">
          <div className="flex gap-6">
            <span className="icon-tile shrink-0 !text-brand-light">
              <operatingPartner.icon className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-brand-light">Premium</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">{operatingPartner.name}</h2>
              <p className="mt-2 max-w-2xl text-neutral-400">{operatingPartner.text}</p>
            </div>
          </div>
          <BookButton label="Ask about it" />
        </div>
      </Section>

      {/* Add-ons */}
      <Section className="pt-0">
        <SectionHeading badge="Add-ons" title="Extend your platform." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a) => (
            <div key={a.name} className="card p-6">
              <span className="icon-tile">
                <a.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-white">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Value and ROI */}
      <Section>
        <SectionHeading
          badge="Value and ROI"
          title="Built around your return."
          intro="We put a value on the problem before we start, and measure the return at every step after."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="card p-8">
            <h3 className="text-xl font-semibold text-white">Measured before we start</h3>
            <p className="mt-2 text-neutral-400">
              The Leak Check and the systems audit show the time and revenue at stake, so you know the return before you
              commit.
            </p>
          </div>
          <div className="card p-8">
            <h3 className="text-xl font-semibold text-white">Measured every month</h3>
            <p className="mt-2 text-neutral-400">
              Every improvement is tracked in hours saved, faster turnaround and revenue gained.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {guarantees.map((g) => (
            <div key={g.title} className="flex gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-fix" />
              <div>
                <p className="font-semibold text-white">{g.title}</p>
                <p className="mt-1 text-sm text-neutral-400">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 flex items-center justify-center gap-2 text-sm text-neutral-500">
          Your potential return is estimated in the free Leak Check <ArrowRight className="h-4 w-4" />
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
