import type { ComponentType } from 'react';

import type { Locale } from '@bazaro/shared';

const flags: Record<Locale, ComponentType> = {
  'pt-BR': BrazilFlag,
  'en-US': UnitedStatesFlag,
};

export function Flag({ locale }: { locale: Locale }) {
  const LocaleFlag = flags[locale];

  return (
    <svg viewBox="0 0 20 14" className="h-3.5 w-5 rounded-xs" aria-hidden>
      <LocaleFlag />
    </svg>
  );
}

function BrazilFlag() {
  return (
    <>
      <rect width="20" height="14" fill="#009c3b" />
      <polygon points="10,1.6 18.4,7 10,12.4 1.6,7" fill="#ffdf00" />
      <circle cx="10" cy="7" r="3.4" fill="#002776" />
      <path d="M6.8 6.2a7 7 0 0 1 6.3 1.9" stroke="#fff" strokeWidth="0.7" fill="none" />
    </>
  );
}

function UnitedStatesFlag() {
  return (
    <>
      <rect width="20" height="14" fill="#b22234" />
      <path
        d="M0 1.615h20M0 3.769h20M0 5.923h20M0 8.077h20M0 10.231h20M0 12.385h20"
        stroke="#fff"
        strokeWidth="1.077"
      />
      <rect width="8" height="7.538" fill="#3c3b6e" />
      <path
        d="M1.5 1.615h0M3.5 1.615h0M5.5 1.615h0M2.5 3.769h0M4.5 3.769h0M6.5 3.769h0M1.5 5.923h0M3.5 5.923h0M5.5 5.923h0"
        stroke="#fff"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </>
  );
}
