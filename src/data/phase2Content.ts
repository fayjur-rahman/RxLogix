import type { ModuleGroupId } from './catalog';

export interface WorkflowStep {
  label: string;
  actor: string;
  detail: string;
  highlight?: boolean;
}

export interface ModuleStructuredContent {
  slug: string;
  positioning: string;
  problem: string;
  benefit: string;
  capabilities: string[];
  workflowTitle: string;
  workflowSubtitle: string;
  workflowKind:
    | 'steps'
    | 'triage-compare'
    | 'exchange'
    | 'portal-form'
    | 'reports-compare'
    | 'analytics-chart'
    | 'datahub-diagram'
    | 'agreement-record';
  workflowSteps: WorkflowStep[];
  aiStatement: string;
  relatedModuleSlugs: string[];
  relatedDomainSlugs: string[];
  technicalSpecs: { label: string; value: string }[];
  overviewTranscript: { time: string; text: string }[];
}

export const MODULE_CONTENT_BY_SLUG: Record<string, ModuleStructuredContent> = {
  'pv-case-management': {
    slug: 'pv-case-management',
    positioning: 'Core case lifecycle workspace for pharmacovigilance teams.',
    problem: 'Fragmented intake emails and spreadsheets obscure missing details and slow case review.',
    benefit: 'Track every case from receipt through follow-up and final review in one structured record.',
    capabilities: [
      'Structured case intake and validation prompts',
      'Missing-detail tracking with targeted follow-up tasks',
      'Full reviewer history and role-based sign-off',
    ],
    workflowTitle: 'Synthetic case lifecycle (CASE-SYN-104)',
    workflowSubtitle: 'Tracks a missing detail from initial receipt through follow-up response to reviewed sign-off.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: '01. Receipt', actor: 'Intake specialist', detail: 'Initial report received. Missing detail identified: concomitant dose timing.' },
      { label: '02. Follow-up response', actor: 'Reporter / PV Portal', detail: 'Follow-up response confirms dose was taken 2 hours prior to dizziness.', highlight: true },
      { label: '03. Reviewed case', actor: 'Safety physician', detail: 'Complete narrative verified, causality reviewed, and case signed off.' },
    ],
    aiStatement: 'PVOne.AI proposes draft event terms and flags missing follow-up items; reviewers approve all final fields. Pending client approval.',
    relatedModuleSlugs: ['pv-triage', 'pv-gateway', 'pv-portal', 'pv-datahub'],
    relatedDomainSlugs: ['human-health', 'animal-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Case Management (Core Product)' },
      { label: 'Data foundation', value: 'PV DataHub shared record' },
      { label: 'Review control', value: 'Role-gated audit trail (synthetic specification)' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'Overview of PV Case Management tracking a synthetic adverse event from intake to review.' },
      { time: '00:25', text: 'Missing dose timing is flagged early so follow-up can close the gap before assessment.' },
      { time: '00:55', text: 'Once verified, the reviewed case feeds shared reporting and signal workflows.' },
    ],
  },
  'pv-triage': {
    slug: 'pv-triage',
    positioning: 'Intake screening and prioritization for incoming safety reports.',
    problem: 'Mixed-priority reports arrive simultaneously, burying urgent events in flat queues.',
    benefit: 'Separate urgent reports from routine entries with explicit reasons and next actions.',
    capabilities: [
      'Configurable intake rules across report channels',
      'Side-by-side priority reasoning and queue routing',
      'Direct handoff to PV Case Management or follow-up',
    ],
    workflowTitle: 'Synthetic intake prioritization',
    workflowSubtitle: 'Two sample reports assigned distinct priorities with clear rationale and next actions.',
    workflowKind: 'triage-compare',
    workflowSteps: [
      {
        label: 'High priority · TRI-SYN-21',
        actor: 'Reason: Serious incident keyword detected',
        detail: 'Next action: Route immediately to Medical Device specialist and notify Case Management lead.',
        highlight: true,
      },
      {
        label: 'Standard priority · TRI-SYN-22',
        actor: 'Reason: Non-serious expected follow-up note',
        detail: 'Next action: Queue for scheduled intake coding within standard review cycle.',
      },
    ],
    aiStatement: 'PVOne.AI highlights seriousness phrases and duplicates for human triage confirmation. Pending client approval.',
    relatedModuleSlugs: ['pv-case-management', 'pv-gateway', 'pv-portal'],
    relatedDomainSlugs: ['medical-devices', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Case Management' },
      { label: 'Queue model', value: 'Priority + rationale + assigned owner' },
      { label: 'Integration note', value: 'Downstream handoff to PVCM' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Triage screens incoming reports before full case entry begins.' },
      { time: '00:30', text: 'Each priority assignment carries an explicit rationale and next action.' },
      { time: '01:00', text: 'Teams move urgent incidents forward without delaying routine queues.' },
    ],
  },
  'pv-gateway': {
    slug: 'pv-gateway',
    positioning: 'Electronic safety data exchange with partner and authority routing.',
    problem: 'Manual portal uploads increase transmission errors and hide acknowledgement gaps.',
    benefit: 'Track every outbound message, recipient, and electronic acknowledgement in one ledger.',
    capabilities: [
      'Structured electronic message packaging',
      'Sender, recipient, and timestamped acknowledgement log',
      'Retry alerts for delayed or rejected transmissions',
    ],
    workflowTitle: 'Synthetic electronic exchange (GW-SYN-88)',
    workflowSubtitle: 'Identifies sender, recipient, message payload status, and recorded acknowledgement.',
    workflowKind: 'exchange',
    workflowSteps: [
      { label: 'Sender', actor: 'Example Pharma Safety Hub', detail: 'Dispatched synthetic E2B-style test package (MSG-SYN-409).' },
      { label: 'Recipient', actor: 'Regional Partner Sandbox', detail: 'Received and validated message syntax against exchange profile.' },
      { label: 'Acknowledgement', actor: 'ACK-SYN-409', detail: 'Positive receipt recorded with timestamp and correlation ID.', highlight: true },
    ],
    aiStatement: 'PVOne.AI summarizes recurring validation errors on rejected exchange messages. Pending client approval.',
    relatedModuleSlugs: ['pv-case-management', 'pv-agreements', 'pv-datahub'],
    relatedDomainSlugs: ['human-health', 'animal-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Case Management' },
      { label: 'Tracking', value: 'Sender · Recipient · ACK status' },
      { label: 'Environment note', value: 'Synthetic sandbox example shown' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Gateway manages electronic safety data exchange across partners and hubs.' },
      { time: '00:32', text: 'Every transfer links sender, recipient, and acknowledgement status.' },
      { time: '01:02', text: 'Exceptions surface immediately for operations review.' },
    ],
  },
  'pv-portal': {
    slug: 'pv-portal',
    positioning: 'Guided portal for collecting missing safety follow-up details.',
    problem: 'Unstructured follow-up emails leave critical clinical questions unanswered.',
    benefit: 'Request exact missing fields once and return answers straight to case review.',
    capabilities: [
      'Focused external follow-up forms with plain prompts',
      'Link tracking from request sent to response received',
      'Direct return path back into the originating case',
    ],
    workflowTitle: 'Synthetic follow-up collection (PRT-SYN-15)',
    workflowSubtitle: 'Shows the requested item submitted through the portal and routed back to case review.',
    workflowKind: 'portal-form',
    workflowSteps: [
      { label: 'Requested item', actor: 'Case Reviewer', detail: 'Confirm therapy start date and resolution status for inquiry INQ-SYN-77.' },
      { label: 'Portal response', actor: 'Healthcare Reporter (synthetic)', detail: 'Submitted: Start date 2026-09-12; event resolved without intervention.', highlight: true },
      { label: 'Case return', actor: 'PV Case Management', detail: 'Structured answer attached to CASE-SYN-104 and flagged ready for re-review.' },
    ],
    aiStatement: 'PVOne.AI drafts concise follow-up questions based on missing case fields. Pending client approval.',
    relatedModuleSlugs: ['pv-case-management', 'pv-triage', 'pv-reports'],
    relatedDomainSlugs: ['medical-inquiries', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Case Management' },
      { label: 'Submission path', value: 'External request -> structured return' },
      { label: 'Data notice', value: 'No patient identifiers stored in demo' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Portal simplifies follow-up collection for reporters and safety teams.' },
      { time: '00:28', text: 'Only the missing item is requested, reducing back-and-forth emails.' },
      { time: '00:58', text: 'Responses return directly into the case review workspace.' },
    ],
  },
  'pv-reports': {
    slug: 'pv-reports',
    positioning: 'Core aggregate reporting and ad hoc safety query workspace.',
    problem: 'Teams rebuild recurring report queries manually across disconnected tables.',
    benefit: 'Generate periodic aggregate summaries and on-demand queries from one trusted source.',
    capabilities: [
      'Reusable periodic aggregate report templates',
      'Self-service ad hoc query builder with trace history',
      'Consistent output fed straight into PV Publisher',
    ],
    workflowTitle: 'Aggregate vs. ad hoc reporting (REP-SYN-04)',
    workflowSubtitle: 'Toggle between a scheduled periodic summary and a one-off query result.',
    workflowKind: 'reports-compare',
    workflowSteps: [
      {
        label: 'Periodic aggregate summary',
        actor: 'Scheduled cycle · Q1–Q4 (synthetic)',
        detail: 'Synthetic dataset summary: 48 total cases · 6 follow-up pending · 42 reviewed (illustrative counts only).',
        highlight: true,
      },
      {
        label: 'Ad hoc safety query',
        actor: 'On-demand filter: Product Group A + Dose Timing',
        detail: 'Synthetic query result: 9 matching records returned with export-ready line listing metadata.',
      },
    ],
    aiStatement: 'PVOne.AI helps draft plain-language report summaries from verified query outputs. Pending client approval.',
    relatedModuleSlugs: ['pv-publisher', 'pv-central', 'pv-quality', 'pv-datahub'],
    relatedDomainSlugs: ['medication-errors', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Reports (Core Product)' },
      { label: 'Query types', value: 'Periodic aggregate & ad hoc' },
      { label: 'Shared source', value: 'PV DataHub' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Reports powers both scheduled aggregate submissions and ad hoc questions.' },
      { time: '00:30', text: 'Compare periodic summaries alongside instant one-off query results.' },
      { time: '01:02', text: 'Outputs hand off cleanly into PV Publisher and PV Central.' },
    ],
  },
  'pv-central': {
    slug: 'pv-central',
    positioning: 'Operational oversight hub for reporting calendars and team workload.',
    problem: 'Upcoming deadlines and stalled deliverables stay buried in personal trackers.',
    benefit: 'See pending workload, task owners, and items requiring attention in one view.',
    capabilities: [
      'Central calendar of reporting milestones',
      'Workload visibility across teams and owners',
      'Escalation highlights for overdue or blocked tasks',
    ],
    workflowTitle: 'Synthetic operational oversight (CEN-SYN-31)',
    workflowSubtitle: 'Highlights pending workload alongside one deliverable requiring immediate attention.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: 'Pending workload', actor: 'Reporting Operations', detail: 'Synthetic queue: 4 periodic drafts in progress, 2 awaiting QA sign-off.' },
      { label: 'Attention required', actor: 'Assigned owner: Report Lead', detail: 'Action needed: Partner table missing for Regional Summary (due in 3 synthetic business days).', highlight: true },
      { label: 'Clear resolution', actor: 'Oversight dashboard', detail: 'Task updated, reviewer alerted, and milestone returns to normal tracking.' },
    ],
    aiStatement: 'PVOne.AI flags scheduling bottlenecks ahead of submission windows. Pending client approval.',
    relatedModuleSlugs: ['pv-reports', 'pv-quality', 'pv-agreements'],
    relatedDomainSlugs: ['human-health', 'medication-errors'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Reports' },
      { label: 'Focus', value: 'Pending tasks · deadlines · owners' },
      { label: 'Data notice', value: 'Illustrative synthetic counts only' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Central keeps reporting teams aligned on upcoming deadlines.' },
      { time: '00:26', text: 'Workload queues expose stalled items before milestones slip.' },
      { time: '00:54', text: 'Owners track sign-offs transparently across cycles.' },
    ],
  },
  'pv-quality': {
    slug: 'pv-quality',
    positioning: 'Traceable quality issue management linked directly to safety workflows.',
    problem: 'Audit findings and complaint escalations lose traceability across email threads.',
    benefit: 'Follow each quality finding from initial log through assigned owner to resolution.',
    capabilities: [
      'Structured issue intake with severity classification',
      'Named responsible roles and corrective action steps',
      'Linked complaint-to-safety review documentation',
    ],
    workflowTitle: 'Synthetic quality trace (QUAL-SYN-12)',
    workflowSubtitle: 'Traces an initial finding through the responsible role to documented resolution.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: '01. Initial finding', actor: 'Quality Reviewer', detail: 'Packaging label mismatch reported alongside a minor product safety concern.' },
      { label: '02. Responsible role', actor: 'QA Operations Lead', detail: 'Root-cause review opened and safety impact cross-checked with intake team.', highlight: true },
      { label: '03. Resolution', actor: 'Quality & Safety Sign-off', detail: 'Corrective action recorded, verified, and linked back to complaint record.' },
    ],
    aiStatement: 'PVOne.AI clusters similar complaint descriptions to surface recurring findings. Pending client approval.',
    relatedModuleSlugs: ['pv-reports', 'pv-central', 'pv-agreements'],
    relatedDomainSlugs: ['product-safety-complaints'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Reports' },
      { label: 'Trace path', value: 'Finding -> Owner -> Resolution' },
      { label: 'Related domain', value: 'Product Safety & Complaints' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Quality links product findings and safety oversight cleanly.' },
      { time: '00:29', text: 'Every finding assigns a responsible role and resolution checkpoint.' },
      { time: '00:58', text: 'Teams maintain a complete audit-ready trace.' },
    ],
  },
  'pv-publisher': {
    slug: 'pv-publisher',
    positioning: 'Structured report authoring and final output assembly.',
    problem: 'Copying tables into documents manually introduces version drift and formatting errors.',
    benefit: 'Connect verified input tables directly to structured report sections and final output.',
    capabilities: [
      'Template-driven authoring connected to PV Reports',
      'Section-level review and version locking',
      'Consistent export packaging for submission teams',
    ],
    workflowTitle: 'Synthetic authoring to output (PUB-SYN-07)',
    workflowSubtitle: 'Connects an input data table to a report section and final published output.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: '01. Input table', actor: 'PV Reports output', detail: 'Locked synthetic summary table (TBL-SYN-03) linked directly without manual re-keying.' },
      { label: '02. Report section', actor: 'Medical Writer', detail: 'Section 4.2 pulls values from TBL-SYN-03 alongside reviewer-approved narrative.', highlight: true },
      { label: '03. Final output', actor: 'Publishing Lead', detail: 'Assembled review-ready PDF package recorded with source table lineage.' },
    ],
    aiStatement: 'PVOne.AI generates initial narrative drafts anchored to verified table fields. Pending client approval.',
    relatedModuleSlugs: ['pv-reports', 'pv-central', 'pv-quality'],
    relatedDomainSlugs: ['medication-errors', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Reports' },
      { label: 'Lineage', value: 'Input table -> Section -> Final output' },
      { label: 'Data notice', value: 'Synthetic structure preview' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Publisher connects data tables straight to finished report sections.' },
      { time: '00:30', text: 'Version locking keeps writers and reviewers on the exact same figures.' },
      { time: '01:00', text: 'Final outputs retain clear lineage to their source tables.' },
    ],
  },
  'pv-agreements': {
    slug: 'pv-agreements',
    positioning: 'Partner obligation tracking across safety exchange agreements.',
    problem: 'Obligations and due dates trapped inside PDF contracts are easy to miss.',
    benefit: 'Track every partner obligation, due date, and responsible role in one register.',
    capabilities: [
      'Central register of partner safety exchange clauses',
      'Due-date alerts tied to named internal owners',
      'Coordination with PV Gateway exchange records',
    ],
    workflowTitle: 'Synthetic partner obligation (AGR-SYN-05)',
    workflowSubtitle: 'Shows the parties, obligation, due date, and responsible role.',
    workflowKind: 'agreement-record',
    workflowSteps: [
      { label: 'Parties', actor: 'Sponsor A & Partner B (synthetic)', detail: 'Co-marketing safety data exchange agreement reference SDE-SYN-2026.' },
      { label: 'Obligation & due date', actor: 'Safety exchange reconciliation', detail: 'Quarterly reconciliation checklist due on day 15 after quarter close.', highlight: true },
      { label: 'Responsible role', actor: 'PV Agreements Manager', detail: 'Coordinates review confirmation with PV Gateway exchange log.' },
    ],
    aiStatement: 'PVOne.AI assists with extracting draft clause obligations for legal and PV review. Pending client approval.',
    relatedModuleSlugs: ['pv-gateway', 'pv-central', 'pv-reports'],
    relatedDomainSlugs: ['human-health', 'product-safety-complaints'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Reports' },
      { label: 'Record fields', value: 'Parties · Obligation · Due date · Role' },
      { label: 'Status note', value: 'Synthetic example record' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Agreements turns contract clauses into trackable safety obligations.' },
      { time: '00:28', text: 'Parties, due dates, and responsible roles stay visible in one register.' },
      { time: '00:55', text: 'Teams reconcile partner exchanges on schedule.' },
    ],
  },
  'pv-signal': {
    slug: 'pv-signal',
    positioning: 'Core signal detection, evaluation, and disposition workspace.',
    problem: 'Disjointed spreadsheets make it hard to trace why a signal alert was escalated or closed.',
    benefit: 'Link every sample alert to its supporting cases, reviewer assessment, and disposition.',
    capabilities: [
      'Transparent alert review queues with supporting case sets',
      'Structured medical assessment notes and rationale',
      'Recorded disposition history linked to risk planning',
    ],
    workflowTitle: 'Synthetic signal assessment (SIG-SYN-09)',
    workflowSubtitle: 'Links supporting cases, medical assessment, and the recorded final disposition.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: '01. Sample alert', actor: 'Signal Screening', detail: 'Synthetic alert raised for Event Cluster X with 6 supporting case references.' },
      { label: '02. Assessment', actor: 'Safety Scientist', detail: 'Supporting cases reviewed against background rate and clinical timing.', highlight: true },
      { label: '03. Recorded disposition', actor: 'Signal Review Committee', detail: 'Marked for continued monitoring; full rationale logged with reviewer identity.' },
    ],
    aiStatement: 'PVOne.AI groups related case themes for assessment; committees decide every disposition. Pending client approval.',
    relatedModuleSlugs: ['pv-risk-manager', 'pv-analytics', 'pv-clinical', 'pv-datahub'],
    relatedDomainSlugs: ['cosmetovigilance', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Signal (Core Product)' },
      { label: 'Disposition record', value: 'Alert -> Supporting cases -> Rationale' },
      { label: 'Shared foundation', value: 'PV DataHub' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Signal guides teams from alert generation through committee disposition.' },
      { time: '00:30', text: 'Every alert keeps supporting case links right beside the assessment.' },
      { time: '01:02', text: 'Decisions hand off smoothly to PV Risk Manager.' },
    ],
  },
  'pv-risk-manager': {
    slug: 'pv-risk-manager',
    positioning: 'Risk minimization tracking connected to confirmed safety signals.',
    problem: 'Mitigation plans get separated from follow-up evidence after approval.',
    benefit: 'Pair every identified risk with a clear mitigation action and follow-up measure.',
    capabilities: [
      'Structured risk register connected to PV Signal',
      'Assigned mitigation actions with milestone tracking',
      'Follow-up effectiveness checkpoints',
    ],
    workflowTitle: 'Synthetic risk & mitigation (RM-SYN-03)',
    workflowSubtitle: 'Pairs one identified risk with its mitigation action and follow-up measure.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: 'Identified risk', actor: 'Safety Committee', detail: 'Potential dosing confusion on multi-strength packaging (synthetic example).' },
      { label: 'Mitigation action', actor: 'Labeling & Packaging Owner', detail: 'Updated dosing reminder guide scheduled for distribution review.', highlight: true },
      { label: 'Follow-up measure', actor: 'Risk Management Lead', detail: 'Monitor quarterly medication error report count after update rollout.' },
    ],
    aiStatement: 'PVOne.AI highlights follow-up trends connected to active mitigation plans. Pending client approval.',
    relatedModuleSlugs: ['pv-signal', 'pv-analytics', 'pv-reports'],
    relatedDomainSlugs: ['medication-errors', 'human-health'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Signal' },
      { label: 'Pairing model', value: 'Risk -> Mitigation -> Follow-up' },
      { label: 'Data notice', value: 'Synthetic risk record' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Risk Manager connects confirmed signals to real-world mitigation actions.' },
      { time: '00:28', text: 'Each risk stays paired with owners and follow-up measures.' },
      { time: '00:56', text: 'Effectiveness reviews pull directly from shared data.' },
    ],
  },
  'pv-analytics': {
    slug: 'pv-analytics',
    positioning: 'Comparative safety analytics with aligned charts and plain-language summaries.',
    problem: 'Static slide decks detach charts from their underlying population and time window.',
    benefit: 'Compare populations and periods side by side with transparent chart-to-text parity.',
    capabilities: [
      'Defined population and period comparisons',
      'Matched visual charts and written summaries',
      'Evidence export for Medical Affairs and Signal teams',
    ],
    workflowTitle: 'Synthetic scientific comparison (AN-SYN-18)',
    workflowSubtitle: 'Chart and text summary reference the exact same population, period, and synthetic result.',
    workflowKind: 'analytics-chart',
    workflowSteps: [
      { label: 'Population', actor: 'Cohort A vs. Cohort B (synthetic)', detail: 'Adult outpatient reports matching Event Group Y (synthetic dataset).' },
      { label: 'Period', actor: 'Q1–Q4 (illustrative year)', detail: 'Four equal reporting quarters compared using identical inclusion criteria.', highlight: true },
      { label: 'Result summary', actor: 'Synthetic observation', detail: 'Cohort A recorded 14 illustrative reports versus 8 in Cohort B over the same four-quarter window.' },
    ],
    aiStatement: 'PVOne.AI drafts plain-text chart descriptions verified against underlying query filters. Pending client approval.',
    relatedModuleSlugs: ['pv-signal', 'pv-clinical', 'pv-datahub'],
    relatedDomainSlugs: ['medical-affairs', 'cosmetovigilance'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Signal' },
      { label: 'Chart parity', value: 'Same population, period, and result' },
      { label: 'Data notice', value: 'Synthetic illustrative figures only' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Analytics delivers comparative views across populations and periods.' },
      { time: '00:30', text: 'Charts and written summaries stay anchored to the exact same criteria.' },
      { time: '00:59', text: 'Outputs support Medical Affairs inquiries and signal reviews.' },
    ],
  },
  'pv-clinical': {
    slug: 'pv-clinical',
    positioning: 'Clinical trial safety review across study arms and review questions.',
    problem: 'Evaluating ongoing study events requires separating study groups without losing context.',
    benefit: 'Review synthetic or blinded study events clearly alongside the specific review question.',
    capabilities: [
      'Study-group organized safety review views',
      'Explicit clinical review questions linked to events',
      'Shared escalation path into PV Signal',
    ],
    workflowTitle: 'Synthetic trial safety review (CLN-SYN-42)',
    workflowSubtitle: 'Identifies the trial event, study group, and open clinical review question.',
    workflowKind: 'steps',
    workflowSteps: [
      { label: 'Reported event', actor: 'Study Site (synthetic)', detail: 'Transient elevated lab marker recorded during scheduled week-6 visit.' },
      { label: 'Study group', actor: 'Protocol SYN-204 · Cohort B', detail: 'Blinded comparator group maintained during ongoing safety review.', highlight: true },
      { label: 'Review question', actor: 'Clinical Safety Lead', detail: 'Does event timing correlate with dose escalation window across enrolled sites?' },
    ],
    aiStatement: 'PVOne.AI assists with summarizing recurring protocol-level review questions. Pending client approval.',
    relatedModuleSlugs: ['pv-signal', 'pv-analytics', 'pv-datahub'],
    relatedDomainSlugs: ['human-health', 'medical-affairs'],
    technicalSpecs: [
      { label: 'Product group', value: 'PV Signal' },
      { label: 'Review scope', value: 'Event · Study group · Question' },
      { label: 'Data notice', value: 'Synthetic trial example only' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV Clinical supports ongoing clinical trial safety monitoring.' },
      { time: '00:29', text: 'Each event pairs cleanly with its study group and review question.' },
      { time: '00:57', text: 'Safety leads share consistent findings across committees.' },
    ],
  },
  'pv-datahub': {
    slug: 'pv-datahub',
    positioning: 'Shared data foundation connecting intake, reporting, and signal review.',
    problem: 'Duplicate data extracts across products create conflicting counts and heavy reconciliation.',
    benefit: 'Feed PV Reports and PV Signal from one shared, reconciled safety data foundation.',
    capabilities: [
      'Unified safety data model across all 14 modules',
      'Source-to-output lineage for reporting and signal teams',
      'Single refresh point reducing duplicate extracts',
    ],
    workflowTitle: 'Shared data foundation diagram (DH-SYN-01)',
    workflowSubtitle: 'Traces two synthetic safety sources through PV DataHub into PV Reports and PV Signal.',
    workflowKind: 'datahub-diagram',
    workflowSteps: [
      { label: 'Sources', actor: '2 connected inputs', detail: 'Case Intake (PV Case Management) + Partner Exchange (PV Gateway).' },
      { label: 'PV DataHub', actor: 'Shared foundation (MOD-14)', detail: 'Reconciles, validates, and serves one consistent safety record.', highlight: true },
      { label: 'Consumers', actor: 'PV Reports & PV Signal', detail: 'Both reporting and signal teams read aligned data with traceable lineage.' },
    ],
    aiStatement: 'PVOne.AI operates across PV DataHub permissions to keep suggestions anchored to authorized records. Pending client approval.',
    relatedModuleSlugs: ['pv-case-management', 'pv-reports', 'pv-signal'],
    relatedDomainSlugs: ['human-health', 'medical-affairs', 'product-safety-complaints'],
    technicalSpecs: [
      { label: 'Product group', value: 'Shared data (1 module)' },
      { label: 'Role', value: 'Foundation across all 3 core products' },
      { label: 'Note', value: 'PVOne.AI is counted separately as 1 layer' },
    ],
    overviewTranscript: [
      { time: '00:00', text: 'PV DataHub serves as the common data foundation for RxLogix.' },
      { time: '00:30', text: 'Multiple safety sources flow in once and reconcile cleanly.' },
      { time: '01:00', text: 'PV Reports and PV Signal both read from the same aligned record.' },
    ],
  },
};

export interface DomainStructuredContent {
  slug: string;
  buyerProblem: string;
  recommendationWhy: string;
  exampleTitle: string;
  exampleFields: { label: string; value: string }[];
  nextAction: string;
  availabilityNote: string;
  futureFeaturesNote: string;
  mappedModuleSlugs: string[];
}

export const DOMAIN_CONTENT_BY_SLUG: Record<string, DomainStructuredContent> = {
  'human-health': {
    slug: 'human-health',
    buyerProblem: 'Teams manage high volumes of suspected adverse event reports requiring complete follow-up before review.',
    recommendationWhy: 'It guides each report from initial receipt through missing-detail follow-up to reviewer sign-off.',
    exampleTitle: 'Suspected adverse event report (HH-SYN-01)',
    exampleFields: [
      { label: 'Event report', value: 'Adult patient reported transient dizziness following morning dose (synthetic).' },
      { label: 'Follow-up question', value: 'Confirm exact dose timing, concomitant therapies, and outcome status.' },
    ],
    nextAction: 'Log report, request missing timing detail, and route back for safety physician review.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Case Management link with Product before publication.',
    futureFeaturesNote: 'Automated regional form updates labeled separately as planned (Pending client approval).',
    mappedModuleSlugs: ['pv-case-management', 'pv-triage', 'pv-reports', 'pv-signal'],
  },
  'animal-health': {
    slug: 'animal-health',
    buyerProblem: 'Veterinary safety reports vary across species and require accurate reaction capture before assessment.',
    recommendationWhy: 'It tracks species-specific event fields and structured follow-up inside a single case record.',
    exampleTitle: 'Veterinary safety report (AH-SYN-02)',
    exampleFields: [
      { label: 'Species', value: 'Canine (synthetic companion animal record).' },
      { label: 'Suspected reaction', value: 'Reduced appetite and lethargy observed 6 hours after administration.' },
    ],
    nextAction: 'Record species details, confirm weight-based dose, and schedule veterinary follow-up review.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Case Management link with Product before publication.',
    futureFeaturesNote: 'Extended species coding accelerators remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-case-management', 'pv-gateway', 'pv-reports'],
  },
  'medical-devices': {
    slug: 'medical-devices',
    buyerProblem: 'Device incident notices arrive mixed with routine product inquiries, slowing urgent escalation.',
    recommendationWhy: 'It separates high-priority device incidents early with explicit priority reasons and next actions.',
    exampleTitle: 'Device incident report (MD-SYN-03)',
    exampleFields: [
      { label: 'Device model', value: 'Infusion Pump Model X-200 (synthetic identifier).' },
      { label: 'Incident description', value: 'Alarm failed to sound during simulated flow interruption.' },
    ],
    nextAction: 'Assign high priority at intake and route immediately to device safety review.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Triage link with Product before publication.',
    futureFeaturesNote: 'Additional regional device template packs remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-triage', 'pv-case-management', 'pv-quality'],
  },
  'cosmetovigilance': {
    slug: 'cosmetovigilance',
    buyerProblem: 'Consumer skincare reactions appear across diverse channels, hiding early recurring patterns.',
    recommendationWhy: 'It groups reported reactions together so reviewers can assess patterns and document dispositions.',
    exampleTitle: 'Cosmetic reaction report (COS-SYN-04)',
    exampleFields: [
      { label: 'Product', value: 'Daily Moisturizer SPF-15 (synthetic retail SKU).' },
      { label: 'Reported reaction', value: 'Mild localized skin redness noted after third application.' },
    ],
    nextAction: 'Cluster supporting reports by formulation lot and schedule periodic signal assessment.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Signal link with Product before publication.',
    futureFeaturesNote: 'Social-channel intake connectors remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-signal', 'pv-analytics', 'pv-case-management'],
  },
  'product-safety-complaints': {
    slug: 'product-safety-complaints',
    buyerProblem: 'Quality defects and safety concerns often sit in separate queues without linked resolution records.',
    recommendationWhy: 'It traces each complaint finding through the responsible role to documented resolution.',
    exampleTitle: 'Product defect & safety concern (PSC-SYN-05)',
    exampleFields: [
      { label: 'Quality complaint', value: 'Cracked tamper-evident seal discovered upon pharmacy delivery (synthetic).' },
      { label: 'Safety concern', value: 'Potential exposure or product integrity impact during storage.' },
    ],
    nextAction: 'Open linked quality issue, assign QA Operations Lead, and verify safety impact before closure.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Quality link with Product before publication.',
    futureFeaturesNote: 'Automated ERP defect linking remains planned (Pending client approval).',
    mappedModuleSlugs: ['pv-quality', 'pv-agreements', 'pv-datahub'],
  },
  'medical-affairs': {
    slug: 'medical-affairs',
    buyerProblem: 'Scientific teams need transparent evidence comparisons anchored to consistent populations and timeframes.',
    recommendationWhy: 'It pairs matched visual charts with plain-language summaries built on the same query criteria.',
    exampleTitle: 'Scientific inquiry analysis (MA-SYN-06)',
    exampleFields: [
      { label: 'Evidence question', value: 'Compare quarterly event frequency between Cohort A and Cohort B (synthetic).' },
      { label: 'Supporting analysis', value: 'Aligned comparison chart and written summary exported from shared data.' },
    ],
    nextAction: 'Confirm inclusion criteria, review matched chart summary, and share response brief.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Analytics link with Product before publication.',
    futureFeaturesNote: 'Automated briefing deck exports remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-analytics', 'pv-clinical', 'pv-datahub'],
  },
  'medical-inquiries': {
    slug: 'medical-inquiries',
    buyerProblem: 'Routine information requests sometimes contain hidden adverse events needing structured follow-up.',
    recommendationWhy: 'It gathers missing follow-up items cleanly and returns structured answers to case review.',
    exampleTitle: 'Request for information (MI-SYN-07)',
    exampleFields: [
      { label: 'Inquiry', value: 'Pharmacist asks about storage temperature stability after transit (synthetic).' },
      { label: 'Potential safety follow-up', value: 'Note mentions one patient took a dose prior to call—follow-up item queued.' },
    ],
    nextAction: 'Deliver product answer and trigger focused portal follow-up to confirm patient outcome.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Portal link with Product before publication.',
    futureFeaturesNote: 'Direct contact-center widgets remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-portal', 'pv-triage', 'pv-case-management'],
  },
  'medication-errors': {
    slug: 'medication-errors',
    buyerProblem: 'Comparing intended versus reported doses across cycles is error-prone when tracked manually.',
    recommendationWhy: 'It compiles structured periodic summaries and ad hoc queries to spotlight dosing patterns.',
    exampleTitle: 'Dosing error report (ME-SYN-08)',
    exampleFields: [
      { label: 'Intended dose', value: '10 mg once daily (synthetic prescribing instruction).' },
      { label: 'Reported dose', value: '20 mg taken in error due to look-alike strength label.' },
    ],
    nextAction: 'Log comparison in aggregate summary and evaluate labeling mitigation with Risk Manager.',
    availabilityNote: 'Current workflow concept · Verify proposed PV Reports link with Product before publication.',
    futureFeaturesNote: 'Automated label-similarity flags remain planned (Pending client approval).',
    mappedModuleSlugs: ['pv-reports', 'pv-risk-manager', 'pv-publisher'],
  },
};

