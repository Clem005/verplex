import { CalendarCheck, FileBarChart, PhoneCall } from 'lucide-react';
import { PageHero } from '../components/Layout';
import { SectionHeading, Section } from '../components/ui';
import { LeadForm } from '../components/LeadForm';
import { site } from '../config';
import { usePageMeta } from '../lib/meta';

const steps = [
  { icon: CalendarCheck, title: 'Pick a time', text: 'Choose a 20-minute slot that suits you.' },
  { icon: PhoneCall, title: 'Talk it through', text: 'We ask how work moves through your business today.' },
  { icon: FileBarChart, title: 'Get your estimate', text: 'A one-page estimate of the time and revenue at stake each year.' },
];

export default function Book() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="Free, 20 minutes, no obligation"
          title="Book your Operations Leak Check."
          intro="Find out how much time and revenue spreadsheets, email and WhatsApp are really taking from your business."
        />
      </PageHero>

      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="card flex gap-4 p-6">
              <span className="icon-tile shrink-0">
                <s.icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-xs text-neutral-500">Step {i + 1}</p>
                <h2 className="font-semibold text-white">{s.title}</h2>
                <p className="mt-1 text-sm text-neutral-400">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          {site.bookingUrl && (
            <>
              <div className="card overflow-hidden">
                <iframe
                  src={site.bookingUrl}
                  title="Book a time for your Leak Check"
                  className="h-[700px] w-full bg-white"
                  loading="lazy"
                />
              </div>
              <p className="my-10 text-center text-neutral-500">Prefer us to contact you? Leave your details below.</p>
            </>
          )}
          <LeadForm />
        </div>
      </Section>
    </>
  );
}
