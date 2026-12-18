import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft, Copy, Printer, RotateCcw, CircleAlert, ShieldCheck } from 'lucide-react';
import type { Option } from '../content';
import { useI18n } from '../i18n';
import { copyText } from '../lib/clipboard';
import { submitQuote, SubmitError } from '../api';
import {
  parseQuery, createInitialAnswers, detailFieldsFor, validateStep,
  formatSummary, resetAnswers, agentLabel, coverageLabel, labelFor,
  type QuoteAnswers, type CoverageType, type AgentChoice, type QuerySelection,
} from '../lib/quote';

function StepHeading({ step, titleRef }: { step: number; titleRef: React.RefObject<HTMLHeadingElement> }) {
  const { c } = useI18n();
  const L = c.quotePage.labels;
  const title = step === 1 ? L.step1 : step === 2 ? L.step2 : L.step3;
  return (
    <div>
      <p className="eyebrow">{L.stepOf(step)}</p>
      <h2 ref={titleRef} tabIndex={-1} className="mt-2 font-display text-[28px] outline-none">{title}</h2>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="field-error" role="alert"><CircleAlert size={15} aria-hidden="true" />{message}</p>;
}

function RadioGroup({
  name, label, options, value, onChange, error, help,
}: {
  name: string; label: string; options: readonly Option[]; value: string;
  onChange: (v: string) => void; error?: string; help?: string;
}) {
  return (
    <fieldset className="mt-6">
      <legend className="field-label">{label}</legend>
      {help && <p className="text-[14px] text-muted mb-3">{help}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt.value} className="radio-card" data-selected={value === opt.value}>
            <input type="radio" name={name} value={opt.value} checked={value === opt.value}
              onChange={() => onChange(opt.value)} className="w-4 h-4 accent-pine" />
            <span className="text-[15px]">{opt.label}</span>
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}

export default function QuoteWizard() {
  const { c, lang } = useI18n();
  const selection: QuerySelection = useMemo(() => parseQuery(window.location.search), []);
  const [answers, setAnswers] = useState<QuoteAnswers>(() => createInitialAnswers(selection));
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const completeTitleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  const set = <K extends keyof QuoteAnswers>(key: K, value: QuoteAnswers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };
  const setDetail = (key: string, value: string) => {
    setAnswers((a) => ({ ...a, details: { ...a.details, [key]: value } }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  useEffect(() => { if (!done) titleRef.current?.focus(); }, [step, done]);
  useEffect(() => { if (done) completeTitleRef.current?.focus(); }, [done]);

  const focusFirstError = (errs: Record<string, string>) => {
    requestAnimationFrame(() => {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus();
    });
  };

  const goNext = () => {
    const errs = validateStep(step, answers, c);
    setErrors(errs);
    if (Object.keys(errs).length) { focusFirstError(errs); return; }
    setStep((s) => Math.min(3, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(1, s - 1));
  const createSummary = () => {
    const errs = validateStep(3, answers, c);
    setErrors(errs);
    if (Object.keys(errs).length) { focusFirstError(errs); return; }
    setDone(true);
  };
  const doReset = () => {
    if (!window.confirm(c.quotePage.complete.resetConfirm)) return;
    setAnswers(resetAnswers(selection)); setStep(1); setErrors({}); setDone(false); setCopied(false);
    setSubmitResult(null); setSubmitError(null);
    window.history.replaceState(null, '', window.location.pathname);
  };
  const doCopy = async () => {
    if (await copyText(formatSummary(answers, c))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const doSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    // 只发送稳定标识答案与文本摘要，不含姓名/邮箱/电话等任何个人身份信息
    const stableAnswers: Record<string, string> = {
      coverageType: answers.coverageType,
      currentCoverage: answers.currentCoverage,
      agent: answers.agent,
      priority: answers.priority,
      nextStep: answers.nextStep,
      bestTime: answers.bestTime,
      ...answers.details,
    };
    try {
      const result = await submitQuote({
        coverage_type: answers.coverageType,
        zip_code: answers.zip,
        language: lang,
        answers: stableAnswers,
        summary_text: formatSummary(answers, c),
      });
      setSubmitResult(result.reference);
    } catch (err) {
      const msg = err instanceof SubmitError ? err.message : c.quotePage.complete.submit.errorPrefix;
      setSubmitError(`${c.quotePage.complete.submit.errorPrefix}: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  const progress = step * 33;
  const details = detailFieldsFor(answers.coverageType, c);
  const L = c.quotePage.labels;

  const reassurance = (
    <aside className="card p-6" aria-label={L.about}>
      <p className="eyebrow">{c.quotePage.reassurance.selectedAgentLabel}</p>
      <p className="mt-2 font-display text-[20px]">{agentLabel(answers.agent, c)}</p>
      <div className="mt-6 border-t border-line pt-5">
        <h3 className="font-sans text-[14px] font-bold uppercase tracking-wide text-pine">{c.quotePage.reassurance.doesTitle}</h3>
        <p className="mt-2 text-[14px] text-muted">{c.quotePage.reassurance.does}</p>
      </div>
      <div className="mt-5">
        <h3 className="font-sans text-[14px] font-bold uppercase tracking-wide text-error">{c.quotePage.reassurance.doesNotTitle}</h3>
        <p className="mt-2 text-[14px] text-muted">{c.quotePage.reassurance.doesNot}</p>
      </div>
      <div className="mt-5 border-t border-line pt-5 text-[14px] text-muted space-y-1">
        <p><a href={c.contact.phoneHref} className="link-muted">{c.contact.phoneDisplay}</a></p>
        <p><a href={`mailto:hello@${c.brand.slug.replace(/-/g, '')}.example`} className="link-muted">{`hello@${c.brand.slug.replace(/-/g, '')}.example`}</a></p>
      </div>
      <p className="mt-5 flex items-start gap-2 text-[13px] text-muted">
        <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-pine" />
        {c.quotePage.reassurance.note}
      </p>
    </aside>
  );

  return (
    <>
      <div className="no-print grid gap-6 lg:grid-cols-12 lg:gap-6 items-end">
        <div className="lg:col-span-8">
          <ol className="flex gap-6" aria-label="Progress">
            {c.quotePage.steps.map((s) => (
              <li key={s.index} className="flex-1">
                <span className={`text-[13px] font-bold ${s.index === step ? 'text-forest' : 'text-muted'}`}>{s.index} {s.label}</span>
                <span className="block h-1.5 rounded-full bg-sage mt-2 overflow-hidden">
                  <span className="block h-full bg-clay transition-[width] duration-200" style={{ width: s.index <= step ? '100%' : '0%' }} />
                </span>
              </li>
            ))}
          </ol>
          <p className="sr-only" aria-live="polite">{L.progress(step)}. {progress} {L.percentComplete}.</p>
        </div>
        <div className="lg:col-span-4 lg:text-right text-[13px] text-muted">{progress}% {L.percentComplete}</div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-6 items-start">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key={`step-${step}`}
                initial={reduce ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: reduce ? 0 : 0.22 }}>
                <form ref={formRef} className="card p-6 md:p-8"
                  onSubmit={(e) => { e.preventDefault(); step < 3 ? goNext() : createSummary(); }} noValidate>
                  <StepHeading step={step} titleRef={titleRef} />
                  {Object.keys(errors).length > 0 && (
                    <div className="mt-5 rounded-[12px] border border-error bg-error/5 p-4 text-[14px] text-error" role="alert">
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <CircleAlert size={16} aria-hidden="true" />{c.quotePage.errors.summaryTitle}
                      </span>
                    </div>
                  )}

                  {step === 1 && (
                    <>
                      <RadioGroup name="coverageType" label={c.quotePage.fields.coverageType.label}
                        options={c.quotePage.fields.coverageType.options}
                        value={answers.coverageType.charAt(0).toUpperCase() + answers.coverageType.slice(1)}
                        onChange={(v) => set('coverageType', (v === 'Home' ? 'home' : v === 'Auto' ? 'auto' : 'life') as CoverageType)}
                        error={errors.coverageType} />
                      <fieldset className="mt-6">
                        <label htmlFor="zip" className="field-label">{c.quotePage.fields.zip.label}</label>
                        <p className="text-[14px] text-muted mb-2">{c.quotePage.fields.zip.help}</p>
                        <input id="zip" name="zip" className="field-control" value={answers.zip}
                          placeholder={c.quotePage.fields.zip.placeholder} aria-invalid={!!errors.zip}
                          onChange={(e) => set('zip', e.target.value)} />
                        <FieldError message={errors.zip} />
                      </fieldset>
                      <RadioGroup name="currentCoverage" label={c.quotePage.fields.currentCoverage.label}
                        options={c.quotePage.fields.currentCoverage.options} value={answers.currentCoverage}
                        onChange={(v) => set('currentCoverage', v)} error={errors.currentCoverage} />
                      <fieldset className="mt-6">
                        <label htmlFor="agent" className="field-label">{c.quotePage.fields.preferredAgent.label}</label>
                        <select id="agent" name="agent" className="field-control" value={answers.agent}
                          onChange={(e) => set('agent', e.target.value as AgentChoice)}>
                          <option value="none">{c.quotePage.reassurance.noPreference}</option>
                          <option value="mara">Mara Ellison</option>
                          <option value="theo">Theo Bennett</option>
                          <option value="elena">Elena Ruiz</option>
                        </select>
                      </fieldset>
                    </>
                  )}

                  {step === 2 && details.map((f) => (
                    <RadioGroup key={f.key} name={f.key} label={f.label} options={f.options}
                      value={f.key === 'priority' ? answers.priority : answers.details[f.key] || ''}
                      onChange={(v) => f.key === 'priority' ? set('priority', v) : setDetail(f.key, v)}
                      error={errors[f.key]} />
                  ))}

                  {step === 3 && (
                    <>
                      <dl className="mt-6 divide-y divide-line border-y border-line">
                        {[
                          [L.coveragePath, coverageLabel(answers.coverageType, c)],
                          [L.zip, answers.zip],
                          [L.currentCoverage, labelFor(c.quotePage.fields.currentCoverage.options, answers.currentCoverage)],
                          [L.preferredAgent, agentLabel(answers.agent, c)],
                          ...details.map((f): [string, string] => [f.label, labelFor(f.options, f.key === 'priority' ? answers.priority : answers.details[f.key] || '')]),
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-start justify-between gap-4 py-3">
                            <dt className="text-[14px] text-muted">{label}</dt>
                            <dd className="text-[15px] font-semibold text-right">{value}</dd>
                          </div>
                        ))}
                      </dl>
                      <RadioGroup name="nextStep" label={c.quotePage.fields.nextStep.label}
                        options={c.quotePage.fields.nextStep.options} value={answers.nextStep}
                        onChange={(v) => set('nextStep', v)} error={errors.nextStep} />
                      <RadioGroup name="bestTime" label={c.quotePage.fields.bestTime.label}
                        options={c.quotePage.fields.bestTime.options} value={answers.bestTime}
                        onChange={(v) => set('bestTime', v)} error={errors.bestTime} />
                    </>
                  )}

                  <div className="mt-8 flex items-center justify-between gap-3">
                    <button type="button" onClick={goBack} disabled={step === 1} className="btn btn-outline disabled:opacity-40">
                      <ArrowLeft size={17} aria-hidden="true" />{c.quotePage.actions.back}
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {step === 3 ? c.quotePage.actions.create : c.quotePage.actions.continue}
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div key="done" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.22 }} className="print-sheet">
                <div className="rounded-[22px] overflow-hidden border border-line bg-paper">
                  <div className="bg-sage px-6 py-5">
                    <p className="eyebrow">{c.quotePage.complete.eyebrow}</p>
                    <h2 ref={completeTitleRef} tabIndex={-1} className="mt-2 font-display text-[30px] outline-none">
                      {c.quotePage.complete.heading}
                    </h2>
                  </div>
                  <div className="p-6 md:p-8">
                    <pre className="whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-forest m-0">
                      {formatSummary(answers, c)}
                    </pre>
                    <p className="mt-6 rounded-[14px] bg-parchment border border-line p-4 text-[14px] text-muted">
                      {c.quotePage.complete.disclosure}
                    </p>

                    {/* 显式提交区：默认不发送，用户主动点击才提交 */}
                    <div className="mt-5 rounded-[14px] border border-pine bg-sage/40 p-5 no-print">
                      <h3 className="font-display text-[20px]">{c.quotePage.complete.submit.title}</h3>
                      <p className="mt-2 text-[14px] text-muted leading-relaxed">{c.quotePage.complete.submit.body}</p>
                      {submitResult === null ? (
                        <button type="button" onClick={doSubmit} disabled={submitting}
                          className="btn btn-primary mt-4 disabled:opacity-50">
                          {submitting ? c.quotePage.complete.submit.submitting : c.quotePage.complete.submit.button}
                          <ArrowRight size={17} aria-hidden="true" />
                        </button>
                      ) : (
                        <div className="mt-4 rounded-[12px] border border-pine bg-paper p-4">
                          <p className="font-semibold text-pine flex items-center gap-2">
                            <ShieldCheck size={18} aria-hidden="true" />{c.quotePage.complete.submit.success}
                          </p>
                          <p className="mt-1 text-[15px]">{c.quotePage.complete.submit.successBody} <strong>{submitResult}</strong></p>
                        </div>
                      )}
                      {submitError && (
                        <p className="field-error mt-3" role="alert">
                          <CircleAlert size={15} aria-hidden="true" />{submitError}
                        </p>
                      )}
                      <p className="sr-only" aria-live="polite">
                        {submitResult ? `${c.quotePage.complete.submit.success} ${submitResult}` : submitError || ''}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
                      <button type="button" onClick={doCopy} className="btn btn-primary">
                        <Copy size={17} aria-hidden="true" />{copied ? c.quotePage.complete.copied : c.quotePage.complete.copy}
                      </button>
                      <button type="button" onClick={() => window.print()} className="btn btn-outline">
                        <Printer size={17} aria-hidden="true" />{c.quotePage.complete.print}
                      </button>
                      <button type="button" onClick={() => { setDone(false); setStep(3); }} className="btn btn-outline">
                        <ArrowLeft size={17} aria-hidden="true" />{c.quotePage.complete.edit}
                      </button>
                      <button type="button" onClick={doReset} className="btn btn-outline">
                        <RotateCcw size={17} aria-hidden="true" />{c.quotePage.complete.reset}
                      </button>
                    </div>
                    <p className="sr-only" aria-live="polite">{copied ? c.quotePage.complete.copied : ''}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-4 no-print">
          <div className="lg:sticky lg:top-28">
            <details className="card p-4 lg:hidden">
              <summary className="cursor-pointer font-semibold">{L.about}</summary>
              <div className="mt-3">{reassurance}</div>
            </details>
            <div className="hidden lg:block">{reassurance}</div>
          </div>
        </div>
      </div>
    </>
  );
}
