export type ModuleGroupId = 'case-management' | 'reports' | 'signal' | 'shared-data';

export interface PlatformModule {
  id: string;
  slug: string;
  name: string;
  abbreviation: string;
  group: ModuleGroupId;
  groupLabel: string;
  path: string;
  summary: string;
  isCore: boolean;
  taskLabel?: string;
}

export interface DomainItem {
  id: string;
  slug: string;
  name: string;
  path: string;
  summary: string;
  primaryModuleSlug: string;
  primaryModuleName: string;
  taskPrompt: string;
  iconKey:
    | 'human'
    | 'animal'
    | 'device'
    | 'cosmetic'
    | 'complaint'
    | 'affairs'
    | 'inquiry'
    | 'error';
}

export interface InteractLinkItem {
  id: string;
  title: string;
  category: 'Webinars' | 'Case studies' | 'Events' | 'Podcasts' | 'Insights' | 'Publications' | 'News';
  path: string;
  summary: string;
  dateLabel: string;
  statusLabel: string;
  ctaLabel: string;
}

export interface NavMenuItem {
  label: string;
  path: string;
  description: string;
}

export const MODULE_GROUPS: { id: ModuleGroupId; label: string; task: string; description: string }[] = [
  {
    id: 'case-management',
    label: 'PV Case Management',
    task: 'Manage cases',
    description: 'Intake, exchange, follow-up, and case review.',
  },
  {
    id: 'reports',
    label: 'PV Reports',
    task: 'Prepare reports',
    description: 'Aggregate reporting, quality oversight, and publishing.',
  },
  {
    id: 'signal',
    label: 'PV Signal',
    task: 'Detect signals',
    description: 'Signal review, risk plans, and safety analytics.',
  },
  {
    id: 'shared-data',
    label: 'Shared data',
    task: 'Unify safety data',
    description: 'Common foundation across every workflow.',
  },
];

