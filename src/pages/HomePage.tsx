import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, House, Car, HeartPulse, ClipboardList } from 'lucide-react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { Reveal, Eyebrow } from '../components/ui';
import { useI18n } from '../i18n';

const iconMap = { house: House, car: Car, heart: HeartPulse };

function Hero() {
  const { c } = useI18n();
  const reduce = useReducedMotion();
  const ease = [0.22, 0.61, 0.36, 1] as const;
  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section className="section-pad" style={{ paddingTop: 48, paddingBottom: 88 }}>
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6 items-start">
          <div className="lg:col-span-5">
            <motion.div {...item(0)}><span className="eyebrow">{c.heroSection.eyebrow}</span></motion.div>
            <motion.h1 {...item(0.07)} className="mt-5">{c.heroSection.heading}</motion.h1>
            <motion.p {...item(0.14)} className="mt-6 lede">{c.heroSection.intro}</motion.p>
            <motion.div {...item(0.21)} className="mt-8 flex flex-wrap gap-3">
              <a href={c.heroSection.primaryCta.href} className="btn btn-primary">
                {c.heroSection.primaryCta.label} <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href={c.heroSection.secondaryCta.href} className="btn btn-outline">{c.heroSection.secondaryCta.label}</a>
            </motion.div>
            <motion.ul {...item(0.28)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-muted">
              {c.heroSection.facts.map((f) => (
                <li key={f} className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-clay" aria-hidden="true" />{f}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative">
              <span className="hidden lg:block absolute -top-4 -right-4 w-24 h-24 bg-clay rounded-tr-[28px] -z-10" aria-hidden="true" />
              <motion.img src={c.images.hero.src} alt={c.images.hero.alt}
                style={{ objectPosition: c.images.hero.position }}
                className="w-full object-cover rounded-[28px]"
                initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)', scale: 1.03 }}
                animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                transition={{ duration: 0.85, ease }} />
            </div>
            <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduce ? 0 : 0.7, ease }}
              className="relative lg:absolute lg:-bottom-9 lg:left-4 w-full lg:w-[390px] bg-paper border border-line rounded-[22px] p-6 mt-5 lg:mt-0 shadow-sm">
              <h2 className="font-display text-[22px]">{c.heroSection.quickStart.title}</h2>
              <div className="mt-4 grid gap-2">
                {c.heroSection.quickStart.options.map((opt) => {
                  const Icon = iconMap[opt.icon as keyof typeof iconMap];
                  return (
                    <a key={opt.title} href={opt.href}
                      className="flex items-center gap-3 p-3 rounded-[12px] border border-line no-underline text-forest hover:border-pine hover:bg-sage transition-colors">
                      <span className="w-10 h-10 rounded-[10px] bg-sage flex items-center justify-center text-pine shrink-0">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold">{opt.title}</span>
                        <span className="block text-[13px] text-muted">{opt.subtitle}</span>
                      </span>
                      <ArrowRight size={18} className="text-clay" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  const { c } = useI18n();
  return (
    <section id={c.coverageSection.id} className="section-pad bg-parchment">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 items-end">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>{c.coverageSection.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.06}><h2 className="mt-4">{c.coverageSection.heading}</h2></Reveal>
          </div>
          <div className="lg:col-span-7"><Reveal delay={0.12}><p className="lede">{c.coverageSection.intro}</p></Reveal></div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {c.coverageSection.cards.map((card, i) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap];
            return (
              <Reveal key={card.eyebrow} delay={i * 0.06}>
                <article className="card h-full flex flex-col p-7 card-hover">
                  <span className="w-12 h-12 rounded-[12px] bg-sage text-pine flex items-center justify-center">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-[12px] font-bold tracking-[0.13em] uppercase text-clay">{card.eyebrow}</p>
                  <h3 className="mt-2 font-display">{card.title}</h3>
                  <p className="mt-3 text-[15px] text-muted leading-relaxed">{card.body}</p>
                  <ul className="mt-5 border-t border-line pt-4 space-y-2">
                    {card.tags.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-[14px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-clay" aria-hidden="true" />{t}
                      </li>
                    ))}
                  </ul>
                  <a href={card.cta.href} className="inline-flex items-center gap-2 text-pine font-semibold no-underline hover:text-forest mt-auto pt-4">
                    {card.cta.label} <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.2}><p className="mt-8 text-[13px] text-muted max-w-[80ch]">{c.coverageSection.note}</p></Reveal>
      </div>
    </section>
  );
}

function Process() {
  const { c } = useI18n();
  return (
    <section id={c.processSection.id} className="section-pad bg-paper">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <Reveal><Eyebrow>{c.processSection.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.06}><h2 className="mt-4">{c.processSection.heading}</h2></Reveal>
            <Reveal delay={0.12}><p className="mt-5 lede">{c.processSection.intro}</p></Reveal>
            <Reveal delay={0.18}>
              <div className="mt-6 overflow-hidden rounded-[20px]">
                <img src={c.images.advisor.src} alt={c.images.advisor.alt}
                  style={{ objectPosition: c.images.advisor.position }} className="w-full aspect-[4/3] object-cover" />
              </div>
            </Reveal>
            <p className="mt-3 text-[13px] text-muted">{c.processSection.imageCaption}</p>
          </div>
          <div className="lg:col-span-6">
            <ol className="relative">
              {c.processSection.steps.map((s, i) => (
                <Reveal key={s.number} delay={0.06 + i * 0.06}>
                  <li className="relative pl-16 pb-10 border-l border-line ml-4 last:border-transparent">
                    <span className="absolute -left-4 top-0 font-display text-[34px] text-clay leading-none">{s.number}</span>
                    <h3 className="font-display text-[24px]">{s.title}</h3>
                    <p className="mt-2 text-[15px] text-muted leading-relaxed">{s.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.3}>
              <a href={c.processSection.cta.href} className="btn btn-primary mt-2">
                {c.processSection.cta.label} <ArrowRight size={17} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Agents() {
  const { c, lang } = useI18n();
  return (
    <section id={c.agentsSection.id} className="section-pad bg-parchment">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>{c.agentsSection.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.06}><h2 className="mt-4">{c.agentsSection.heading}</h2></Reveal>
          </div>
          <div className="lg:col-span-5"><Reveal delay={0.12}><p className="lede">{c.agentsSection.intro}</p></Reveal></div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {c.agentsSection.agents.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <article className="card h-full flex flex-col overflow-hidden card-hover">
                <img src={a.image.src} alt={a.image.alt} style={{ objectPosition: a.image.position }}
                  className="w-full aspect-[3/4] object-cover rounded-t-[22px]" />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-[23px]">{a.name}</h3>
                  <p className="mt-1 text-[13px] font-bold tracking-wide text-clay uppercase">{a.specialty}</p>
                  <p className="mt-3 text-[15px] text-muted leading-relaxed">{a.bio}</p>
                  <p className="mt-4 text-[14px]"><span className="font-semibold">{lang === 'zh' ? '语言：' : 'Languages:'}</span> {a.languages}</p>
                  <a href={`./quote.html?agent=${a.id}`} className="btn btn-outline mt-5 w-full">{a.ctaLabel}</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}><p className="mt-8 text-[13px] text-muted max-w-[80ch]">{c.agentsSection.note}</p></Reveal>
      </div>
    </section>
  );
}

function Stories() {
  const { c } = useI18n();
  return (
    <section className="section-pad bg-sage">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Reveal><Eyebrow>{c.storiesSection.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="mt-4">{c.storiesSection.heading}</h2></Reveal>
          <Reveal delay={0.12}><p className="mt-5 text-[15px] text-muted">{c.storiesSection.intro}</p></Reveal>
        </div>
        <div className="lg:col-span-8 space-y-6">
          {c.storiesSection.reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <figure className="bg-paper rounded-[14px] p-7">
                <span className="font-display text-[52px] leading-none text-clay" aria-hidden="true">&ldquo;</span>
                <blockquote className="mt-2 font-sans text-[20px] leading-[1.55]">{r.quote}</blockquote>
                <figcaption className="mt-5 pt-4 border-t-2 border-clay/40 text-[14px]">
                  <span className="font-bold">{r.name}</span><span className="text-muted"> · {r.context}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
          <p className="text-[12px] text-muted">{c.storiesSection.note}</p>
        </div>
      </div>
    </section>
  );
}

function ClaimsPreview() {
  const { c } = useI18n();
  return (
    <section className="on-dark bg-forest text-paper">
      <div className="container-page section-pad grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Reveal><span className="eyebrow text-clay">{c.claimsPreview.eyebrow}</span></Reveal>
          <Reveal delay={0.06}><h2 className="mt-4">{c.claimsPreview.heading}</h2></Reveal>
          <Reveal delay={0.12}><p className="mt-5 text-[16px] leading-relaxed text-paper/85 max-w-[56ch]">{c.claimsPreview.body}</p></Reveal>
          <Reveal delay={0.18}>
            <a href={c.claimsPreview.cta.href} className="btn btn-clay mt-7">
              {c.claimsPreview.cta.label} <ArrowRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            {c.claimsPreview.steps.map((s, i) => (
              <Reveal key={s.number} delay={0.06 + i * 0.06}>
                <div className="rounded-[14px] border border-paper/20 p-5 flex gap-4 items-start">
                  <span className="font-display text-[26px] text-clay leading-none">{s.number}</span>
                  <span className="font-semibold text-[16px]">{s.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-paper/70 flex items-start gap-2">
            <ClipboardList size={17} aria-hidden="true" className="shrink-0 mt-0.5 text-clay" />
            {c.claimsPreview.urgent}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { lang } = useI18n();
  return (
    <>
      <a href="#main" className="skip-link">{lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>
      <SiteHeader />
      <main id="main">
        <Hero /><Coverage /><Process /><Agents /><Stories /><ClaimsPreview />
      </main>
      <SiteFooter />
    </>
  );
}
