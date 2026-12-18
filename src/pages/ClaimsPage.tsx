import { ArrowRight, Phone, TriangleAlert } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { Reveal } from '../components/ui';
import DocTabs from '../components/DocTabs';
import Faq from '../components/Faq';
import { useI18n } from '../i18n';

export default function ClaimsPage() {
  const { c, lang } = useI18n();
  return (
    <>
      <a href="#main" className="skip-link">{lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>
      <SiteHeader />
      <main id="main">
        <section className="section-pad" style={{ paddingTop: 48, paddingBottom: 56 }}>
          <div className="container-page">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-6 items-start">
              <div className="lg:col-span-5">
                <Reveal><span className="eyebrow">{c.claimsPage.eyebrow}</span></Reveal>
                <Reveal delay={0.06}><h1 className="mt-4" style={{ fontSize: 'clamp(44px, 4.8vw, 66px)' }}>{c.claimsPage.heading}</h1></Reveal>
                <Reveal delay={0.12}><p className="mt-5 lede">{c.claimsPage.intro}</p></Reveal>
                <Reveal delay={0.18}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={c.claimsPage.primaryCta.href} className="btn btn-primary">
                      {c.claimsPage.primaryCta.label} <ArrowRight size={17} aria-hidden="true" />
                    </a>
                    <a href={c.claimsPage.secondaryCta.href} className="btn btn-outline">
                      <Phone size={17} aria-hidden="true" />{c.claimsPage.secondaryCta.label}
                    </a>
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-7">
                <Reveal delay={0.12}>
                  <img src={c.images.claims.src} alt={c.images.claims.alt}
                    style={{ objectPosition: c.images.claims.position }}
                    className="w-full h-[430px] object-cover rounded-[28px]" />
                </Reveal>
              </div>
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 rounded-[14px] border-l-4 border-clay bg-clay/10 px-5 py-4 flex items-start gap-3 text-[15px]">
                <TriangleAlert size={20} aria-hidden="true" className="text-clay shrink-0 mt-0.5" />
                {c.claimsPage.urgent}
              </p>
            </Reveal>
          </div>
        </section>

        <section id={c.claimsPage.firstSteps.id} className="section-pad bg-parchment">
          <div className="container-page">
            <div className="grid gap-6 lg:grid-cols-12 items-end">
              <div className="lg:col-span-4">
                <Reveal><span className="eyebrow">{c.claimsPage.firstSteps.eyebrow}</span></Reveal>
                <Reveal delay={0.06}><h2 className="mt-4">{c.claimsPage.firstSteps.heading}</h2></Reveal>
              </div>
              <div className="lg:col-span-8">
                <Reveal delay={0.12}><p className="text-[13px] text-muted">{c.claimsPage.firstSteps.note}</p></Reveal>
              </div>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {c.claimsPage.firstSteps.cards.map((card, i) => (
                <Reveal key={card.number} delay={i * 0.06}>
                  <article className="card p-7 h-full card-hover">
                    <span className="font-display text-[34px] text-clay leading-none">{card.number}</span>
                    <h3 className="mt-3 font-display text-[23px]">{card.title}</h3>
                    <p className="mt-2 text-[15px] text-muted leading-relaxed">{card.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad bg-paper">
          <div className="container-page">
            <div className="max-w-[64ch]">
              <Reveal><span className="eyebrow">{c.claimsPage.documents.eyebrow}</span></Reveal>
              <Reveal delay={0.06}><h2 className="mt-4">{c.claimsPage.documents.heading}</h2></Reveal>
              <Reveal delay={0.12}><p className="mt-4 lede">{c.claimsPage.documents.intro}</p></Reveal>
            </div>
            <Reveal delay={0.18}><div className="mt-10"><DocTabs /></div></Reveal>
          </div>
        </section>

        <section className="section-pad bg-parchment">
          <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <Reveal><span className="eyebrow">{c.claimsPage.process.eyebrow}</span></Reveal>
              <Reveal delay={0.06}><h2 className="mt-4">{c.claimsPage.process.heading}</h2></Reveal>
              <ol className="mt-8">
                {c.claimsPage.process.stages.map((s, i) => (
                  <Reveal key={s.number} delay={0.06 + i * 0.06}>
                    <li className="flex gap-4 py-5 border-b border-line">
                      <span className="w-10 h-10 rounded-full bg-sage text-pine font-bold flex items-center justify-center shrink-0 text-[14px]">{s.number}</span>
                      <div>
                        <h3 className="font-display text-[20px]">{s.title}</h3>
                        <p className="mt-1 text-[15px] text-muted">{s.body}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
              <p className="mt-5 text-[13px] text-muted">{c.claimsPage.process.note}</p>
            </div>
            <div className="lg:col-span-7"><Reveal delay={0.1}><Faq /></Reveal></div>
          </div>
        </section>

        <section className="on-dark bg-forest text-paper">
          <div className="container-page section-pad">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-6 items-center">
              <div className="lg:col-span-8">
                <Reveal><h2 className="text-paper">{c.claimsPage.contact.heading}</h2></Reveal>
                <Reveal delay={0.06}><p className="mt-4 text-[16px] text-paper/85 max-w-[70ch]">{c.claimsPage.contact.body}</p></Reveal>
              </div>
              <div className="lg:col-span-4">
                <Reveal delay={0.12}>
                  <div className="flex flex-col gap-3">
                    <a href={c.claimsPage.contact.cta.href} className="btn w-full justify-center" style={{ background: 'var(--sage)', color: 'var(--forest)' }}>
                      <Phone size={17} aria-hidden="true" />{c.claimsPage.contact.cta.label}
                    </a>
                    <a href={c.claimsPage.contact.secondaryCta.href} className="text-paper underline underline-offset-4 text-center hover:text-clay transition-colors">
                      {c.claimsPage.contact.secondaryCta.label}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
            <Reveal delay={0.18}><p className="mt-8 text-[13px] text-paper/65 border-t border-paper/20 pt-5">{c.claimsPage.contact.note}</p></Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
