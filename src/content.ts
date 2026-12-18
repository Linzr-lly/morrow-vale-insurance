/**
 * English content source (canonical structure).
 * Every visible string, option, review, agent, address, hour, contact detail,
 * FAQ and image path lives here. The Chinese file mirrors this exact shape.
 * Option values are stable identifiers; labels are what users see.
 */

export interface Option { value: string; label: string }
const opt = (...values: string[]): Option[] => values.map((v) => ({ value: v, label: v }));

export const brand = {
  name: 'Morrow & Vale Insurance',
  slug: 'morrow-vale',
  audience: 'homeowners, drivers, and growing families',
  serviceArea: 'Alder Grove and the west-side neighborhoods',
  promise: 'Clear choices. A real person in your corner.',
  descriptor: 'INDEPENDENT INSURANCE AGENCY',
} as const;

export const contact = {
  address: '418 Alder Grove Avenue, Suite 6',
  phoneDisplay: '(503) 555-0148',
  phoneHref: 'tel:+15035550148',
  email: 'hello@morrowvale.example',
  hours: [
    { label: 'Mon–Fri', value: '8:30 AM–6:00 PM' },
    { label: 'Sat', value: '9:00 AM–1:00 PM' },
  ],
} as const;

export const credit = {
  label: 'Template by VibeFather',
  href: 'https://vibefather.ai/t/insurance-agency-quote-website',
  enabled: true,
} as const;

export const nav = {
  utility: `Independent guidance for ${brand.audience} · ${brand.serviceArea}`,
  utilityAux: 'Mon–Fri 8:30–6 · Sat 9–1',
  links: [
    { label: 'Coverage', href: './index.html#coverage' },
    { label: 'How it works', href: './index.html#process' },
    { label: 'Agents', href: './index.html#agents' },
    { label: 'Claims help', href: './claims.html' },
  ],
  cta: { label: 'Start a quote', href: './quote.html' },
  menuLabel: 'Menu',
  closeLabel: 'Close menu',
} as const;

export const images = {
  hero: { src: './images/hero.webp', alt: 'A welcoming green house and garden in soft morning light', position: 'center 52%' },
  advisor: { src: './images/advisor.webp', alt: 'A fictional advisor having a relaxed conversation with clients at a wooden table', position: 'center 45%' },
  claims: { src: './images/claims.webp', alt: 'Fictional adult hands organizing blank papers and notes at a kitchen table', position: 'center 48%' },
  agents: {
    mara: { src: './images/agent-mara.webp', alt: 'Fictional agent Mara Ellison seated at a sunlit office table', position: 'center 26%' },
    theo: { src: './images/agent-theo.webp', alt: 'Fictional agent Theo Bennett standing beside a bright office window', position: 'center 26%' },
    elena: { src: './images/agent-elena.webp', alt: 'Fictional agent Elena Ruiz seated in a warm plant-filled office', position: 'center 26%' },
  },
} as const;

