import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { site } from '../config';

const groups = [
  {
    title: 'Company',
    links: [
      ['How it works', '/how-it-works'],
      ['Services', '/services'],
      ['Why Verplex', '/why-verplex'],
      ['Results', '/results'],
      ['About', '/about'],
    ],
  },
  {
    title: 'Get started',
    links: [
      ['Book a Leak Check', '/book'],
      ['FAQ', '/faq'],
      ['Business process automation in South Africa', '/business-process-automation-south-africa'],
    ],
  },
  {
    title: 'Legal',
    links: [['Privacy and POPIA', '/privacy']],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-500">
            Operations infrastructure for growing South African businesses. Take on more work, not more admin.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-neutral-400">
            {site.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
            )}
            {site.phone && (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-white">{site.phone}</a>
              </li>
            )}
            {site.city && (
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {site.city}, South Africa
              </li>
            )}
            {site.linkedin && (
              <li className="flex items-center gap-2">
                <Linkedin className="h-4 w-4" />
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
              </li>
            )}
          </ul>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-semibold text-white">{g.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {g.links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-neutral-500 hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 text-sm text-neutral-600">
          © {new Date().getFullYear()} Verplex. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
