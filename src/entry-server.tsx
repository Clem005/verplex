// Used only at build time by scripts/prerender.mjs to turn each page into static HTML.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { seo, notFoundSeo } from './seo';
import { faqs } from './content';
import { site } from './config';

export { seo, notFoundSeo, site };

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

/** Structured data for search engines, per page. */
export function structuredData(path: string): object[] {
  const base = site.url ? site.url.replace(/\/$/, '') : undefined;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Verplex',
    ...(base && { url: base + '/', logo: base + '/logo-square.png', image: base + '/og-image.png' }),
    description:
      'Operations infrastructure for growing South African businesses: systems audits, process redesign, platform builds and monthly improvement.',
    areaServed: { '@type': 'Country', name: 'South Africa' },
    ...(site.city && { address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'ZA' } }),
    ...(site.email && { email: site.email }),
    ...(site.phone && { telephone: site.phone }),
    ...(site.linkedin && { sameAs: [site.linkedin] }),
  };
  const out: object[] = [];
  if (path === '/') out.push(org);
  if (path === '/faq') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  if (path === '/services' || path === '/business-process-automation-south-africa') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Business process automation',
      provider: { '@type': 'Organization', name: 'Verplex' },
      areaServed: { '@type': 'Country', name: 'South Africa' },
    });
  }
  if (path !== '/' && seo[path] && base) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' },
        { '@type': 'ListItem', position: 2, name: seo[path].title.split(' | ')[0], item: base + path },
      ],
    });
  }
  return out;
}