export const PLATFORM_MODULES: PlatformModule[] = [
  // PV Case Management (4)
  {
    id: 'MOD-01',
    slug: 'pv-case-management',
    name: 'PV Case Management',
    abbreviation: 'PVCM',
    group: 'case-management',
    groupLabel: 'PV Case Management',
    path: '/platform/pv-case-management/',
    summary: 'Follow each case from receipt through follow-up and review.',
    isCore: true,
    taskLabel: 'Manage cases',
  },
  {
    id: 'MOD-02',
    slug: 'pv-triage',
    name: 'PV Triage',
    abbreviation: 'PVT',
    group: 'case-management',
    groupLabel: 'PV Case Management',
    path: '/platform/pv-triage/',
    summary: 'Screen incoming safety reports and route priorities clearly.',
    isCore: false,
  },
  {
    id: 'MOD-03',
    slug: 'pv-gateway',
    name: 'PV Gateway',
    abbreviation: 'PVG',
    group: 'case-management',
    groupLabel: 'PV Case Management',
    path: '/platform/pv-gateway/',
    summary: 'Exchange electronic safety messages with tracked acknowledgements.',
    isCore: false,
  },
  {
    id: 'MOD-04',
    slug: 'pv-portal',
    name: 'PV Portal',
    abbreviation: 'PVP',
    group: 'case-management',
    groupLabel: 'PV Case Management',
    path: '/platform/pv-portal/',
    summary: 'Collect missing follow-up details directly into case review.',
    isCore: false,
  },
  // PV Reports (5)
  {
    id: 'MOD-05',
    slug: 'pv-reports',
    name: 'PV Reports',
    abbreviation: 'PVR',
    group: 'reports',
    groupLabel: 'PV Reports',
    path: '/platform/pv-reports/',
    summary: 'Prepare periodic aggregate summaries and ad hoc safety queries.',
    isCore: true,
    taskLabel: 'Prepare reports',
  },
  {
    id: 'MOD-06',
    slug: 'pv-central',
    name: 'PV Central',
    abbreviation: 'PVC',
    group: 'reports',
    groupLabel: 'PV Reports',
    path: '/platform/pv-central/',
    summary: 'Monitor pending workload and deadlines across reporting teams.',
    isCore: false,
  },
  {
    id: 'MOD-07',
    slug: 'pv-quality',
    name: 'PV Quality',
    abbreviation: 'PVQ',
    group: 'reports',
    groupLabel: 'PV Reports',
    path: '/platform/pv-quality/',
    summary: 'Trace quality findings, owners, and documented resolutions.',
    isCore: false,
  },
  {
    id: 'MOD-08',
    slug: 'pv-publisher',
    name: 'PV Publisher',
    abbreviation: 'PVPUB',
    group: 'reports',
    groupLabel: 'PV Reports',
    path: '/platform/pv-publisher/',
    summary: 'Connect source tables to structured reports and final output.',
    isCore: false,
  },
  {
    id: 'MOD-09',
    slug: 'pv-agreements',
    name: 'PV Agreements',
    abbreviation: 'PVA',
    group: 'reports',
    groupLabel: 'PV Reports',
    path: '/platform/pv-agreements/',
    summary: 'Track partner obligations, due dates, and assigned roles.',
    isCore: false,
  },
  // PV Signal (4)
  {
    id: 'MOD-10',
    slug: 'pv-signal',
    name: 'PV Signal',
    abbreviation: 'PVS',
    group: 'signal',
    groupLabel: 'PV Signal',
    path: '/platform/pv-signal/',
    summary: 'Review alerts, supporting cases, and recorded dispositions.',
    isCore: true,
    taskLabel: 'Detect signals',
  },
  {
    id: 'MOD-11',
    slug: 'pv-risk-manager',
    name: 'PV Risk Manager',
    abbreviation: 'PVRM',
    group: 'signal',
    groupLabel: 'PV Signal',
    path: '/platform/pv-risk-manager/',
    summary: 'Pair identified risks with mitigation actions and follow-up.',
    isCore: false,
  },
  {
    id: 'MOD-12',
    slug: 'pv-analytics',
    name: 'PV Analytics',
    abbreviation: 'PVAN',
    group: 'signal',
    groupLabel: 'PV Signal',
    path: '/platform/pv-analytics/',
    summary: 'Compare populations and periods with transparent summaries.',
    isCore: false,
  },
  {
    id: 'MOD-13',
    slug: 'pv-clinical',
    name: 'PV Clinical',
    abbreviation: 'PVCL',
    group: 'signal',
    groupLabel: 'PV Signal',
    path: '/platform/pv-clinical/',
    summary: 'Support clinical trial safety review across study groups.',
    isCore: false,
  },
  // Shared data (1)
  {
    id: 'MOD-14',
    slug: 'pv-datahub',
    name: 'PV DataHub',
    abbreviation: 'PVDH',
    group: 'shared-data',
    groupLabel: 'Shared data',
    path: '/platform/pv-datahub/',
    summary: 'Connect safety data sources to reporting and signal review.',
    isCore: false,
  },
];

export const CORE_PRODUCTS = PLATFORM_MODULES.filter((m) => m.isCore);

export const DOMAINS: DomainItem[] = [
  {
    id: 'DOM-01',
    slug: 'human-health',
    name: 'Human Health',
    path: '/solutions/human-health/',
    summary: 'Suspected adverse events and follow-up review.',
    primaryModuleSlug: 'pv-case-management',
    primaryModuleName: 'PV Case Management',
    taskPrompt: 'Capture event details and route follow-up.',
    iconKey: 'human',
  },
  {
    id: 'DOM-02',
    slug: 'animal-health',
    name: 'Animal Health',
    path: '/solutions/animal-health/',
    summary: 'Veterinary safety reports across species.',
    primaryModuleSlug: 'pv-case-management',
    primaryModuleName: 'PV Case Management',
    taskPrompt: 'Track species reaction and next action.',
    iconKey: 'animal',
  },
  {
    id: 'DOM-03',
    slug: 'medical-devices',
    name: 'Medical Devices',
    path: '/solutions/medical-devices/',
    summary: 'Device incidents and intake prioritization.',
    primaryModuleSlug: 'pv-triage',
    primaryModuleName: 'PV Triage',
    taskPrompt: 'Prioritize model incidents for review.',
    iconKey: 'device',
  },
  {
    id: 'DOM-04',
    slug: 'cosmetovigilance',
    name: 'Cosmetovigilance',
    path: '/solutions/cosmetovigilance/',
    summary: 'Product reaction tracking and signal review.',
    primaryModuleSlug: 'pv-signal',
    primaryModuleName: 'PV Signal',
    taskPrompt: 'Assess recurring product reactions.',
    iconKey: 'cosmetic',
  },
  {
    id: 'DOM-05',
    slug: 'product-safety-complaints',
    name: 'Product Safety & Complaints',
    path: '/solutions/product-safety-complaints/',
    summary: 'Quality complaints linked to safety concerns.',
    primaryModuleSlug: 'pv-quality',
    primaryModuleName: 'PV Quality',
    taskPrompt: 'Trace product defects to resolution.',
    iconKey: 'complaint',
  },
  {
    id: 'DOM-06',
    slug: 'medical-affairs',
    name: 'Medical Affairs',
    path: '/solutions/medical-affairs/',
    summary: 'Scientific inquiries and comparative analysis.',
    primaryModuleSlug: 'pv-analytics',
    primaryModuleName: 'PV Analytics',
    taskPrompt: 'Support evidence questions with data.',
    iconKey: 'affairs',
  },
  {
    id: 'DOM-07',
    slug: 'medical-inquiries',
    name: 'Medical Inquiries',
    path: '/solutions/medical-inquiries/',
    summary: 'Information requests with safety follow-up.',
    primaryModuleSlug: 'pv-portal',
    primaryModuleName: 'PV Portal',
    taskPrompt: 'Collect follow-up items cleanly.',
    iconKey: 'inquiry',
  },
  {
    id: 'DOM-08',
    slug: 'medication-errors',
    name: 'Medication Errors',
    path: '/solutions/medication-errors/',
    summary: 'Dosing error comparison and reporting.',
    primaryModuleSlug: 'pv-reports',
    primaryModuleName: 'PV Reports',
    taskPrompt: 'Compare intended and reported doses.',
    iconKey: 'error',
  },
];

