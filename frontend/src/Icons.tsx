import type { ReactNode } from 'react';

const shapes = {
  languages: <><path d="M3 5h12M9 3v2m3 0c0 4.6-3.1 8.5-8 11m2-8c1.1 2.4 3.4 4.7 6.4 6.1M13 21l4-10 4 10m-6.7-3h5.4" /></>,
  account: <><circle cx="12" cy="8" r="3.3" /><path d="M5.5 20v-1.5A5.5 5.5 0 0 1 11 13h2a5.5 5.5 0 0 1 5.5 5.5V20" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4.3v2.4" /></>,
  eye: <><path d="M2.1 12s3.6-6.3 9.9-6.3 9.9 6.3 9.9 6.3-3.6 6.3-9.9 6.3S2.1 12 2.1 12Z" /><circle cx="12" cy="12" r="2.7" /></>,
  eyeOff: <><path d="M3 3l18 18M10.5 5.9c.5-.1 1-.2 1.5-.2 6.3 0 9.9 6.3 9.9 6.3-.5.8-1.1 1.6-1.8 2.3M16.7 17a9.1 9.1 0 0 1-4.7 1.3c-6.3 0-9.9-6.3-9.9-6.3a17.1 17.1 0 0 1 3.8-4.2m4.2 2.3a2.7 2.7 0 0 0 3.8 3.8" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  logout: <path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m3-12 4 4-4 4m-5-4h13" />,
} satisfies Record<string, ReactNode>;

export function Icon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </svg>
  );
}
