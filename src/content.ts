import {
  ClipboardCheck,
  Compass,
  Cpu,
  LineChart,
  MessageCircle,
  Bot,
  BarChart3,
  Users,
  Search,
  type LucideIcon,
  Handshake,
} from 'lucide-react';
import { images } from './config';

export type Phase = {
  key: string;
  name: string;
  service: string;
  icon: LucideIcon;
  summary: string;
  delivers: string[];
};

export const phases: Phase[] = [
  {
    key: 'diagnose',
    name: 'Diagnose',
    service: 'Systems audit',
    icon: Search,
    summary: 'We map how work moves through your business, find the bottleneck, and measure the value of fixing it.',
    delivers: [
      'A map of how work flows today, step by step',
      'The one bottleneck holding you back the most',
      'The yearly value of fixing it, in time and revenue',
    ],
  },
  {
    key: 'design',
    name: 'Design',
    service: 'Systems redesign',
    icon: Compass,
    summary: 'We redesign the processes so every task has one owner and nothing depends on you remembering it.',
    delivers: [
      'Redesigned processes with one owner per task',
      'A written playbook your team can follow',
      'Clear measures so you know where things stand',
    ],
  },
  {
    key: 'deploy',
    name: 'Deploy',
    service: 'Infrastructure build',
    icon: Cpu,
    summary: 'We build one platform where your team and your clients get work done, connected to your accounting.',
    delivers: [
      'One platform for your team and your clients',
      'Connected to Sage, Xero or Pastel',
      'Hosted in South Africa, unlimited users, owned by you',
    ],
  },
  {
    key: 'develop',
    name: 'Develop',
    service: 'Run and improve',
    icon: LineChart,
    summary: 'Every month we maintain the platform, review the next bottleneck, and ship one improvement.',
    delivers: [
      'Monthly maintenance and support',
      'A monthly bottleneck review',
      'One improvement shipped every month',
    ],
  },
];

export const addOns: { name: string; icon: LucideIcon; text: string }[] = [
  { name: 'Client portal', icon: Users, text: 'Clients upload documents, approve work and check status without phoning you.' },
  { name: 'WhatsApp connection', icon: MessageCircle, text: 'Requests and updates that arrive on WhatsApp land in the platform, not in someone\'s phone.' },
  { name: 'Company Assistant', icon: Bot, text: 'An assistant trained on your own playbook, so your team gets answers without waiting for you.' },
  { name: 'Advanced analytics', icon: BarChart3, text: 'Dashboards on turnaround, workload and revenue per client, updated as work happens.' },
];

export const leakCheck = {
  name: 'Free Operations Leak Check',
  icon: ClipboardCheck,
  text: 'A 20-minute call and a one-page estimate of the time and revenue manual work is taking from your business right now.',
};

export const operatingPartner = {
  name: 'Operating Partner',
  icon: Handshake,
  text: 'Our premium monthly tier. Everything in Run and improve, plus regular strategy sessions and advanced analytics, for owners who want a partner in how the business runs.',
};

export const painPoints = [
  'Every new client means more admin.',
  'Everything still comes back to me.',
  "We're always chasing paperwork.",
  "I don't know where things stand without asking someone.",
];

export const industries = [
  { name: 'Logistics', image: images.port },
  { name: 'Construction', image: images.construction },
  { name: 'Accounting and law firms', image: images.accounting },
  { name: 'Wholesale and distribution', image: images.warehouse },
  { name: 'Property management', image: images.property },
  { name: 'Medical practices', image: images.medical },
];

export const guarantees = [
  {
    title: '10x return, guaranteed',
    text: 'The systems audit is guaranteed to identify at least a 10x return in yearly value.',
  },
  {
    title: 'Value you can measure every month',
    text: 'Each month we ship one improvement and track it in time saved and revenue gained.',
  },
  {
    title: 'Value that grows with your team',
    text: 'Unlimited users. Every staff member and client you add gets the benefit.',
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'What is the Operations Leak Check?',
    a: 'A free 20-minute call. We ask how work moves through your business, then send you a one-page estimate of the time and revenue manual work is taking from your business each year. There is no obligation to go further.',
  },
  {
    q: 'What return can we expect?',
    a: 'That is the first thing we measure. The Leak Check estimates the time and revenue manual work is taking from your business, and the systems audit is guaranteed to identify at least a 10x return in yearly value. Every step after that is scoped around that return.',
  },
  {
    q: 'Will this replace my staff?',
    a: 'No. The goal is to take the repetitive admin off your team so the people you have can handle more clients and more interesting work. Most clients use it to grow without hiring extra admin or capture staff.',
  },
  {
    q: 'Do we have to change our accounting software?',
    a: 'No. The platform connects to Sage, Xero or Pastel, so your finance team keeps working the way they do now.',
  },
  {
    q: 'Who owns the platform and the data?',
    a: 'You do. The platform is built for your business, hosted in South Africa, and handled in line with POPIA.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the size of the business and what the audit finds. We agree on a timeline during the Design phase, and you start seeing value as soon as the first processes are live.',
  },
  {
    q: 'We are a small business. Is this for us?',
    a: 'Verplex works best for businesses with about 10 to 150 staff that run on spreadsheets, email and WhatsApp and feel the admin growing with every new client. The Leak Check will tell you quickly if it makes sense.',
  },
  {
    q: 'What happens after the build?',
    a: 'We keep running and improving it. Each month we maintain the platform, review the next bottleneck and ship one improvement, so the system keeps up as the business grows.',
  },
];

export type Cell = boolean | 'partly';

export const comparison: { columns: string[]; rows: { label: string; values: Cell[] }[] } = {
  columns: ['Verplex', 'ERP systems', 'Off-the-shelf SaaS', 'Business coaches'],
  rows: [
    { label: 'Fixes how the business runs, not just the software', values: [true, false, false, true] },
    { label: 'Built around your processes', values: [true, 'partly', false, false] },
    { label: 'Builds the system for you', values: [true, 'partly', false, false] },
    { label: 'Unlimited users', values: [true, false, false, false] },
    { label: 'One place for your team and your clients', values: [true, 'partly', false, false] },
    { label: 'Connects to Sage, Xero or Pastel', values: [true, 'partly', 'partly', false] },
    { label: 'Improves every month', values: [true, false, 'partly', 'partly'] },
    { label: 'Hosted in South Africa, owned by you', values: [true, 'partly', false, false] },
  ],
};