export const PVONE_LINKS: NavMenuItem[] = [
  {
    label: 'PVOne.AI Overview',
    path: '/pvone-ai/',
    description: 'One intelligence layer across cases, reporting, and signals.',
  },
  {
    label: 'AI Agents',
    path: '/pvone-ai/agents/',
    description: 'Workflow agents with triggers, outputs, and human review points.',
  },
  {
    label: 'AI Governance',
    path: '/pvone-ai/governance/',
    description: 'Traceable suggestion history, reviewer edits, and final decisions.',
  },
];

export const INTERACT_LINKS: NavMenuItem[] = [
  {
    label: 'Webinars',
    path: '/webinars/',
    description: 'Scheduled sessions and captioned replays.',
  },
  {
    label: 'Case Studies',
    path: '/case-studies/',
    description: 'Customer evidence pending client approval.',
  },
  {
    label: 'Events',
    path: '/events/',
    description: 'Upcoming and past industry gatherings.',
  },
  {
    label: 'Podcasts',
    path: '/podcasts/',
    description: 'Audio conversations with full transcripts.',
  },
  {
    label: 'Insights',
    path: '/insights/',
    description: 'Topic-tagged articles from safety specialists.',
  },
  {
    label: 'Publications',
    path: '/publications/',
    description: 'Downloadable briefs and reference papers.',
  },
  {
    label: 'News',
    path: '/news/',
    description: 'Dated company and platform announcements.',
  },
];

export const COMPANY_LINKS: NavMenuItem[] = [
  {
    label: 'About RxLogix',
    path: '/company/',
    description: 'Purpose, milestones, and global presence.',
  },
  {
    label: 'Leadership',
    path: '/leadership/',
    description: 'Executive profiles pending client approval.',
  },
  {
    label: 'Locations',
    path: '/locations/',
    description: 'Regional office directory and contact paths.',
  },
  {
    label: 'Careers',
    path: '/careers/',
    description: 'Open roles filtered by team and region.',
  },
  {
    label: 'Partners',
    path: '/partners/',
    description: 'Collaboration paths and partner inquiries.',
  },
  {
    label: 'Contact',
    path: '/contact/',
    description: 'Routed destinations for sales, support, and safety.',
  },
];

export const VALUE_LINKS: NavMenuItem[] = [
  { label: 'Why RxLogix', path: '/why-rxlogix/', description: 'Platform breadth and business differentiators.' },
  { label: 'Build vs. Buy', path: '/build-vs-buy/', description: 'Operational and validation comparisons.' },
  { label: 'Ownership Costs', path: '/ownership-costs/', description: 'One-time and recurring cost structure.' },
  { label: 'ROI', path: '/roi/', description: 'Structured business case templates.' },
  { label: 'Regulatory Adoption', path: '/regulatory-adoption/', description: 'Approved regulator references when cleared.' },
  { label: 'Innovation', path: '/innovation/', description: 'Dated release history by module.' },
  { label: 'Trust Center', path: '/trust/', description: 'Hosting, security, and validation overview.' },
];

