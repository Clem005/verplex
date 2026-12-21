import { Link } from 'react-router-dom';
import { PageHero } from '../components/Layout';
import { CheckItem, Photo, Section, SectionHeading } from '../components/ui';
import { FourDDiagram } from '../components/Diagrams';
import { CtaBand } from '../components/CtaBand';
import { images } from '../config';
import { usePageMeta } from '../lib/meta';

const signs = [
  'You are about to hire another admin or capture clerk to keep up.',
  'Job, order or client details get typed into more than one system.',
  'Clients phone or WhatsApp to ask for status updates.',
  'Month-end means chasing paperwork and reconciling spreadsheets.',
  'Only one or two people know where everything stands.',
];

const processes = [
  'Client onboarding and document collection',
  'Quotes, job cards and approvals',
  'Orders, deliveries and proof of delivery',
  'Invoicing and handover to Sage, Xero or Pastel',
  'Compliance checks, inspections and certificates',
  'Status updates to clients by email and WhatsApp',
];

export default function AutomationSA() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="South Africa"
          title="Business process automation for growing South African businesses."
          intro="Automation works when the process behind it is right. Verplex redesigns how work moves through your business, then builds the infrastructure to run it, connected to the tools South African businesses already use."
        />
      </PageHero>

      <Section className="pt-0">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-silver text-3xl font-medium tracking-tight sm:text-4xl">Signs your business is ready</h2>
            <ul className="mt-8 space-y-4 text-neutral-300">
              {signs.map((s) => (
                <CheckItem key={s}>{s}</CheckItem>
              ))}
            </ul>
          </div>
          <Photo src={images.warehouse} alt="Warehouse with organised stock in a South African distribution business" className="aspect-[4/3]" />
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          title="What South African businesses automate with Verplex."
          intro="Every business is different. These are the processes we redesign and automate most often."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {processes.map((p) => (
            <div key={p} className="card px-6 py-5 text-neutral-200">{p}</div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          title="Why automation projects fail, and how we avoid it."
          intro="Automating a broken process makes it break faster. Our 4D framework fixes the process first, so the automation lasts."
        />
        <div className="mt-14">
          <FourDDiagram />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="prose-legal mx-auto max-w-3xl">
          <h2>Built for South Africa</h2>
          <p>
            Your platform is hosted in South Africa and your data is handled in line with POPIA. It connects to Sage, Xero or
            Pastel, works alongside email and WhatsApp, and comes with unlimited users, so the value grows as your team does. Every
            improvement is measured in time saved and revenue gained.
          </p>
          <p>
            We work with businesses of about 10 to 150 staff in logistics, construction, accounting and law firms, wholesale and
            distribution, property management, insurance broking and medical practices. See{' '}
            <Link to="/how-it-works" className="text-white underline">how it works</Link> or{' '}
            <Link to="/services" className="text-white underline">our services</Link>.
          </p>
        </div>
      </Section>

      <CtaBand title="See what automation is worth to your business." />
    </>
  );
}
