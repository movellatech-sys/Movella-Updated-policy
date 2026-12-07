'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import {
  DO_NOT_DO_ITEMS,
  POLICY_META,
  POLICY_SECTIONS,
} from '@/lib/policy-content';
import PolicyHeader from './PolicyHeader';
import PolicyToolbar from './PolicyToolbar';

export default function PolicyDocument() {
  const [activeId, setActiveId] = useState<string>('short-version');
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const elements = POLICY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F5F8F7] dark:bg-[#0B1924] text-[#10283B] dark:text-[#EBF1F0]">
      <PolicyHeader />

      {/* Thin top reading depth indicator */}
      {!shouldReduceMotion && (
        <div className="no-print fixed top-16 left-0 right-0 z-30 h-[2px] bg-transparent pointer-events-none">
          <motion.div
            className="h-full bg-[#0B7F83] dark:bg-[#3FC1C5] origin-left"
            style={{ scaleX }}
          />
        </div>
      )}

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          {/* Editorial Hero Header */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pb-10 border-b border-[#CFDAD8] dark:border-[#1E3547]"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#4A6070] dark:text-[#96B0BE] mb-4">
              <span>{POLICY_META.appName}</span>
              <span aria-hidden="true">·</span>
              <span>Android App</span>
              <span aria-hidden="true">·</span>
              <span>{POLICY_META.lastUpdated}</span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] tracking-tight text-[#10283B] dark:text-white text-balance max-w-3xl mb-5">
              {POLICY_META.title}
            </h1>

            <p className="text-[1.0625rem] leading-[1.68] text-[#10283B] dark:text-[#DCE7EC] max-w-[65ch] mb-6">
              {POLICY_META.intro}
            </p>

            <PolicyToolbar />
          </motion.section>

          {/* Two-Column Asymmetric Reading Canvas */}
          <div className="pt-10 lg:pt-12 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
            {/* Sticky Desktop Section Index / Inline Mobile Index */}
            <aside
              aria-label="Table of contents"
              className="lg:sticky lg:top-24"
            >
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4A6070] dark:text-[#8CA8B8] mb-3">
                Contents
              </p>
              <nav className="border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <ol className="divide-y divide-[#CFDAD8] dark:divide-[#1E3547]">
                  {POLICY_SECTIONS.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={() => setActiveId(section.id)}
                          className={`group flex items-baseline gap-3 py-2.5 text-sm transition-colors duration-150 ${
                            isActive
                              ? 'text-[#0B7F83] dark:text-[#4CD3D8] font-semibold'
                              : 'text-[#4A6070] dark:text-[#9CB4C2] hover:text-[#10283B] dark:hover:text-white'
                          }`}
                        >
                          <span className="font-mono text-xs tabular-nums opacity-75 shrink-0">
                            {section.index}
                          </span>
                          <span className="leading-snug">{section.heading}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </aside>

            {/* Primary Verbatim Policy Reading Column */}
            <article className="max-w-[65ch] space-y-10 text-[1.0625rem] leading-[1.7]">
              {/* 01. Short version */}
              <section
                id="short-version"
                className="rounded-lg bg-white dark:bg-[#112331] border border-[#CFDAD8] dark:border-[#223B4E] p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Short version
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    01
                  </span>
                </div>
                <p className="text-[#10283B] dark:text-[#E2ECEF] font-medium">
                  We do not collect, store, share or sell your personal information. Your notes stay on your device.
                </p>
              </section>

              {/* 02. What the app stores */}
              <section id="what-the-app-stores" className="pt-2">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    02
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    What the app stores
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  The notes you write, and your app settings (such as dark mode), are saved only in the app&apos;s storage on your own phone. They are not sent to us or to any server.
                </p>
              </section>

              {/* 03. What we do not do */}
              <section id="what-we-do-not-do" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    03
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    What we do not do
                  </h2>
                </div>
                <ul className="list-disc pl-5 space-y-2.5 text-[#10283B] dark:text-[#DCE7EC] marker:text-[#0B7F83] dark:marker:text-[#4CD3D8]">
                  {DO_NOT_DO_ITEMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* 04. Backups by your device */}
              <section id="backups-by-your-device" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    04
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Backups by your device
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  Android may back up app data to your own Google account if you have device backup turned on. That backup is controlled by your phone&apos;s settings and Google&apos;s own privacy policy, not by us. You can switch it off in your phone&apos;s settings.
                </p>
              </section>

              {/* 05. Sharing a note */}
              <section id="sharing-a-note" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    05
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Sharing a note
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  If you choose to share or export a note, the app passes it to the app you select, such as a messaging app. What happens to it after that is governed by that app&apos;s policy. We do not see it.
                </p>
              </section>

              {/* 06. Deleting your data */}
              <section id="deleting-your-data" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    06
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Deleting your data
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  You can delete any note inside the app. Uninstalling the app removes all its stored notes from your device.
                </p>
              </section>

              {/* 07. Children */}
              <section id="children" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    07
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Children
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  Movella Notes is a general-purpose app and is not directed at children under 13. Because we collect no personal information, we hold no data about any user, including children.
                </p>
              </section>

              {/* 08. Changes to this policy */}
              <section id="changes-to-this-policy" className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    08
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Changes to this policy
                  </h2>
                </div>
                <p className="text-[#10283B] dark:text-[#DCE7EC]">
                  If we change how the app handles information, we will update this page and the date at the top.
                </p>
              </section>

              {/* 09. Contact us */}
              <section
                id="contact-us"
                className="pt-4 border-t border-[#CFDAD8] dark:border-[#1E3547]"
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-mono text-xs tabular-nums text-[#4A6070] dark:text-[#8CA8B8]" aria-hidden="true">
                    09
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#10283B] dark:text-white">
                    Contact us
                  </h2>
                </div>

                <div className="rounded-lg bg-white dark:bg-[#112331] border border-[#CFDAD8] dark:border-[#223B4E] p-6">
                  <p className="text-[#10283B] dark:text-[#DCE7EC]">
                    {POLICY_META.contact.company}
                    <br />
                    {POLICY_META.contact.address}
                    <br />
                    Email:{' '}
                    <a
                      href={`mailto:${POLICY_META.contact.email}`}
                      className="text-[#0B7F83] dark:text-[#4CD3D8] underline underline-offset-4 hover:text-[#085E61] dark:hover:text-[#7FE3E7] transition-colors duration-150"
                    >
                      {POLICY_META.contact.email}
                    </a>
                    <br />
                    Phone:{' '}
                    <a
                      href={`tel:${POLICY_META.contact.phoneHref}`}
                      className="text-[#0B7F83] dark:text-[#4CD3D8] underline underline-offset-4 hover:text-[#085E61] dark:hover:text-[#7FE3E7] transition-colors duration-150 font-mono text-[0.98rem] tabular-nums"
                    >
                      {POLICY_META.contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#CFDAD8] dark:border-[#1E3547] py-7 text-sm text-[#4A6070] dark:text-[#96B0BE]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <p>
            &copy; 2026 {POLICY_META.companyName}.{' '}
            <a
              href="#top"
              className="text-[#0B7F83] dark:text-[#4CD3D8] underline underline-offset-4 hover:text-[#085E61] dark:hover:text-[#7FE3E7] transition-colors duration-150"
            >
              Back to home
            </a>
          </p>

          <div className="no-print flex items-center gap-6">
            <Link
              href="/feature-graphic"
              className="text-sm font-medium text-[#4A6070] dark:text-[#96B0BE] hover:text-[#10283B] dark:hover:text-white underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Feature graphic
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B7F83] dark:text-[#4CD3D8] hover:text-[#085E61] dark:hover:text-[#7FE3E7] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>Top of policy</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