export interface PvOneUseCase {
  id: string;
  workflow: 'Case management' | 'Reporting' | 'Signal';
  title: string;
  moduleName: string;
  modulePath: string;
  input: string;
  output: string;
  responsibleRole: string;
}

export const PVONE_USE_CASES: PvOneUseCase[] = [
  {
    id: 'cases',
    workflow: 'Case management',
    title: 'Draft intake terms & follow-up prompt',
    moduleName: 'PV Case Management',
    modulePath: '/platform/pv-case-management/',
    input: '“Reported dizziness two hours after dose.” (Synthetic narrative)',
    output: 'Draft classification: Dizziness · Follow-up prompt: Confirm dose timing and outcome.',
    responsibleRole: 'Safety Reviewer (edits, verifies, and records final decision)',
  },
  {
    id: 'reporting',
    workflow: 'Reporting',
    title: 'Summarize periodic aggregate table',
    moduleName: 'PV Reports',
    modulePath: '/platform/pv-reports/',
    input: 'Locked quarterly table REP-SYN-04 (synthetic counts)',
    output: 'Plain-language summary draft referencing table totals and pending follow-up count.',
    responsibleRole: 'Medical Writer & Reporting Lead (verifies numbers before publishing)',
  },
  {
    id: 'signal',
    workflow: 'Signal',
    title: 'Cluster supporting alert themes',
    moduleName: 'PV Signal',
    modulePath: '/platform/pv-signal/',
    input: 'Alert SIG-SYN-09 with 6 synthetic supporting case narratives',
    output: 'Grouped common timing notes and suggested assessment checklist items.',
    responsibleRole: 'Signal Review Committee (records final disposition and rationale)',
  },
];

