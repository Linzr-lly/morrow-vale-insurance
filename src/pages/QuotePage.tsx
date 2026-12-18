import { ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { Reveal } from '../components/ui';
import QuoteWizard from '../components/QuoteWizard';
import { useI18n } from '../i18n';

export default function QuotePage() {
  const { c, lang } = useI18n();
  return (
    <>
      <a href="#main" className="skip-link">{lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>
      <SiteHeader />
      <main id="main">
        <section className="section-pad" style={{ paddingTop: 56, paddingBottom: 40 }}>
          <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-6 items-start">
            <div className="lg:col-span-7">
              <Reveal><span className="eyebrow">{c.quotePage.eyebrow}</span></Reveal>
              <Reveal delay={0.06}><h1 className="mt-4" style={{ fontSize: 'clamp(44px, 4.8vw, 66px)' }}>{c.quotePage.heading}</h1></Reveal>
              <Reveal delay={0.12}><p className="mt-5 lede">{c.quotePage.intro}</p></Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="bg-sage rounded-[14px] p-5 flex items-start gap-3">
                  <ShieldCheck size={22} aria-hidden="true" className="text-pine shrink-0 mt-0.5" />
                  <p className="text-[15px] leading-relaxed">{c.quotePage.privacyBar}</p>
                </div>
                <div className="card p-6 mt-4">
                  <p className="eyebrow">{c.quotePage.noticeCard.label}</p>
                  <p className="mt-3 font-display text-[22px]">{c.quotePage.noticeCard.body}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container-page">
            <h2 className="font-display text-[30px] mb-6">{c.quotePage.workspaceHeading}</h2>
            <QuoteWizard />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
