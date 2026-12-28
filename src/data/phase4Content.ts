export interface WhyPillar {
  id: string;
  title: string;
  summary: string;
  visualMetricLabel: string;
  visualValue: string;
  evidenceLabel: string;
  evidencePath: string;
  statusNote: string;
}

export interface BuildVsBuyRow {
  id: string;
  category: string;
  buildCustom: string;
  rxlogixPlatform: string;
}

export interface BuildVsBuyAccordion {
  id: 'cost' | 'ongoing' | 'ai';
  title: string;
  question: string;
  buildAnswer: string;
  buyAnswer: string;
}

export interface OwnershipCostLine {
  category: string;
  buildOneTime: string;
  buildRecurring: string;
  subscriptionOneTime: string;
  subscriptionRecurring: string;
}

export interface RegulatorySlot {
  id: string;
  regionLabel: string;
  scopePlaceholder: string;
  productLabel: string;
  permissionStatus: 'Pending client approval';
}

export interface ReleaseEntry {
  id: string;
  version: string;
  date: string;
  moduleSlug: string;
  moduleName: string;
  title: string;
  summary: string;
  status: 'Sample release' | 'Planned';
  notes: string[];
}

export interface TrustPillar {
  id: string;
  title: string;
  summary: string;
  controls: string[];
}

export interface RestrictedDocument {
  id: string;
  title: string;
  audience: string;
  description: string;
}

export const PHASE4_INTROS = {
  whyRxLogix: 'Compare platform breadth, regulatory readiness, product innovation, and business value evidence on one modular foundation.',
  buildVsBuy: 'Evaluate in-house builds against a configured drug safety platform using identical operational, validation, and AI categories.',
  ownershipCosts: 'Review one-time and recurring ownership cost components side by side across a three-year sample period.',
  roi: 'Follow a transparent baseline, benefit, cost, and period template before publishing approved customer returns.',
  regulatoryAdoption: 'Authorized regulator references appear here only when written permissions, approved wording, and dates are active.',
  innovation: 'Browse dated sample module updates newest first, with planned items separated from released entries.',
  trustCenter: 'Review hosting, integrations, migration, validation, and security review practices. Restricted documents require reviewed access.',
  privacy: 'Manage optional analytics preferences and inspect regional privacy placeholders. Essential cookies remain active for navigation.',
  safetyReporting: 'Suspected adverse events bypass marketing forms and follow dedicated safety intake procedures.',
  notFound: 'That address could not be found. Use site search, return home, or reach our Contact page.',
  jaHome: 'RxLogixの安全性管理プラットフォーム概要。翻訳文はネイティブレビュー待ちのドラフトです。',
};

export const WHY_RXLOGIX_PILLARS: WhyPillar[] = [
  {
    id: 'platform-breadth',
    title: 'Platform breadth',
    summary: 'Three core products and fourteen modules share one PV DataHub foundation across eight domains.',
    visualMetricLabel: 'Connected architecture',
    visualValue: '3 × 14 × 8 × 1',
    evidenceLabel: 'Explore Platform architecture',
    evidencePath: '/platform/architecture/',
    statusNote: 'Verified structure',
  },
  {
    id: 'regulatory-adoption',
    title: 'Regulatory adoption',
    summary: 'Reference space reserved for authorized regulator scopes once written permissions are confirmed.',
    visualMetricLabel: 'Regulator references',
    visualValue: 'Hidden until approved',
    evidenceLabel: 'View Regulatory Adoption',
    evidencePath: '/regulatory-adoption/',
    statusNote: 'Pending client approval',
  },
  {
    id: 'innovation',
    title: 'Focused innovation',
    summary: 'Dated release notes organized by module keep validated updates separate from planned concepts.',
    visualMetricLabel: 'Release cadence log',
    visualValue: 'Sample history',
    evidenceLabel: 'View Innovation updates',
    evidencePath: '/innovation/',
    statusNote: 'Sample · Pending client approval',
  },
  {
    id: 'business-results',
    title: 'Business results',
    summary: 'Documented return templates connect baseline, benefit, cost, and timeframe to approved case evidence.',
    visualMetricLabel: 'Published ROI claims',
    visualValue: 'Hidden until approved',
    evidenceLabel: 'Open ROI template',
    evidencePath: '/roi/',
    statusNote: 'Pending client approval',
  },
];

