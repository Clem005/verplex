// Cookieless analytics with Plausible (https://plausible.io).
// Set VITE_PLAUSIBLE_DOMAIN (e.g. verplex.co.za) to switch it on.
// It sets no cookies and stores no personal data, which keeps POPIA simple.

declare global {
  interface Window {
    plausible?: (event: string, options?: { u?: string }) => void;
  }
}

const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;

export function initAnalytics() {
  if (!domain || document.getElementById('plausible')) return;
  const s = document.createElement('script');
  s.id = 'plausible';
  s.defer = true;
  s.dataset.domain = domain;
  s.dataset.autoTrack = 'false';
  s.src = 'https://plausible.io/js/script.manual.js';
  document.head.appendChild(s);
}

export function trackPageview() {
  window.plausible?.('pageview', { u: window.location.href });
}

export function trackEvent(name: string) {
  window.plausible?.(name);
}
