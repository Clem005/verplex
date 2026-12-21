import {
  Building2,
  CheckCircle2,
  Clock,
  Infinity as InfinityIcon,
  Link2,
  MapPin,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Layers,
} from 'lucide-react';
import { PageHero } from '../components/Layout';
import { Badge, BookButton, GhostLink, Photo, Section, SectionHeading } from '../components/ui';
import { BeforeAfterDiagram, FourDDiagram } from '../components/Diagrams';
import { CtaBand } from '../components/CtaBand';
import { Reveal } from '../components/Motion';
import { SystemsGallery } from '../components/SystemsGallery';
import { FaqList } from '../components/FaqList';
import { faqs, guarantees, industries, painPoints } from '../content';
import { images } from '../config';
import { usePageMeta } from '../lib/meta';

const features = [
  { icon: Layers, title: 'One platform', text: 'Your team and your clients work in one place, not across spreadsheets, inboxes and chats.' },
  { icon: Link2, title: 'Connected to your accounting', text: 'Works with Sage, Xero or Pastel, so finance keeps its tools and the numbers line up.' },
  { icon: InfinityIcon, title: 'Unlimited users', text: 'Add every staff member and client. The value grows with your team, not the admin.' },
  { icon: MapPin, title: 'Hosted in South Africa', text: 'Your data stays local, is handled in line with POPIA, and the platform is owned by you.' },
];

const connections = ['Sage', 'Xero', 'Pastel', 'WhatsApp', 'Email', 'Excel', 'Google Workspace', 'Microsoft 365'];

const outcomes = [
  { icon: Clock, title: 'Time back', text: 'Hours of capturing, chasing and checking come off your team every week.' },
  { icon: TrendingUp, title: 'Room to grow', text: 'Take on more clients with the team you have, without the admin growing with them.' },
  { icon: UserCheck, title: 'Control without chasing', text: 'See where every job stands without asking anyone, and stop being the bottleneck.' },
];