export const BUILD_VS_BUY_ROWS: BuildVsBuyRow[] = [
  {
    id: 'staffing',
    category: 'Staffing & expertise',
    buildCustom: 'Requires dedicated internal engineering, PV domain analysts, and release coordinators.',
    rxlogixPlatform: 'Supported by shared product engineering and domain-focused implementation teams.',
  },
  {
    id: 'maintenance',
    category: 'Ongoing maintenance',
    buildCustom: 'Internal teams maintain uptime, regulatory format changes, and security patches.',
    rxlogixPlatform: 'Structured release cycles and patch management delivered under service terms.',
  },
  {
    id: 'validation',
    category: 'Validation effort',
    buildCustom: 'Every custom workflow, upgrade, and integration requires authoring validation packets from scratch.',
    rxlogixPlatform: 'Reusable baseline documentation supports customer-specific validation review.',
  },
  {
    id: 'duplicate-work',
    category: 'Duplicate data work',
    buildCustom: 'Separate intake, reporting, and signal tools often require manual reconciliation.',
    rxlogixPlatform: 'PV DataHub connects cases, reports, and signal views on one shared foundation.',
  },
  {
    id: 'ai-ops',
    category: 'AI operating costs',
    buildCustom: 'Internal teams manage model hosting, safety guardrails, audit logging, and evaluation.',
    rxlogixPlatform: 'PVOne.AI separates suggestions from human decisions inside one governed workflow.',
  },
];

export const BUILD_VS_BUY_ACCORDIONS: BuildVsBuyAccordion[] = [
  {
    id: 'cost',
    title: 'Cost structure & budgeting',
    question: 'How do upfront build expenses compare with subscription planning?',
    buildAnswer: 'Custom builds carry concentrated upfront design and build costs alongside unpredictable remediation budgets.',
    buyAnswer: 'Subscription licensing separates initial onboarding from predictable annual platform fees.',
  },
  {
    id: 'ongoing',
    title: 'Ongoing work & validation',
    question: 'What stays on the safety and IT team after go-live?',
    buildAnswer: 'Internal staff own every dependency update, regulatory template adjustment, and full regression cycle.',
    buyAnswer: 'Platform teams ship core updates while internal teams approve configuration and intended use.',
  },
  {
    id: 'ai',
    title: 'AI governance & review overhead',
    question: 'How is human-in-the-loop AI accountability maintained?',
    buildAnswer: 'Engineering must build custom prompt history, reviewer edit logs, and role-based approval gates.',
    buyAnswer: 'PVOne.AI retains suggestion origin, reviewer edits, and final sign-off within existing case workflows.',
  },
];

export const OWNERSHIP_COST_ASSUMPTIONS = {
  period: '3-year sample view',
  currency: 'USD (Illustrative structure only)',
  note: 'No numeric pricing or savings estimates are published here. Pending client approval with Finance.',
};

export const OWNERSHIP_COST_LINES: OwnershipCostLine[] = [
  {
    category: 'Staffing',
    buildOneTime: 'Architecture & initial build team',
    buildRecurring: 'Dedicated internal maintenance FTEs',
    subscriptionOneTime: 'Implementation & onboarding workshops',
    subscriptionRecurring: 'System administration & PV oversight',
  },
  {
    category: 'Infrastructure',
    buildOneTime: 'Environment provisioning & networking',
    buildRecurring: 'Cloud compute, storage, backups & DR',
    subscriptionOneTime: 'Tenant setup & environment pairing',
    subscriptionRecurring: 'Included in managed hosting scope',
  },
  {
    category: 'Integration',
    buildOneTime: 'Custom E2B, CRM & upstream connectors',
    buildRecurring: 'Connector monitoring & schema updates',
    subscriptionOneTime: 'Standardized gateway & API mapping',
    subscriptionRecurring: 'Version-aware interface upkeep',
  },
  {
    category: 'Validation',
    buildOneTime: 'Full custom IQ/OQ/PQ authoring',
    buildRecurring: 'Re-validation after every code change',
    subscriptionOneTime: 'Risk-based verification of config',
    subscriptionRecurring: 'Release delta review & documentation',
  },
  {
    category: 'Upgrades',
    buildOneTime: 'Manual version upgrade planning',
    buildRecurring: 'Recurring refactor & regression cycles',
    subscriptionOneTime: 'Release rollout scheduling',
    subscriptionRecurring: 'Planned minor & major update cadence',
  },
  {
    category: 'Fees & licensing',
    buildOneTime: 'Third-party tooling & dev licenses',
    buildRecurring: 'Renewals for databases, BI & security',
    subscriptionOneTime: 'One-time setup / migration fee (TBD)',
    subscriptionRecurring: 'Annual subscription fee (TBD)',
  },
];

