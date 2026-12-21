import { PageHero } from '../components/Layout';
import { Section, SectionHeading } from '../components/ui';
import { FaqList } from '../components/FaqList';
import { CtaBand } from '../components/CtaBand';
import { faqs } from '../content';
import { usePageMeta } from '../lib/meta';

// FAQ structured data is added to this page's HTML at build time (src/entry-server.tsx).
export default function Faq() {
  usePageMeta();
  return (
    <>
      <PageHero>
        <SectionHeading
          as="h1"
          badge="FAQ"
          title="Your questions, answered."
          intro="If your question is not here, ask it on your Leak Check call."
        />
      </PageHero>
      <Section className="pt-0">
        <FaqList items={faqs} />
      </Section>
      <CtaBand />
    </>
  );
}