export interface AiAgentItem {
  id: string;
  name: string;
  workflow: Exclude<ModuleGroupId, 'shared-data'>;
  workflowLabel: string;
  purpose: string;
  trigger: string;
  output: string;
  reviewPoint: string;
  moduleName: string;
  modulePath: string;
  sampleTask: string;
  releaseStatus: 'Preview concept' | 'Unreleased (planned)';
}

export const AI_AGENTS: AiAgentItem[] = [
  {
    id: 'AGT-01',
    name: 'Intake Extraction Assistant',
    workflow: 'case-management',
    workflowLabel: 'Case management',
    purpose: 'Highlights event terms and missing dose fields from incoming narratives.',
    trigger: 'New report arrives in intake queue.',
    output: 'Draft structured fields with source text highlights.',
    reviewPoint: 'Intake specialist reviews and accepts each field before save.',
    moduleName: 'PV Case Management',
    modulePath: '/platform/pv-case-management/',
    sampleTask: 'Extract “dizziness” and flag missing dose timing on CASE-SYN-104.',
    releaseStatus: 'Preview concept',
  },
  {
    id: 'AGT-02',
    name: 'Priority Triage Assistant',
    workflow: 'case-management',
    workflowLabel: 'Case management',
    purpose: 'Suggests priority tier with clear rationale text.',
    trigger: 'Report queued for screening in PV Triage.',
    output: 'Recommended priority band and plain-language reason.',
    reviewPoint: 'Triage reviewer confirms or overrides priority level.',
    moduleName: 'PV Triage',
    modulePath: '/platform/pv-triage/',
    sampleTask: 'Suggest high priority on TRI-SYN-21 due to serious incident phrase.',
    releaseStatus: 'Preview concept',
  },
  {
    id: 'AGT-03',
    name: 'Aggregate Summary Drafter',
    workflow: 'reports',
    workflowLabel: 'Reporting',
    purpose: 'Drafts narrative paragraphs anchored to locked report tables.',
    trigger: 'Author selects a verified table inside PV Publisher.',
    output: 'Draft narrative section with linked cell references.',
    reviewPoint: 'Medical writer verifies every value and approves wording.',
    moduleName: 'PV Reports',
    modulePath: '/platform/pv-reports/',
    sampleTask: 'Draft quarterly summary note from REP-SYN-04 table.',
    releaseStatus: 'Preview concept',
  },
  {
    id: 'AGT-04',
    name: 'Obligation Clause Extractor',
    workflow: 'reports',
    workflowLabel: 'Reporting',
    purpose: 'Identifies potential due dates and partner duties in draft agreements.',
    trigger: 'New agreement document uploaded for review.',
    output: 'Proposed obligation checklist with owner placeholders.',
    reviewPoint: 'PV Agreements manager and legal review before activation.',
    moduleName: 'PV Agreements',
    modulePath: '/platform/pv-agreements/',
    sampleTask: 'Flag quarterly reconciliation clause on SDE-SYN-2026.',
    releaseStatus: 'Unreleased (planned)',
  },
  {
    id: 'AGT-05',
    name: 'Signal Theme Summarizer',
    workflow: 'signal',
    workflowLabel: 'Signal',
    purpose: 'Groups recurring timing and reaction notes across supporting cases.',
    trigger: 'Safety scientist opens a sample alert in PV Signal.',
    output: 'Structured summary bullets linked to case IDs.',
    reviewPoint: 'Signal committee evaluates evidence and records disposition.',
    moduleName: 'PV Signal',
    modulePath: '/platform/pv-signal/',
    sampleTask: 'Summarize shared onset timing across 6 synthetic cases on SIG-SYN-09.',
    releaseStatus: 'Preview concept',
  },
  {
    id: 'AGT-06',
    name: 'Comparison Text Assistant',
    workflow: 'signal',
    workflowLabel: 'Signal',
    purpose: 'Generates plain-language summaries matching analytic charts.',
    trigger: 'Analyst runs a population comparison query.',
    output: 'Text description referencing identical cohort and timeframe.',
    reviewPoint: 'Analyst validates numbers against chart before sharing.',
    moduleName: 'PV Analytics',
    modulePath: '/platform/pv-analytics/',
    sampleTask: 'Summarize Cohort A vs. Cohort B comparison on AN-SYN-18.',
    releaseStatus: 'Unreleased (planned)',
  },
];

export const GOVERNANCE_DECISION_TRACE = {
  recordId: 'GOV-SYN-301',
  modelVersion: 'pvone-preview-synth-v0 (synthetic label)',
  originalInput: '“Reported dizziness two hours after morning dose.”',
  suggestedField: 'Event term: Dizziness · Seriousness: Non-serious (draft)',
  confidenceLabel: '0.86 (synthetic illustrative score — not a production benchmark)',
  reviewerEdit: 'Edited by Safety Reviewer: Added note “Dose timing confirmed via PV Portal; monitor follow-up response.”',
  finalOutcome: 'Accepted with dosage clarification · Logged in immutable history',
  reviewerRole: 'Safety Reviewer (synthetic example)',
  timestamp: '2026-10-14 · Synthetic timeline',
};