export const ROI_SYNTHETIC_CASE = {
  label: 'Synthetic calculation example (not customer data)',
  baseline: 'Illustrative baseline operating cost across fragmented safety tools.',
  period: '12-month synthetic window',
  benefit: 150,
  cost: 100,
  currencyUnit: 'Index units',
  evidenceNote: 'Real ROI publications require an approved baseline, period, scope, and linked case study.',
};

export const REGULATORY_SLOTS: RegulatorySlot[] = [
  {
    id: 'REG-01',
    regionLabel: 'North America agency slot',
    scopePlaceholder: 'Product scope and deployment date appear here once cleared.',
    productLabel: 'Assigned module (Pending)',
    permissionStatus: 'Pending client approval',
  },
  {
    id: 'REG-02',
    regionLabel: 'Europe agency slot',
    scopePlaceholder: 'Approved reference wording publishes without implying endorsement.',
    productLabel: 'Assigned module (Pending)',
    permissionStatus: 'Pending client approval',
  },
  {
    id: 'REG-03',
    regionLabel: 'Asia-Pacific agency slot',
    scopePlaceholder: 'Authorized regional scope and effective dates withheld pending sign-off.',
    productLabel: 'Assigned module (Pending)',
    permissionStatus: 'Pending client approval',
  },
];

export const INNOVATION_RELEASES: ReleaseEntry[] = [
  {
    id: 'REL-2026-Q4',
    version: 'Sample 2026.4',
    date: '2026-10-15',
    moduleSlug: 'pv-reports',
    moduleName: 'PV Reports',
    title: 'Unified aggregate & ad hoc query templates',
    summary: 'Streamlined switching between periodic aggregate templates and ad hoc safety query views.',
    status: 'Sample release',
    notes: [
      'Synthetic release note demonstrating structured changelog format.',
      'Links directly to PV Reports module documentation.',
      'Actual product release notes are Pending client approval.',
    ],
  },
  {
    id: 'REL-2026-Q3',
    version: 'Sample 2026.3',
    date: '2026-07-22',
    moduleSlug: 'pv-signal',
    moduleName: 'PV Signal',
    title: 'Traceable reviewer disposition timeline',
    summary: 'Clearer separation between automated alert prompts and recorded reviewer decisions.',
    status: 'Sample release',
    notes: [
      'Illustrative changelog entry matching PVOne.AI governance trace.',
      'Does not describe live release timing.',
    ],
  },
  {
    id: 'REL-2026-Q2',
    version: 'Sample 2026.2',
    date: '2026-04-10',
    moduleSlug: 'pv-case-management',
    moduleName: 'PV Case Management',
    title: 'Intake checklist & follow-up routing view',
    summary: 'Consistent priority indicators connecting PV Triage intake queues to case review.',
    status: 'Sample release',
    notes: [
      'Synthetic UI workflow milestone shown for Phase 4 template verification.',
    ],
  },
  {
    id: 'REL-2026-Q1',
    version: 'Sample 2026.1',
    date: '2026-01-19',
    moduleSlug: 'pv-datahub',
    moduleName: 'PV DataHub',
    title: 'Standardized source status overview',
    summary: 'Clear upstream sync indicators feeding reporting and signal modules.',
    status: 'Sample release',
    notes: [
      'Synthetic baseline entry for the shared data foundation.',
    ],
  },
  {
    id: 'PLAN-2027-01',
    version: 'Planned Concept',
    date: '2027-03-01',
    moduleSlug: 'pv-analytics',
    moduleName: 'PV Analytics',
    title: 'Interactive ownership comparison dashboard',
    summary: 'Future planning workspace aligned with Phase Later calculator scope (VAL-04).',
    status: 'Planned',
    notes: [
      'Labeled separately as Planned. Not a released feature.',
      'Subject to product roadmap approval.',
    ],
  },
  {
    id: 'PLAN-2027-02',
    version: 'Planned Concept',
    date: '2027-06-15',
    moduleSlug: 'pv-quality',
    moduleName: 'PV Quality',
    title: 'Cross-site CAPA trend summaries',
    summary: 'Concept view consolidating recurring quality findings by root-cause category.',
    status: 'Planned',
    notes: [
      'Labeled separately as Planned. Pending product approval.',
    ],
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'hosting',
    title: 'Hosting & availability',
    summary: 'Isolated customer environments designed for regulated drug safety workloads.',
    controls: ['Role-scoped tenant boundaries', 'Backup & disaster recovery procedures (details under NDA)', 'Change-controlled infrastructure updates'],
  },
  {
    id: 'integrations',
    title: 'Integrations & exchange',
    summary: 'Tracked electronic safety message exchange and API handoffs.',
    controls: ['Acknowledgement tracking through PV Gateway', 'Simulated CMS & Salesforce separation on public site', 'No patient data accepted in marketing forms'],
  },
  {
    id: 'migration',
    title: 'Data migration',
    summary: 'Structured mapping, dry runs, and reconciliation checks before cutover.',
    controls: ['Field mapping workshops with safety leads', 'Sample reconciliation summaries', 'Rollback checklists before production launch'],
  },
  {
    id: 'validation',
    title: 'Validation support',
    summary: 'Documentation structures supporting GxP intended-use verification.',
    controls: ['Baseline release verification packs (restricted)', 'Traceable configuration change logs', 'Clear separation of AI suggestions and human sign-off'],
  },
  {
    id: 'security-review',
    title: 'Security review',
    summary: 'Questionnaire responses and restricted evidence shared only after review.',
    controls: ['Access-controlled document workflow', 'Annual review schedule placeholder', 'Dedicated IT security intake queue (Demo mode)'],
  },
];

