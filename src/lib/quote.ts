/**
 * Quote guide logic: query parsing, typed branch fields, validation,
 * summary formatting and reset. Pure functions, no persistence, no network.
 * Option values are stable; labels come from the active language's content.
 */
import type { Option } from '../content';
import type { SiteContent } from '../i18n';

export type CoverageType = 'home' | 'auto' | 'life';
export type AgentChoice = 'none' | 'mara' | 'theo' | 'elena';
export type NextStep = 'Phone conversation' | 'Email conversation';
export type BestTime = 'Morning' | 'Afternoon' | 'Evening';

export interface QuoteAnswers {
  coverageType: CoverageType;
  zip: string;
  currentCoverage: string;
  agent: AgentChoice;
  priority: string;
  details: Record<string, string>;
  nextStep: string;
  bestTime: string;
}

const COVERAGE_VALUES: CoverageType[] = ['home', 'auto', 'life'];
const AGENT_VALUES: AgentChoice[] = ['none', 'mara', 'theo', 'elena'];

export interface QuerySelection { type: CoverageType; agent: AgentChoice }

/** Parse ?type= and ?agent=. Invalid or missing values default to home / no preference. */
export function parseQuery(search: string): QuerySelection {
  const params = new URLSearchParams(search);
  const rawType = params.get('type');
  const rawAgent = params.get('agent');
  return {
    type: COVERAGE_VALUES.includes(rawType as CoverageType) ? (rawType as CoverageType) : 'home',
    agent: AGENT_VALUES.includes(rawAgent as AgentChoice) ? (rawAgent as AgentChoice) : 'none',
  };
}

export function agentLabel(choice: AgentChoice, c: SiteContent): string {
  switch (choice) {
    case 'mara': return 'Mara Ellison';
    case 'theo': return 'Theo Bennett';
    case 'elena': return 'Elena Ruiz';
    default: return c.quotePage.reassurance.noPreference;
  }
}

export function coverageLabel(type: CoverageType, c: SiteContent): string {
  const option = c.quotePage.fields.coverageType.options.find((o) => o.value === type.charAt(0).toUpperCase() + type.slice(1));
  return option?.label ?? type;
}

/** Detail field definitions for the selected path (step 2). Values stable, labels localized. */
export interface DetailField { key: string; label: string; options: readonly Option[] }

export function detailFieldsFor(type: CoverageType, c: SiteContent): DetailField[] {
  const f = c.quotePage.fields;
  const base: DetailField[] = [];
  if (type === 'home') {
    base.push(
      { key: 'propertyType', label: f.home.propertyType.label, options: f.home.propertyType.options },
      { key: 'relationship', label: f.home.relationship.label, options: f.home.relationship.options },
      { key: 'yearBuilt', label: f.home.yearBuilt.label, options: f.home.yearBuilt.options },
    );
  } else if (type === 'auto') {
    base.push(
      { key: 'ownership', label: f.auto.ownership.label, options: f.auto.ownership.options },
      { key: 'usage', label: f.auto.usage.label, options: f.auto.usage.options },
      { key: 'mileage', label: f.auto.mileage.label, options: f.auto.mileage.options },
      { key: 'drivers', label: f.auto.drivers.label, options: f.auto.drivers.options },
    );
  } else {
    base.push(
      { key: 'goal', label: f.life.goal.label, options: f.life.goal.options },
      { key: 'amount', label: f.life.amount.label, options: f.life.amount.options },
      { key: 'age', label: f.life.age.label, options: f.life.age.options },
      { key: 'term', label: f.life.term.label, options: f.life.term.options },
    );
  }
  base.push({ key: 'priority', label: f.priority.label, options: f.priority.options });
  return base;
}

export function labelFor(options: readonly Option[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

export function createInitialAnswers(selection: QuerySelection): QuoteAnswers {
  return {
    coverageType: selection.type, zip: '', currentCoverage: '', agent: selection.agent,
    priority: '', details: {}, nextStep: '', bestTime: '',
  };
}

/** Validate only the fields visible for the current step. */
export function validateStep(step: number, answers: QuoteAnswers, c: SiteContent): Record<string, string> {
  const errors: Record<string, string> = {};
  const req = c.quotePage.errors.required;
  if (step === 1) {
    if (!answers.coverageType) errors.coverageType = req;
    if (!answers.zip.trim()) errors.zip = req;
    if (!answers.currentCoverage) errors.currentCoverage = req;
  } else if (step === 2) {
    for (const field of detailFieldsFor(answers.coverageType, c)) {
      if (field.key === 'priority') { if (!answers.priority) errors.priority = req; }
      else if (!answers.details[field.key]) errors[field.key] = req;
    }
  } else if (step === 3) {
    if (!answers.nextStep) errors.nextStep = req;
    if (!answers.bestTime) errors.bestTime = req;
  }
  return errors;
}

/** Build a human-readable plain-text summary in the active language. */
export function formatSummary(answers: QuoteAnswers, c: SiteContent): string {
  const L = c.quotePage.labels;
  const email = `hello@${c.brand.slug.replace(/-/g, '')}.example`;
  const lines: string[] = [
    c.brand.name,
    c.brand.promise,
    '',
    `${L.coveragePath}: ${coverageLabel(answers.coverageType, c)}`,
    `${L.zip}: ${answers.zip.trim()}`,
    `${L.currentCoverage}: ${labelFor(c.quotePage.fields.currentCoverage.options, answers.currentCoverage)}`,
    `${L.preferredAgent}: ${agentLabel(answers.agent, c)}`,
  ];
  for (const field of detailFieldsFor(answers.coverageType, c)) {
    const raw = field.key === 'priority' ? answers.priority : answers.details[field.key];
    if (raw) lines.push(`${field.label}: ${labelFor(field.options, raw)}`);
  }
  lines.push(
    '',
    `${L.nextStep}: ${labelFor(c.quotePage.fields.nextStep.options, answers.nextStep)}`,
    `${L.bestTime}: ${labelFor(c.quotePage.fields.bestTime.options, answers.bestTime)}`,
    '',
    `${c.contact.phoneDisplay} · ${email}`,
    c.contact.address,
    '',
    c.quotePage.complete.disclosure,
  );
  return lines.join('\n');
}

export function resetAnswers(selection: QuerySelection): QuoteAnswers {
  return createInitialAnswers(selection);
}
