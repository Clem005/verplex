import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { saveLead, supabase } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import { site } from '../config';

const field =
  'w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white placeholder:text-neutral-600 focus:border-brand focus:outline-none';

export function LeadForm({ source = 'book-page' }: { source?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    setState('sending');
    try {
      await saveLead({
        name: get('name'),
        email: get('email'),
        phone: get('phone') || undefined,
        company: get('company') || undefined,
        staff_count: get('staff_count') || undefined,
        message: get('message') || undefined,
        consent: f.get('consent') === 'on',
        source,
      });
      trackEvent('Lead form submitted');
      setState('done');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="card flex flex-col items-center p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-fix" strokeWidth={1.5} />
        <h3 className="mt-4 text-xl font-semibold text-white">Thank you. We will be in touch within one working day.</h3>
        <p className="mt-2 text-neutral-400">We will suggest a time for your 20-minute Leak Check call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-neutral-300">Your name *</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-neutral-300">Work email *</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-neutral-300">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-neutral-300">Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm text-neutral-300">How many staff?</span>
        <select name="staff_count" className={field} defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Under 10</option>
          <option>10 to 30</option>
          <option>31 to 80</option>
          <option>81 to 150</option>
          <option>More than 150</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm text-neutral-300">What is taking up the most admin time?</span>
        <textarea name="message" rows={4} className={field} />
      </label>
      <label className="flex items-start gap-3 text-sm text-neutral-400">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-[#1B17FF]" />
        <span>
          I agree that Verplex may use these details to contact me about a Leak Check, as set out in the{' '}
          <Link to="/privacy" className="text-white underline underline-offset-2">privacy notice</Link>. *
        </span>
      </label>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-white hover:bg-brand-hover disabled:opacity-60"
      >
        {state === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
        Request my free Leak Check
      </button>
      {state === 'error' && (
        <p role="alert" className="text-sm text-leak">
          {supabase
            ? 'Something went wrong sending your details. Please try again'
            : 'The form is not connected yet'}
          {site.email ? (
            <>
              , or email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          ) : (
            '.'
          )}
        </p>
      )}
    </form>
  );
}
