import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { DoorMark } from './ui';
import LangSwitch from './LangSwitch';

function currentHref(): string {
  if (typeof window === 'undefined') return './index.html';
  const file = window.location.pathname.split('/').pop() || 'index.html';
  if (file.startsWith('quote')) return './quote.html';
  if (file.startsWith('claims')) return './claims.html';
  return './index.html';
}

export default function SiteHeader() {
  const { c, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const here = currentHref();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href: string) => href.includes('#') ? here === './index.html' : href === here;

  return (
    <header className="no-print">
      <div className="bg-forest text-paper">
        <div className="container-page flex items-center justify-between gap-4" style={{ minHeight: 34 }}>
          <span className="text-[12px] leading-[1.4] tracking-[0.02em]">{c.nav.utility}</span>
          <span className="hidden md:inline text-[12px] opacity-80 whitespace-nowrap">{c.nav.utilityAux}</span>
        </div>
      </div>

      <div className="sticky top-0 z-40 border-b border-line bg-parchment/95 backdrop-blur-sm">
        <div className="container-page flex items-center justify-between gap-4" style={{ minHeight: 78 }}>
          <a href="./index.html" className="flex items-center gap-2 text-forest no-underline shrink-0"
            aria-label={`${c.brand.name} — home`}>
            <DoorMark className="text-forest" />
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-[19px] tracking-tight whitespace-nowrap">{c.brand.name}</span>
              <span className="text-[9px] font-bold tracking-[0.13em] text-muted mt-1">{c.brand.descriptor}</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {c.nav.links.map((link) => (
              <a key={link.href} href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}
                className="text-[15px] font-medium text-forest no-underline hover:text-pine transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch />
            <a href={c.nav.cta.href} className="btn btn-primary hidden lg:inline-flex">
              {c.nav.cta.label} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="./quote.html" className="btn btn-primary lg:hidden" style={{ minHeight: 44, padding: '0 14px' }}>
              {lang === 'zh' ? '咨询' : 'Quote'}
            </a>
            <button type="button"
              className="lg:hidden inline-flex items-center justify-center border border-line rounded-[10px] bg-paper text-forest"
              style={{ minHeight: 44, minWidth: 44 }}
              aria-expanded={open} aria-controls="mobile-nav"
              aria-label={open ? c.nav.closeLabel : c.nav.menuLabel}
              onClick={() => setOpen((v) => !v)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div id="mobile-nav"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden border-t border-line bg-parchment">
              <nav aria-label="Mobile" className="container-page flex flex-col py-4">
                {c.nav.links.map((link) => (
                  <a key={link.href} href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="py-3 text-[16px] font-medium text-forest no-underline border-b border-line">
                    {link.label}
                  </a>
                ))}
                <a href={c.nav.cta.href} onClick={() => setOpen(false)} className="btn btn-primary mt-4">
                  {c.nav.cta.label} <ArrowRight size={17} aria-hidden="true" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