export const footer = {
  disclaimer: 'General information only. No coverage is offered or bound by this static demonstration, and quote summaries are not transmitted.',
  navTitle: 'Explore',
  contactTitle: 'Contact',
  links: [
    { label: 'Home', href: './index.html' },
    { label: 'Quote summary', href: './quote.html' },
    { label: 'Claims help', href: './claims.html' },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* HOME                                                                */
/* ------------------------------------------------------------------ */

export const heroSection = {
  eyebrow: 'INDEPENDENT · LOCAL · ON YOUR SIDE',
  heading: brand.promise,
  intro: `${brand.name} helps ${brand.audience} across ${brand.serviceArea} understand home, auto, and life coverage before making a decision. Bring your questions; leave with a clearer next step.`,
  primaryCta: { label: 'Start my quote', href: './quote.html' },
  secondaryCta: { label: 'Meet the agents', href: './index.html#agents' },
  facts: ['Home, auto, and life', 'Independent guidance', 'No-pressure conversations'],
  quickStart: {
    title: 'What would you like to protect?',
    options: [
      { title: 'Home', subtitle: 'House, condo, or rental', href: './quote.html?type=home', icon: 'house' },
      { title: 'Auto', subtitle: 'Car and daily driving', href: './quote.html?type=auto', icon: 'car' },
      { title: 'Life', subtitle: 'Family and future plans', href: './quote.html?type=life', icon: 'heart' },
    ],
  },
} as const;

export const coverageSection = {
  id: 'coverage',
  eyebrow: 'COVERAGE, IN PLAIN LANGUAGE',
  heading: 'Start with what you want to protect.',
  intro: 'You do not need to know the terminology before we talk. Choose a starting point and we will organize the questions.',
  cards: [
    {
      icon: 'house' as const,
      eyebrow: 'HOME AND RENTERS',
      title: 'A place to come back to',
      body: 'Explore options for the structure, belongings, and personal liability, whether you own a house, have a condo, or rent.',
      tags: ['Dwelling and belongings', 'Personal liability', 'Loss of use'],
      cta: { label: 'Start a home quote', href: './quote.html?type=home' },
    },
    {
      icon: 'car' as const,
      eyebrow: 'AUTO',
      title: 'For the everyday miles',
      body: 'Review liability, collision, comprehensive, and optional protection around how you actually drive.',
      tags: ['Liability', 'Collision and comprehensive', 'Roadside options'],
      cta: { label: 'Start an auto quote', href: './quote.html?type=auto' },
    },
    {
      icon: 'heart' as const,
      eyebrow: 'TERM LIFE',
      title: 'A little more certainty for your people',
      body: 'Talk through income support, mortgage goals, childcare, and final expenses without a one-size-fits-all recommendation.',
      tags: ['Income goals', 'Term length', 'Beneficiary planning'],
      cta: { label: 'Start a life quote', href: './quote.html?type=life' },
    },
  ],
  note: 'Coverage availability and definitions vary by policy and carrier. These summaries are general information, not a promise of coverage.',
} as const;

export const processSection = {
  id: 'process',
  eyebrow: 'HOW IT WORKS',
  heading: 'A conversation before a recommendation.',
  intro: 'An independent agent helps you frame the decision; the carrier still determines eligibility, pricing, and coverage.',
  imageCaption: 'Questions welcome. Fine print explained.',
  steps: [
    { number: '01', title: 'Tell us what matters', body: 'Share the home, drive, or family goal on your mind. The quote guide takes about two minutes with sample details.' },
    { number: '02', title: 'Compare the trade-offs', body: 'In a real agency conversation, your agent explains limits, deductibles, exclusions, and questions to ask each carrier.' },
    { number: '03', title: 'Choose your next step', body: 'Take your summary into a conversation, ask for clarification, or take time to think. There is no pressure to decide on the spot.' },
  ],
  cta: { label: 'Build my quote summary', href: './quote.html' },
} as const;

export interface AgentProfile {
  id: 'mara' | 'theo' | 'elena';
  name: string;
  specialty: string;
  bio: string;
  languages: string;
  image: { src: string; alt: string; position: string };
  ctaLabel: string;
}

export const agentsSection = {
  id: 'agents',
  eyebrow: 'PEOPLE YOU CAN TALK TO',
  heading: 'Different questions. A familiar person.',
  intro: 'Three fictional profile placeholders show how an agency can make expertise and communication style visible.',
  note: "Demo profiles with fictional portraits; replace them with your agency's own staff information and verified credentials.",
  agents: [
    { id: 'mara' as const, name: 'Mara Ellison', specialty: 'Residential & property guidance', bio: 'Turns dwelling limits and deductibles into side-by-side options that fit a real budget.', languages: 'English, Spanish', image: images.agents.mara, ctaLabel: 'Ask Mara' },
    { id: 'theo' as const, name: 'Theo Bennett', specialty: 'Auto & mobility guidance', bio: 'Helps everyday drivers compare usage, mileage, deductibles, and optional protection without jargon.', languages: 'English, Korean', image: images.agents.theo, ctaLabel: 'Ask Theo' },
    { id: 'elena' as const, name: 'Elena Ruiz', specialty: 'Life & family planning', bio: 'Makes term lengths and coverage goals easier to talk about in the seasons when families change.', languages: 'English, Spanish', image: images.agents.elena, ctaLabel: 'Ask Elena' },
  ] satisfies AgentProfile[],
} as const;

export const storiesSection = {
  eyebrow: 'SAMPLE CLIENT STORIES',
  heading: 'Good guidance sounds like this',
  intro: 'Illustrative examples of the kind of conversation an independent agent can have.',
  note: 'Illustrative reviews written for this demo; replace them with verified customer feedback before publishing an agency site.',
  reviews: [
    { quote: 'Mara drew two deductibles on a notepad and showed how each would affect our monthly budget. We finally understood the choice instead of just picking the lower price.', name: 'Nina and Paul R.', context: 'First-time homebuyers' },
    { quote: 'After a fender bender, Theo gave me a checklist and helped me find the claims number in my policy. I knew what to do next.', name: 'Celeste M.', context: 'Daily commuter' },
    { quote: 'We came in to talk about life insurance and left with questions that fit our new childcare budget. No pressure, just a clear conversation.', name: 'Jordan and Sam T.', context: 'New parents' },
  ],
} as const;

export const claimsPreview = {
  eyebrow: 'WHEN SOMETHING GOES WRONG',
  heading: 'Start with a calm checklist',
  body: "Get safe, document what happened, find your policy, and contact the carrier handling the claim. Our general guide helps you organize the next few steps without replacing your carrier's instructions.",
  steps: [
    { number: '01', title: 'Get to safety' },
    { number: '02', title: 'Document the scene' },
    { number: '03', title: 'Find your policy' },
    { number: '04', title: 'Report and ask questions' },
  ],
  cta: { label: 'Open the claims guide', href: './claims.html' },
  urgent: 'If anyone is in immediate danger, contact local emergency services first. This demo does not provide live claims support.',
} as const;

/* ------------------------------------------------------------------ */
/* QUOTE                                                               */
/* ------------------------------------------------------------------ */

export const quotePage = {
  eyebrow: 'YOUR QUOTE STARTER · ABOUT TWO MINUTES',
  heading: 'A few details. One clear summary',
  intro: `Prepare for a conversation with ${brand.name} by choosing a coverage path and answering a short set of questions. Use sample information only. This browser-only demo does not calculate a premium, check eligibility, bind coverage, or send a request.`,
  privacyBar: 'Your answers stay in this page until you choose to submit them. Nothing is sent by default, and no personal contact details are collected.',
  noticeCard: { label: 'NOT A BINDING QUOTE', body: 'A preparation tool for a real conversation' },
  workspaceHeading: 'Build your quote summary',
  steps: [
    { index: 1, label: 'Coverage' },
    { index: 2, label: 'Details' },
    { index: 3, label: 'Review' },
  ],
  reassurance: {
    selectedAgentLabel: 'Preferred agent',
    noPreference: 'No preference',
    title: 'About this tool',
    doesTitle: 'What this tool does',
    does: 'Helps you organize answers for a real conversation with an independent agent.',
    doesNotTitle: 'What it does not do',
    doesNot: 'It does not calculate a premium, check eligibility, bind coverage, or send a request.',
    note: 'Nothing is submitted. Your answers live only in this page.',
  },
  fields: {
    coverageType: { label: 'Coverage type', options: opt('Home', 'Auto', 'Life'), help: '' },
    zip: { label: 'ZIP or postal code', help: 'Use a fictional code for this demo', placeholder: 'e.g. 97201' },
    currentCoverage: { label: 'Current coverage', options: opt('Yes', 'No', 'Not sure') },
    preferredAgent: { label: 'Preferred agent' },
    priority: { label: 'What matters most right now?', options: opt('Lower monthly cost', 'Balanced cost and protection', 'Broader protection', 'Not sure') },
    home: {
      propertyType: { label: 'Property type', options: opt('Single-family home', 'Condo', 'Rental unit') },
      relationship: { label: 'Relationship to home', options: opt('Own', 'Rent') },
      yearBuilt: { label: 'Year built', options: opt('Before 1970', '1970–1999', '2000–2014', '2015 or newer') },
    },
    auto: {
      ownership: { label: 'Vehicle ownership', options: opt('Own outright', 'Financed', 'Leased') },
      usage: { label: 'Primary use', options: opt('Commuting', 'Personal errands', 'Mixed personal and business') },
      mileage: { label: 'Annual mileage', options: opt('Under 5,000', '5,000–12,000', '12,001–20,000', 'Over 20,000') },
      drivers: { label: 'Licensed drivers', options: opt('1', '2', '3 or more') },
    },
    life: {
      goal: { label: 'Coverage goal', options: opt('Income support', 'Mortgage or housing', 'Childcare or education', 'Final expenses', 'Not sure') },
      amount: { label: 'Coverage amount', options: opt('$100,000–$250,000', '$250,001–$500,000', '$500,001–$1,000,000', 'Over $1,000,000', 'Not sure') },
      age: { label: 'Age range', options: opt('18–29', '30–39', '40–49', '50–59', '60 or older') },
      term: { label: 'Preferred term', options: opt('10 years', '20 years', '30 years', 'Not sure') },
    },
    nextStep: { label: 'Preferred next step', options: opt('Phone conversation', 'Email conversation') },
    bestTime: { label: 'Best time', options: opt('Morning', 'Afternoon', 'Evening') },
  },
  review: { editLabel: 'Edit' },
  actions: { continue: 'Continue', back: 'Back', create: 'Create my summary' },
  errors: { summaryTitle: 'Please review the highlighted fields.', required: 'This field is required.', chooseOne: 'Please choose an option.' },
  complete: {
    eyebrow: 'SUMMARY READY · NOTHING SENT',
    heading: 'Your conversation starter is ready',
    disclosure: `This summary is not an insurance quote and does not bind coverage. Your answers stay in this page until you choose to submit them. Contact ${brand.name} directly to discuss real options.`,
    submit: {
      title: 'Send it to the agency?',
      body: 'Optional. Submitting saves this summary to the agency inbox; it is still not a quote, application, or request for coverage. No name or contact details are collected.',
      button: 'Submit summary',
      submitting: 'Submitting…',
      success: 'Received',
      successBody: 'Your summary was saved. Reference:',
      errorPrefix: 'Could not submit',
      editAfterSend: 'You can still edit or copy your summary below.',
    },
    copy: 'Copy summary',
    copied: 'Summary copied',
    print: 'Print summary',
    edit: 'Edit answers',
    reset: 'Start over',
    resetConfirm: 'Clear all answers and start over? Your current summary will be lost.',
  },
  labels: {
    coveragePath: 'Coverage path',
    zip: 'ZIP / postal code',
    currentCoverage: 'Current coverage',
    preferredAgent: 'Preferred agent',
    nextStep: 'Preferred next step',
    bestTime: 'Best time',
    stepOf: (step: number) => `STEP ${step} OF 3`,
    step1: 'Choose your starting point',
    step2: 'A few more details',
    step3: 'Review your answers',
    progress: (step: number) => `Step ${step} of 3`,
    percentComplete: 'percent complete',
    about: 'About this tool',
  },
} as const;

/* ------------------------------------------------------------------ */
/* CLAIMS                                                              */
/* ------------------------------------------------------------------ */

export const claimsPage = {
  eyebrow: 'CLAIMS HELP · GENERAL GUIDANCE',
  heading: 'A calm checklist for a stressful moment',
  intro: `Start with safety, then organize what your carrier may need. ${brand.name} can help you understand the process, but the carrier handling your policy provides claim instructions and makes coverage decisions.`,
  primaryCta: { label: 'Start with the first steps', href: './claims.html#first-steps' },
  secondaryCta: { label: 'Call the sample agency', href: contact.phoneHref },
  urgent: 'If anyone is hurt or in danger, contact local emergency services before worrying about documents.',
  firstSteps: {
    id: 'first-steps',
    eyebrow: 'THE FIRST FEW STEPS',
    heading: 'Take one thing at a time',
    note: 'Requirements differ by policy, carrier, and location. This checklist is general information, not legal or coverage advice.',
    cards: [
      { number: '01', title: 'Make sure everyone is safe', body: 'Move to a safe place if possible and contact emergency services when needed.' },
      { number: '02', title: 'Prevent further damage only if safe', body: "Follow emergency guidance and your carrier's instructions. Do not take risks to protect property." },
      { number: '03', title: 'Document what happened', body: 'When safe, take photos, write down what you remember, and keep relevant names and receipts. Avoid guessing or admitting fault.' },
      { number: '04', title: 'Find the policy and report', body: 'Locate the declarations page and claims contact, notify the carrier promptly, and ask what they need next.' },
    ],
  },
  documents: {
    eyebrow: 'A PLACE TO START',
    heading: 'Gather what applies to you',
    intro: 'Use the tabs to view a general document checklist. Your carrier may ask for more, fewer, or different items.',
    keepNote: 'Keep originals unless the carrier asks for them, and make copies for your records.',
    checklistLabel: 'checklist',
    tabs: [
      { id: 'home' as const, label: 'Home', items: ['Policy declarations page', 'Photos or video of damage', 'A simple damaged-item inventory', 'Repair or cleanup estimates', 'Receipts for emergency work or temporary expenses'] },
      { id: 'auto' as const, label: 'Auto', items: ['Driver and vehicle information', 'Other party and witness details when available', 'Photos of vehicles and the scene', 'Police report details if applicable', 'Repair estimates and towing receipts'] },
      { id: 'life' as const, label: 'Life', items: ['Policy number and carrier contact', 'Certified death certificate', 'Claimant identification', 'Carrier claim forms', 'Beneficiary information requested by the carrier'] },
    ],
  },
  process: {
    eyebrow: 'WHAT USUALLY COMES NEXT',
    heading: 'A process you can ask about',
    stages: [
      { number: '01', title: 'Report', body: 'Share the basic incident details with the carrier.' },
      { number: '02', title: 'Review', body: 'The carrier assigns its process and requests information.' },
      { number: '03', title: 'Assessment', body: 'Damage, documentation, and policy terms are evaluated as applicable.' },
      { number: '04', title: 'Resolution', body: 'The carrier explains its decision and any next steps.' },
    ],
    note: 'Timelines and requirements vary; no estimated days are shown and no outcome is promised.',
    faqs: [
      { q: 'Should I file a claim?', a: 'If you are unsure, contact the carrier or your agent to discuss the situation. Ask how a formal claim is opened before assuming a conversation creates one.' },
      { q: 'Will filing a claim raise my premium?', a: 'It depends on the policy, carrier, location, claim, and underwriting rules. No one should promise an answer before the carrier reviews it.' },
      { q: 'What if I do not have every document?', a: 'Start with what you have and ask the carrier for a specific missing-item list and safe submission method.' },
      { q: 'Can I choose my own repair shop?', a: 'Rules and network options vary. Ask the carrier how estimates, shop choice, and guarantees work under your policy and local requirements.' },
      { q: 'What can an independent agent do during a claim?', a: 'An agent may help explain the process and communication steps, but the carrier manages the claim and determines coverage.' },
    ],
  },
  contact: {
    heading: 'Bring your questions to a real conversation',
    body: 'For this fictional agency demo, use the sample contact details to see the intended layout. A production agency must replace them with its own monitored phone, secure document instructions, and after-hours carrier information.',
    cta: { label: 'Call (503) 555-0148', href: contact.phoneHref },
    secondaryCta: { label: 'Prepare a quote summary', href: './quote.html' },
    note: 'Do not upload claim documents to this static demo. Nothing here provides emergency response or live claim status.',
  },
} as const;

export const pageTitles = {
  home: 'Morrow & Vale Insurance — Independent guidance in Alder Grove',
  quote: 'Build a quote summary — Morrow & Vale Insurance',
  claims: 'Claims help — Morrow & Vale Insurance',
} as const;

// Canonical record type shared by both languages
export type SiteContent = typeof import('./content');
