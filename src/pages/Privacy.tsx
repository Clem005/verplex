import { PageHero } from '../components/Layout';
import { Section, SectionHeading } from '../components/ui';
import { site } from '../config';
import { usePageMeta } from '../lib/meta';

// Template privacy notice. Have it checked before launch, and fill in contact details in src/config.ts.
const updated = '21 December 2026';

export default function Privacy() {
  usePageMeta();
  const contact = site.email ? <a className="text-white underline" href={`mailto:${site.email}`}>{site.email}</a> : 'the contact details on this site';

  return (
    <>
      <PageHero>
        <SectionHeading as="h1" badge="Legal" title="Privacy and POPIA" intro={`Last updated ${updated}.`} />
      </PageHero>
      <Section className="pt-0">
        <div className="prose-legal mx-auto max-w-3xl">
          <p>
            Verplex respects your privacy. This notice explains how we process personal information in line with the
            Protection of Personal Information Act 4 of 2013 (POPIA).
          </p>

          <h2>Who we are</h2>
          <p>
            Verplex is the responsible party for personal information collected through this website. Our Information
            Officer{site.informationOfficer ? `, ${site.informationOfficer},` : ''} can be reached at {contact}.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>Details you give us in the contact form: name, email, phone number, company, staff count and your message.</li>
            <li>Details you give when booking a call through our booking provider.</li>
            <li>Anonymous website usage statistics. We use cookieless analytics that do not identify you.</li>
          </ul>

          <h2>Why we collect it</h2>
          <ul>
            <li>To respond to your enquiry and arrange your Operations Leak Check.</li>
            <li>To prepare your estimate and, if you go ahead, deliver our services.</li>
            <li>To understand how the website is used so we can improve it.</li>
          </ul>
          <p>We process your information based on your consent, or where it is needed to take steps toward a contract with you.</p>

          <h2>Who we share it with</h2>
          <p>
            We do not sell your information. We share it only with service providers that help us run this website and our
            business, such as our hosting, database and booking providers, under agreements that require them to protect it.
            Some of these providers may store information outside South Africa, in which case we make sure adequate
            protection is in place as POPIA requires.
          </p>

          <h2>How long we keep it</h2>
          <p>We keep enquiry details only for as long as we need them for the purposes above, or as the law requires.</p>

          <h2>How we protect it</h2>
          <p>We use reasonable technical and organisational measures to keep your information safe, including encrypted connections and access controls.</p>

          <h2>Your rights</h2>
          <ul>
            <li>Ask what personal information we hold about you and request a copy.</li>
            <li>Ask us to correct or delete your information.</li>
            <li>Object to processing, or withdraw your consent at any time.</li>
            <li>
              Complain to the Information Regulator (South Africa) at{' '}
              <a className="text-white underline" href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
                inforegulator.org.za
              </a>
              .
            </li>
          </ul>
          <p>To exercise any of these rights, contact us at {contact}.</p>

          <h2>Changes</h2>
          <p>We may update this notice. The date at the top shows when it last changed.</p>
        </div>
      </Section>
    </>
  );
}
