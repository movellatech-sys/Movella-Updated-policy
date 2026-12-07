'use client';

import { Printer } from 'lucide-react';
import { POLICY_META } from '@/lib/policy-content';

const NAV_ITEMS = [
  { label: 'Short version', href: '#short-version' },
  { label: 'App storage', href: '#what-the-app-stores' },
  { label: 'What we omit', href: '#what-we-do-not-do' },
  { label: 'Your control', href: '#deleting-your-data' },
  { label: 'Contact', href: '#contact-us' },
] as const;

export default function PolicyHeader() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#10283B] text-white border-b border-[#1D3B53] dark:bg-[#08131C] dark:border-[#1B3142]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#CFE6E6] transition-colors duration-150"
        >
          {POLICY_META.brand}
        </a>

        <nav
          aria-label="Policy sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#CFE0E5]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0B7F83] hover:bg-[#096B6E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Print policy</span>
          </button>
        </div>
      </div>
    </header>
  );
}
