// Title and description for every page. Used in the browser and by the
// build-time pre-renderer (scripts/prerender.mjs), so search engines see them.

export type PageSeo = { title: string; description: string; priority: number };

export const seo: Record<string, PageSeo> = {
  '/': {
    title: 'Verplex | Take on more work, not more admin',
    description:
      'Verplex redesigns how growing South African businesses operate and builds the infrastructure to run it: one platform for your team and your clients. Book a free Operations Leak Check.',
    priority: 1.0,
  },
  '/how-it-works': {
    title: 'How it works: the 4D framework | Verplex',
    description:
      'Diagnose, Design, Deploy, Develop. How Verplex redesigns the way your business runs, builds the infrastructure, and improves it every month.',
    priority: 0.9,
  },
  '/services': {
    title: 'Services: systems audit, redesign and infrastructure build | Verplex',
    description:
      'Free Operations Leak Check, systems audit, systems redesign, infrastructure build, and monthly run and improve. Every step measured in time saved and revenue gained.',
    priority: 0.9,
  },
  '/why-verplex': {
    title: 'Why Verplex: compared with ERPs, SaaS and coaches | Verplex',
    description:
      'How Verplex compares to ERP systems, off-the-shelf SaaS tools and business coaches for growing South African businesses.',
    priority: 0.8,
  },
  '/business-process-automation-south-africa': {
    title: 'Business process automation in South Africa | Verplex',
    description:
      'Business process automation for growing South African businesses. We redesign your processes and build one platform, connected to Sage, Xero or Pastel and hosted in South Africa.',
    priority: 0.9,
  },
  '/results': {
    title: 'Results and case studies | Verplex',
    description: 'Case studies and results from Verplex clients, published with permission.',
    priority: 0.6,
  },
  '/about': {
    title: 'About Verplex: operations infrastructure for South African businesses | Verplex',
    description:
      'Verplex helps growing South African businesses take on more work without more admin, by fixing their systems and building the infrastructure to run them.',
    priority: 0.7,
  },
  '/book': {
    title: 'Book a free Operations Leak Check | Verplex',
    description:
      'Book a free 20-minute call and get a one-page estimate of the time and revenue manual work is taking from your business.',
    priority: 0.9,
  },
  '/faq': {
    title: 'FAQ: value, ROI, timelines and ownership | Verplex',
    description:
      'Answers about value and ROI, timelines, ownership, accounting connections and the free Operations Leak Check.',
    priority: 0.7,
  },
  '/privacy': {
    title: 'Privacy and POPIA | Verplex',
    description: 'How Verplex collects, uses and protects personal information under POPIA.',
    priority: 0.3,
  },
};

export const notFoundSeo: PageSeo = {
  title: 'Page not found | Verplex',
  description: 'This page does not exist.',
  priority: 0,
};