export const EQUATION_ITEMS = [
  {
    value: '3',
    label: 'Core Products',
    path: '/platform/#core-products',
    description: 'Case management, reporting, and signal detection.',
  },
  {
    value: '14',
    label: 'Connected Modules',
    path: '/platform/#modules',
    description: 'Full modular list built on shared data.',
  },
  {
    value: '8',
    label: 'Domains',
    path: '/solutions/',
    description: 'Human, animal, device, cosmetic, and clinical safety.',
  },
  {
    value: '1',
    label: 'Intelligence Layer',
    path: '/pvone-ai/',
    description: 'PVOne.AI supporting human reviewers across workflows.',
  },
];

export const HOMEPAGE_WHATS_NEW: InteractLinkItem[] = [
  {
    id: 'RES-03',
    title: 'Sample Webinar: Reviewing Periodic Safety Reports',
    category: 'Webinars',
    path: '/webinars/',
    summary: 'Synthetic placeholder session illustrating registration and captioned replay structure.',
    dateLabel: 'Synthetic schedule · Simulated CMS',
    statusLabel: 'Pending client approval',
    ctaLabel: 'View webinars',
  },
  {
    id: 'RES-04',
    title: 'Sample Event: Regional Drug Safety Briefing',
    category: 'Events',
    path: '/events/',
    summary: 'Placeholder listing demonstrating upcoming event sorting and venue layout.',
    dateLabel: 'Synthetic schedule · Simulated CMS',
    statusLabel: 'Pending client approval',
    ctaLabel: 'View events',
  },
  {
    id: 'RES-08',
    title: 'Sample Update: Unified Module Navigation Release',
    category: 'News',
    path: '/news/',
    summary: 'Example announcement slot showing dated release cards linked to Interact.',
    dateLabel: 'Synthetic update · Simulated CMS',
    statusLabel: 'Pending client approval',
    ctaLabel: 'View news',
  },
];

export const HOMEPAGE_INTROS = {
  hero: 'Explore one modular platform across case intake, reporting, and signal review—supported by human-reviewed intelligence.',
  equation: 'Four linked views show how RxLogix connects core products, modules, safety domains, and intelligence.',
  coreProducts: 'Start directly with the safety task your team handles every day.',
  domains: 'Choose a safety or medical domain to see its recommended starting workflow.',
  aiExample: 'PVOne.AI suggests structured details. Your safety reviewer edits, verifies, and records every final decision.',
  businessValue: 'Verified efficiency, productivity, and return on investment metrics publish here after formal claims approval.',
  globalTrust: 'Authorized regulator references, customer logos, and current certifications appear here with active client permissions.',
  successStories: 'Documented customer outcomes appear here once approved case studies are linked from Interact.',
  whatsNew: 'Browse sample announcements, webinars, and events managed through the simulated CMS workflow.',
  closing: 'See how RxLogix fits your safety workflow in a focused demonstration.',
};

export const BRAND_FILM_TRANSCRIPT = [
  {
    time: '00:00',
    speaker: 'Narrator',
    text: 'Every medicine carries a promise of patient care. Behind every therapy stands a safety team monitoring real-world evidence.',
  },
  {
    time: '00:18',
    speaker: 'Narrator',
    text: 'You discover medicines. We power drug safety—connecting three core products and fourteen modules on one shared data foundation.',
  },
  {
    time: '00:42',
    speaker: 'Narrator',
    text: 'Manage cases from receipt to follow-up. Prepare aggregate reports with clear traceability. Detect signals across eight safety domains.',
  },
  {
    time: '01:05',
    speaker: 'Narrator',
    text: 'PVOne.AI drafts structured suggestions so qualified reviewers stay in control of every recorded safety decision.',
  },
];

export const FOOTER_PRIMARY_LINKS = [
  { label: 'Contact', path: '/contact/' },
  { label: 'Careers', path: '/careers/' },
  { label: 'Trust Center', path: '/trust/' },
  { label: 'Privacy', path: '/privacy/' },
  { label: 'Safety Reporting', path: '/safety-reporting/' },
];

export const COUNTRY_OPTIONS = [
  'United States',
  'India',
  'Japan',
  'United Kingdom',
  'Germany',
  'France',
  'Canada',
  'Other',
];
