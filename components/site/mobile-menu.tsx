'use client';

import Link from 'next/link';
import { useLenis } from 'lenis/react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';
import { SERVICES } from '@/lib/services';
import { BADGE, CONTACT } from '@/lib/profile';
import { COPY } from '@/lib/copy';

const OPEN_EVENT = 'mobile-menu:open';

/** Opens the full-screen phone menu from anywhere (hero burger, nav Menu pill). */
export function openMobileMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const BIG = 'font-display text-[clamp(44px,13vw,64px)] font-semibold leading-none tracking-[-0.055em]';
const ROW = 'border-b border-paper/12 py-3';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const lenis = useLenis();
  const reduced = useReducedMotion() ?? false;
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      lenis?.start();
      root.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      returnFocus.current?.focus?.();
    };
  }, [open, lenis]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    setServicesOpen(false);
  };
  const item = (i: number) =>
    reduced
      ? {}
      : { initial: { y: 40, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      id="mobile-menu"
      className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink px-4 pb-6 pt-3 text-paper lg:hidden"
    >
      <div className="flex items-center justify-between py-1">
        <Link href="/" onClick={close} className="font-display text-[22px] font-bold tracking-[-0.04em]">
          Abdul
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          className="flex items-center gap-3 rounded-full bg-paper px-5 py-3 text-[15px] font-medium text-ink"
        >
          Close <Minus aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-8">
        <ul>
          <motion.li {...item(0)} className={ROW}>
            <Link href="/projects" onClick={close} className={`${BIG} flex items-start gap-1`}>
              Works<sup className="mt-1 font-mono text-[13px] font-normal tracking-normal text-paper/60">{PROJECTS.length}</sup>
            </Link>
          </motion.li>
          <motion.li {...item(1)} className={ROW}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="mobile-services"
              onClick={() => setServicesOpen((o) => !o)}
              className={`${BIG} flex w-full items-start justify-between gap-1 text-left`}
            >
              <span className="flex items-start gap-1">
                Services<sup className="mt-1 font-mono text-[13px] font-normal tracking-normal text-paper/60">{SERVICES.length}</sup>
              </span>
              {servicesOpen ? <Minus aria-hidden="true" className="mt-3 h-6 w-6" /> : <Plus aria-hidden="true" className="mt-3 h-6 w-6" />}
            </button>
            {servicesOpen && (
              <ul id="mobile-services" aria-label="Services" className="mt-3 space-y-2 pb-2">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} onClick={close} className="text-[20px] text-paper/80 hover:text-lime">
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" onClick={close} className="text-[20px] font-medium text-lime underline underline-offset-4">
                    All services
                  </Link>
                </li>
              </ul>
            )}
          </motion.li>
          {[
            ['About', '/about'],
            ['Blog', '/blog'],
            ['Contact', '/contact'],
          ].map(([label, href], i) => (
            <motion.li key={href} {...item(i + 2)} className={ROW}>
              <Link href={href} onClick={close} className={`${BIG} block`}>
                {label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-12">
        <Link
          href="/contact"
          onClick={close}
          className="inline-flex items-center gap-3 rounded-full bg-lime py-1.5 pl-6 pr-1.5 text-[16px] font-semibold text-forest"
        >
          Start a project
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-forest text-lime">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
        <div className="mt-8 grid grid-cols-2 gap-6 text-[15px]">
          <div>
            <p className="font-mono text-[12px] text-paper/50">Where</p>
            <p className="mt-2 leading-snug">{COPY.contactWhere}</p>
          </div>
          <div>
            <p className="font-mono text-[12px] text-paper/50">Say hello</p>
            <a href={`mailto:${CONTACT.email}`} className="mt-2 block leading-snug hover:text-lime">
              {CONTACT.email.split('@')[0]}
              <wbr />@{CONTACT.email.split('@')[1]}
            </a>
          </div>
        </div>
        <p className="mt-6 flex items-center gap-3 border-t border-paper/12 pt-5 text-[15px] text-paper/80">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
          {BADGE.availability}
        </p>
      </div>
    </div>
  );
}