export const RESTRICTED_DOCUMENTS: RestrictedDocument[] = [
  {
    id: 'DOC-VAL-01',
    title: 'Validation Approach Overview (Summary Pack)',
    audience: 'Quality & CSV teams',
    description: 'Baseline release testing structure and responsibility matrix.',
  },
  {
    id: 'DOC-SEC-02',
    title: 'Security Architecture & Hosting Brief',
    audience: 'InfoSec & IT reviewers',
    description: 'Environment boundaries, encryption overview, and incident response outline.',
  },
  {
    id: 'DOC-AI-03',
    title: 'PVOne.AI Governance Controls Brief',
    audience: 'PV Operations & Compliance',
    description: 'Audit trail design, reviewer override rules, and synthetic evaluation notes.',
  },
];

export const PRIVACY_REGIONS = [
  {
    id: 'us',
    region: 'United States',
    summary: 'Notice structure covering state privacy rights, opt-out handling, and business inquiry data.',
    retention: 'Retention schedule Pending client approval.',
  },
  {
    id: 'eu',
    region: 'European Union / EEA & UK',
    summary: 'Opt-in consent gate for optional analytics; essential navigation cookies operate without optional tracking.',
    retention: 'Lawful basis and retention schedule Pending client approval.',
  },
  {
    id: 'jp',
    region: 'Japan (APPI)',
    summary: 'Japanese privacy summary and demo-request handling note requiring native legal review.',
    retention: 'Draft translation & retention policy Pending client approval.',
  },
];

export const SAFETY_HANDOFF_STEPS = [
  { step: '1', title: 'Separate intake', detail: 'Adverse event submissions bypass marketing forms and analytics scripts.' },
  { step: '2', title: 'Timestamp receipt', detail: 'Every simulated misdirected report records exact UTC receipt time.' },
  { step: '3', title: 'Restricted transfer', detail: 'Routed solely to trained safety staff queues with acknowledgement reference.' },
  { step: '4', title: 'Zero marketing trace', detail: 'No case narratives, patient identifiers, or attachments enter CRM or cookies.' },
];

export const JA_NAV_LABELS: Record<string, string> = {
  '/': 'ホーム',
  '/platform/': 'プラットフォーム',
  '/platform/architecture/': 'アーキテクチャ',
  '/solutions/': 'ソリューション',
  '/pvone-ai/': 'PVOne.AI',
  '/pvone-ai/agents/': 'AIエージェント',
  '/pvone-ai/governance/': 'AIガバナンス',
  '/interact/': 'Interact（資料・イベント）',
  '/company/': '会社情報',
  '/contact/': 'お問い合わせ',
  '/request-a-demo/': 'デモを申し込む',
  '/why-rxlogix/': 'RxLogixが選ばれる理由',
  '/build-vs-buy/': '自社開発 vs 導入比較',
  '/ownership-costs/': '所有コスト構造',
  '/roi/': '投資対効果 (ROI)',
  '/regulatory-adoption/': '規制当局での採用枠',
  '/innovation/': 'イノベーション・更新履歴',
  '/trust/': 'トラストセンター',
  '/privacy/': 'プライバシーとCookie設定',
  '/safety-reporting/': '安全性報告のご案内',
  '/site-search/': 'サイト内検索',
};
