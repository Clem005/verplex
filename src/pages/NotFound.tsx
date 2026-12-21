import { PageHero } from '../components/Layout';
import { GhostLink, SectionHeading } from '../components/ui';
import { usePageMeta } from '../lib/meta';

export default function NotFound() {
  usePageMeta();
  return (
    <PageHero>
      <SectionHeading as="h1" title="This page does not exist." intro="It may have moved when we updated the site." />
      <div className="mt-10 text-center">
        <GhostLink to="/">Back to home</GhostLink>
      </div>
    </PageHero>
  );
}