export default function Home() {
  usePageMeta();

  return (
    <>
      <PageHero>
        <div className="mx-auto max-w-4xl text-center">
          <Badge tone="leak">As a business grows, the admin usually grows with it.</Badge>
          <h1 className="text-silver mt-7 text-[2.3rem] font-medium leading-[1.06] tracking-tight min-[400px]:text-5xl sm:text-6xl md:text-7xl">
            Take on more work,
            <br />
            not more admin.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl">
            Admin is the symptom. Broken systems are the cause. We fix the systems and build the infrastructure.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <BookButton />
            <GhostLink to="/how-it-works">See how it works</GhostLink>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
            {['10x return guarantee', 'Unlimited users', 'Hosted in South Africa'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-fix" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      {/* Sliding strip of platform screens, as on the original site */}
      <SystemsGallery />

      {/* The problem */}
      <Section>
        <SectionHeading
          badge="Sound familiar?"
          title="Growth should not mean more paperwork."
          intro="Most growing businesses run on spreadsheets, email and WhatsApp. It works, until every new client adds another layer of admin and every question comes back to the owner."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((p, i) => (
            <Reveal key={p} delay={i * 100}>
              <figure className="card h-full p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leak/10 text-lg font-semibold text-leak">“</span>
                <blockquote className="mt-4 text-lg font-medium leading-snug text-white">{p}</blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
        {/* Team photo with floating status cards */}
      <Reveal effect="tilt" className="mt-4">
        <div className="relative">
          <Photo src={images.team} alt="A South African operations team working together at their desks" className="aspect-[16/8] sm:aspect-[16/7]" />
          <div className="absolute bottom-4 left-4 hidden rounded-xl border border-white/10 bg-black/75 p-4 backdrop-blur-md sm:block">
            <p className="text-xs text-neutral-500">Job #2041 · Site inspection</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-fix" /> Owner assigned · Client updated
            </p>
          </div>
          <div className="absolute right-4 top-4 hidden rounded-xl border border-white/10 bg-black/75 p-4 backdrop-blur-md md:block">
            <p className="text-xs text-neutral-500">Today</p>
            <p className="mt-1 text-sm font-medium text-white">Every job on track · Nothing waiting on you</p>
          </div>
        </div>
      </Reveal>
      </Section>

      {/* Before and after */}
      <Section className="pt-0">
        <SectionHeading
          title="From everything through you, to one place."
          intro="We do not add another app. We redesign how work moves, then build the infrastructure to run it."
        />
        <Reveal effect="tilt" className="mt-14">
          <BeforeAfterDiagram />
        </Reveal>
      </Section>

      {/* 4D */}
      <Section>
        <SectionHeading
          badge="How it works"
          title="Diagnose. Design. Deploy. Develop."
          intro="Four steps, in order. We fix the way the business runs first, then build the system, then keep improving it every month."
        />
        <Reveal effect="tilt" className="mt-14">
          <FourDDiagram />
        </Reveal>
        <div className="mt-10 text-center">
          <GhostLink to="/how-it-works">See each step in detail</GhostLink>
        </div>
      </Section>

      {/* Infrastructure features */}
      <Section className="pt-0">
        <SectionHeading
          badge="The infrastructure"
          title="Built for your business. Owned by you."
          intro="One platform your team and your clients log into, set up around the processes we design together."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100} className="card p-6">
              <span className="icon-tile">
                <f.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{f.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="card mt-4 grid items-center gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="text-xl font-semibold text-white">Works with what you already use</h3>
            <p className="mt-3 text-neutral-400">
              We connect the platform to your accounting, email and WhatsApp, so nobody has to capture the same thing twice.
            </p>
          </div>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
            <div className="marquee flex w-max gap-3">
              {[...connections, ...connections].map((c, i) => (
                <span
                  key={i}
                  className="flex h-16 items-center gap-2 whitespace-nowrap rounded-2xl border border-white/10 bg-black px-6 text-sm font-medium text-neutral-300"
                >
                  <Building2 className="h-4 w-4 text-neutral-500" /> {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Outcomes, in the style of the original "Why choose us" */}
      <Section>
        <SectionHeading
          badge="What changes"
          title="Measured in time saved and revenue gained."
          intro="Your people stay. The admin load does not."
        />
        <div className="relative mt-16 grid gap-12 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {outcomes.map((o, i) => (
            <Reveal key={o.title} delay={i * 150} className="relative text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-surface-raised text-neutral-200 shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
                <o.icon className="h-7 w-7" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{o.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-neutral-400">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section className="pt-0">
        <SectionHeading
          badge="Who we work with"
          title="Growing businesses with 10 to 150 staff."
          intro="Any industry where work moves between people, paperwork and clients. These are the ones we see most."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 3) * 100} effect="tilt" className="relative">
              <Photo src={ind.image} alt={`${ind.name} in South Africa`} className="aspect-[4/3]" />
              <span className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white sm:bottom-4 sm:left-4 sm:text-lg">{ind.name}</span>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">Also insurance brokers, professional services and more.</p>
      </Section>

      {/* Value and ROI */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Badge>Value and ROI</Badge>
            <h2 className="text-silver mt-5 text-3xl font-medium tracking-tight sm:text-5xl">Every step measured in return.</h2>
            <p className="mt-5 text-lg text-neutral-400">
              We measure the value at stake before we start, then hold every step to it. You see the return in time saved
              and revenue gained.
            </p>
            <p className="mt-8 text-sm uppercase tracking-widest text-neutral-500">Guaranteed from the audit</p>
            <p className="mt-1 text-4xl font-semibold text-white">
              10x<span className="text-lg font-normal text-neutral-500"> return in yearly value</span>
            </p>
            <div className="mt-8">
              <BookButton label="See your potential return" />
            </div>
          </div>
          <div className="grid gap-4">
            {guarantees.map((g, i) => (
              <Reveal key={g.title} delay={i * 120} className="card flex gap-5 p-6">
                <span className="icon-tile shrink-0 !text-fix">
                  <ShieldCheck className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{g.title}</h3>
                  <p className="mt-1 text-neutral-400">{g.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="pt-0">
        <SectionHeading badge="FAQ" title="Your questions, answered." />
        <div className="mt-12">
          <FaqList items={faqs.slice(0, 4)} />
        </div>
        <div className="mt-8 text-center">
          <GhostLink to="/faq">All questions</GhostLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
