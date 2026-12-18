import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { DoorMark } from './ui';

export default function SiteFooter() {
  const { c } = useI18n();
  const email = `hello@${c.brand.slug.replace(/-/g, '')}.example`;
  return (
    <footer className="no-print on-dark bg-forest text-paper">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <DoorMark className="text-clay" />
              <span className="font-display font-bold text-[24px]">{c.brand.name}</span>
            </div>
            <p className="mt-4 font-display text-[20px] leading-snug max-w-[36ch]">{c.brand.promise}</p>
            <p className="mt-5 text-[14px] leading-relaxed text-paper/75 max-w-[52ch]">{c.footer.disclaimer}</p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[12px] font-bold tracking-[0.13em] uppercase text-paper/70 font-sans">{c.footer.navTitle}</h2>
            <nav aria-label="Footer" className="mt-4 flex flex-col gap-3">
              {c.footer.links.map((l) => (
                <a key={l.href} href={l.href} className="inline-flex items-center gap-2 text-paper no-underline hover:text-clay transition-colors">
                  {l.label} <ArrowRight size={15} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[12px] font-bold tracking-[0.13em] uppercase text-paper/70 font-sans">{c.footer.contactTitle}</h2>
            <address className="mt-4 not-italic text-[15px] leading-relaxed text-paper/90">
              <a href={c.contact.phoneHref} className="text-paper no-underline hover:text-clay">{c.contact.phoneDisplay}</a><br />
              <a href={`mailto:${email}`} className="text-paper no-underline hover:text-clay">{email}</a><br />
              {c.contact.address}
            </address>
            <ul className="mt-3 text-[14px] text-paper/75 space-y-1">
              {c.contact.hours.map((h) => (
                <li key={h.label}><span className="font-semibold text-paper/90">{h.label}</span> · {h.value}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-paper/20 flex flex-wrap items-center justify-between gap-3 text-[13px] text-paper/70">
          <span>© {c.brand.name}</span>
          {c.credit.enabled && (
            <a href={c.credit.href} className="text-paper/70 no-underline hover:text-clay transition-colors">
              {c.credit.label}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
