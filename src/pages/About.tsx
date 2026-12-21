import { Compass, LineChart, MapPin, Scale, Users, Wrench } from 'lucide-react';
import { PageHero } from '../components/Layout';
import { CheckItem, Photo, Section, SectionHeading } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { images } from '../config';
import { usePageMeta } from '../lib/meta';

const beliefs = [
  { icon: Compass, title: 'Process before software', text: 'A bad process on a new system is still a bad process. We fix how work moves first.' },
  { icon: Scale, title: 'Plain numbers', text: 'Everything we recommend is measured in value: time saved and revenue gained.' },
  { icon: Users, title: 'People stay', text: 'We take the admin off your team so they can do more of the work that matters.' },
];

const promises = [
  'One platform for your team and your clients, owned by you',
  'Connected to Sage, Xero or Pastel',
  'Hosted in South Africa and handled in line with POPIA',
  'Unlimited users, so the value grows with your team',
  'One improvement shipped every month',
];

export default function About() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="About Verplex"
          title="Built for South African businesses that are ready to grow."
          intro="Verplex designs the systems a business runs on and builds the infrastructure that keeps them consistent as it grows."
        />
      </PageHero>

      <Section className="pt-0">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Photo src={images.office} alt="Two colleagues working through paperwork together at a desk" className="aspect-[4/3]" />
          <div>
            <h2 className="text-silver text-3xl font-medium tracking-tight sm:text-4xl">Admin is the symptom. Broken systems are the cause.</h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-400">
              We see the same pattern in business after business: the owner becomes the bottleneck, and every new client adds
              more admin. The answer is rarely another app. It is a clearer way of working, and one place to run it.
            </p>
            <ul className="mt-8 space-y-3 text-neutral-300">
              {promises.map((p) => (
                <CheckItem key={p}>{p}</CheckItem>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading badge="How we work" title="What we believe." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {beliefs.map((b) => (
            <div key={b.title} className="card p-8">
              <span className="icon-tile">
                <b.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{b.title}</h3>
              <p className="mt-2 text-neutral-400">{b.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: MapPin, title: 'South African', text: 'Built for how South African businesses work, from WhatsApp to Pastel.' },
            { icon: Wrench, title: 'Hands-on', text: 'We map, redesign and build it with you, not hand you a report.' },
            { icon: LineChart, title: 'In it for the long run', text: 'We stay on to run and improve the system as you grow.' },
          ].map((v) => (
            <div key={v.title} className="card flex gap-5 p-6">
              <span className="icon-tile shrink-0">
                <v.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Photo src={images.meeting} alt="" className="mt-4 aspect-[16/6]" />
      </Section>

      <CtaBand title="Let's talk about where your time goes." />
    </>
  );
}
