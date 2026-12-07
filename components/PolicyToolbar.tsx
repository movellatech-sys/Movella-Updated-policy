'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { Check, Copy, Link2, Moon, Sun } from 'lucide-react';
import { PLAIN_TEXT_POLICY } from '@/lib/policy-content';

const THEME_STORAGE_KEY = 'movella-policy-theme';
const THEME_EVENT = 'movella-theme-change';

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): boolean {
  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
}

function getServerThemeSnapshot(): boolean {
  return false;
}

export default function PolicyToolbar() {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(PLAIN_TEXT_POLICY);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      setCopiedText(false);
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border border-[#CFDAD8] dark:border-[#243B4D] bg-white dark:bg-[#122534] text-[#10283B] dark:text-[#EBF1F0] hover:bg-[#ECF2F0] dark:hover:bg-[#193042] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copiedLink ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#0B7F83] dark:text-[#3FC1C5]" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5 text-[#0B7F83] dark:text-[#3FC1C5]" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleCopyText}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border border-[#CFDAD8] dark:border-[#243B4D] bg-white dark:bg-[#122534] text-[#10283B] dark:text-[#EBF1F0] hover:bg-[#ECF2F0] dark:hover:bg-[#193042] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copiedText ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#0B7F83] dark:text-[#3FC1C5]" aria-hidden="true" />
            <span>Policy copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-[#0B7F83] dark:text-[#3FC1C5]" aria-hidden="true" />
            <span>Copy policy text</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border border-[#CFDAD8] dark:border-[#243B4D] bg-white dark:bg-[#122534] text-[#10283B] dark:text-[#EBF1F0] hover:bg-[#ECF2F0] dark:hover:bg-[#193042] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isDark ? (
          <>
            <Sun className="w-3.5 h-3.5 text-[#E3A02F]" aria-hidden="true" />
            <span>Light mode</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-[#4A6070]" aria-hidden="true" />
            <span>Dark mode</span>
          </>
        )}
      </button>
    </div>
  );
}
