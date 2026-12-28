export type InteractFormat =
  | 'Case studies'
  | 'Webinars'
  | 'Events'
  | 'Podcasts'
  | 'Insights'
  | 'Publications'
  | 'News';

export interface InteractEntry {
  id: string;
  reqId: string;
  title: string;
  format: InteractFormat;
  dateISO: string;
  dateDisplay: string;
  timeZone?: string;
  isPast?: boolean;
  productSlugs: string[];
  domainSlugs: string[];
  summary: string;
  details: string;
  authorOrSpeaker?: string;
  venueOrChannel?: string;
  duration?: string;
  fileInfo?: string;
  transcript?: string[];
  ctaLabel: string;
}

export const INTERACT_FORMATS: InteractFormat[] = [
  'Case studies',
  'Webinars',
  'Events',
  'Podcasts',
  'Insights',
  'Publications',
  'News',
];

export const INTERACT_ITEMS: InteractEntry[] = [
  {
    id: 'cs-01',
    reqId: 'RES-02',
    title: 'Sample Case Study: Streamlining Periodic Safety Summaries',
    format: 'Case studies',
    dateISO: '2026-11-12',
    dateDisplay: 'November 12, 2026',
    productSlugs: ['pv-reports', 'pv-publisher'],
    domainSlugs: ['human-health'],
    summary: 'Challenge, solution, module link, and sample scope placeholder without real customer identifiers.',
    details: 'Challenge: Disconnected reporting spreadsheets slowed review cycles. Solution: Unified periodic and ad hoc tables in PV Reports feeding PV Publisher. Measured outcome: Pending client approval (no figures invented).',
    venueOrChannel: 'Anonymous sample study · Pending client approval',
    ctaLabel: 'Read sample',
  },
  {
    id: 'web-01',
    reqId: 'RES-03',
    title: 'Sample Webinar: Preparing Aggregate Safety Reports',
    format: 'Webinars',
    dateISO: '2027-02-18',
    dateDisplay: 'February 18, 2027 · 10:00 AM',
    timeZone: 'EST',
    isPast: false,
    productSlugs: ['pv-reports', 'pv-central'],
    domainSlugs: ['human-health', 'medication-errors'],
    summary: 'Upcoming sample session illustrating registration flow, time zone display, and speaker listing.',
    details: 'Demonstrates how teams coordinate recurring periodic summaries and operational sign-off queues inside PV Reports and PV Central. Registration runs in Demo mode only.',
    authorOrSpeaker: 'Sample Speaker (Reporting Product Lead)',
    venueOrChannel: 'Online session',
    duration: '45 min',
    ctaLabel: 'Register',
  },
  {
    id: 'web-02',
    reqId: 'RES-03',
    title: 'Sample Webinar Replay: Signal Detection Review Workflow',
    format: 'Webinars',
    dateISO: '2026-09-24',
    dateDisplay: 'September 24, 2026',
    timeZone: 'UTC',
    isPast: true,
    productSlugs: ['pv-signal', 'pv-analytics'],
    domainSlugs: ['cosmetovigilance', 'human-health'],
    summary: 'Recorded sample session demonstrating alert triage, supporting cases, captions, and transcript access.',
    details: 'Past recording closed for registration. Captions and full transcript remain accessible directly below the player preview.',
    authorOrSpeaker: 'Sample Speaker (Signal Lead)',
    venueOrChannel: 'On-demand replay',
    duration: '38 min',
    transcript: [
      '00:00 Welcome to this sample signal detection replay.',
      '00:15 Supporting cases stay linked directly inside each alert record.',
      '00:35 Committees document final dispositions and rationale transparently.',
    ],
    ctaLabel: 'Watch',
  },
  {
    id: 'evt-01',
    reqId: 'RES-04',
    title: 'Sample Event: Global Drug Safety Forum',
    format: 'Events',
    dateISO: '2027-04-08',
    dateDisplay: 'April 8–9, 2027',
    timeZone: 'CET',
    isPast: false,
    productSlugs: ['pv-case-management', 'pv-reports', 'pv-signal'],
    domainSlugs: ['human-health', 'medical-devices'],
    summary: 'Upcoming sample conference listing sorted earliest first with venue and time zone.',
    details: 'Illustrative upcoming event card showing venue, time zone, and Demo mode meeting request link.',
    venueOrChannel: 'Sample Conference Center, Regional Hub',
    ctaLabel: 'View details',
  },
  {
    id: 'evt-02',
    reqId: 'RES-04',
    title: 'Sample Event: Autumn Pharmacovigilance Briefing',
    format: 'Events',
    dateISO: '2026-10-05',
    dateDisplay: 'October 5, 2026',
    timeZone: 'EST',
    isPast: true,
    productSlugs: ['pv-datahub', 'pv-gateway'],
    domainSlugs: ['human-health', 'animal-health'],
    summary: 'Archived sample event demonstrating removal of booking actions after end date passes.',
    details: 'This event has ended and moved automatically to the past archive. Booking is closed.',
    venueOrChannel: 'Sample Venue · Past archive',
    ctaLabel: 'View archive',
  },
  {
    id: 'pod-01',
    reqId: 'RES-05',
    title: 'Sample Podcast: Connecting Intake, Reports, and Signals',
    format: 'Podcasts',
    dateISO: '2026-11-28',
    dateDisplay: 'November 28, 2026',
    productSlugs: ['pv-datahub', 'pv-case-management'],
    domainSlugs: ['human-health', 'product-safety-complaints'],
    summary: 'Keyboard-accessible sample audio preview with a readable transcript.',
    details: 'Discusses how one shared data foundation prevents duplicate reconciliations across case intake, reporting, and signal evaluation.',
    authorOrSpeaker: 'Sample Guest (Safety Operations Lead)',
    duration: '18:20',
    transcript: [
      '00:00 Host: Welcome to this sample episode on connected drug safety.',
      '04:10 Guest: Shared data cuts out repetitive spreadsheet checks between teams.',
      '12:40 Host: Full transcripts ensure accessibility even without audio playback.',
    ],
    ctaLabel: 'Listen',
  },
  {
    id: 'ins-01',
    reqId: 'RES-06',
    title: 'Sample Insight: Designing Human-Reviewed AI Workflows',
    format: 'Insights',
    dateISO: '2026-12-03',
    dateDisplay: 'December 3, 2026',
    productSlugs: ['pv-signal', 'pv-case-management'],
    domainSlugs: ['medical-affairs', 'human-health'],
    summary: 'Sample article structure with author, date, topic, and related product destinations.',
    details: 'Outlines how transparent suggestion labels, model version history, and mandatory reviewer sign-off keep accountability with safety teams.',
    authorOrSpeaker: 'Sample Author (Editorial Team)',
    duration: '4 min read',
    ctaLabel: 'Read article',
  },
  {
    id: 'pub-01',
    reqId: 'RES-07',
    title: 'Sample Publication: Modular Drug Safety Reference Brief',
    format: 'Publications',
    dateISO: '2026-10-20',
    dateDisplay: 'October 20, 2026',
    productSlugs: ['pv-datahub', 'pv-reports'],
    domainSlugs: ['human-health', 'medical-inquiries'],
    summary: 'Lists publication date, summary, file type, and size with an inline accessible preview.',
    details: 'Sample reference brief summarizing the 3 × 14 × 8 × 1 modular architecture. No external unverified PDF link is attached in Demo mode.',
    fileInfo: 'PDF placeholder · 1.2 MB (sample)',
    ctaLabel: 'Preview brief',
  },
  {
    id: 'news-01',
    reqId: 'RES-08',
    title: 'Sample News: Platform Navigation & Explorer Update',
    format: 'News',
    dateISO: '2026-12-15',
    dateDisplay: 'December 15, 2026',
    productSlugs: ['pv-case-management', 'pv-reports', 'pv-signal'],
    domainSlugs: ['human-health'],
    summary: 'Dated sample announcement illustrating newest-first sorting in the news feed.',
    details: 'Example company release slot illustrating dated announcements linked back to Platform and Interact.',
    ctaLabel: 'Read update',
  },
  {
    id: 'news-02',
    reqId: 'RES-08',
    title: 'Sample News: Partner Collaboration Framework Preview',
    format: 'News',
    dateISO: '2026-11-02',
    dateDisplay: 'November 2, 2026',
    productSlugs: ['pv-agreements', 'pv-gateway'],
    domainSlugs: ['product-safety-complaints'],
    summary: 'Earlier sample announcement demonstrating chronological news ordering.',
    details: 'Illustrative notice highlighting partner obligation tracking and electronic safety data exchange.',
    ctaLabel: 'Read update',
  },
];

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  status: string;
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'lead-01',
    name: 'Sample Profile 01 (Pending name)',
    role: 'Executive Leadership · Placeholder',
    bio: 'Approved biography, portrait, and title will replace this placeholder after client sign-off.',
    status: 'Pending client approval',
  },
  {
    id: 'lead-02',
    name: 'Sample Profile 02 (Pending name)',
    role: 'Product & Engineering · Placeholder',
    bio: 'Approved leadership background describing product architecture stewardship will appear here once cleared.',
    status: 'Pending client approval',
  },
  {
    id: 'lead-03',
    name: 'Sample Profile 03 (Pending name)',
    role: 'Global Safety & Operations · Placeholder',
    bio: 'Approved executive summary covering customer delivery and regulatory alignment will appear here.',
    status: 'Pending client approval',
  },
];

export interface OfficeLocation {
  id: string;
  region: 'North America' | 'Europe' | 'Asia-Pacific';
  country: string;
  city: string;
  address: string;
  contactNote: string;
}

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'loc-us',
    region: 'North America',
    country: 'United States',
    city: 'Regional Office (Sample)',
    address: 'Street address pending Operations confirmation',
    contactNote: 'Sales & support routing available via Contact page',
  },
  {
    id: 'loc-eu',
    region: 'Europe',
    country: 'United Kingdom / EU',
    city: 'European Hub (Sample)',
    address: 'Street address pending Operations confirmation',
    contactNote: 'Regional inquiries routed via Contact page',
  },
  {
    id: 'loc-in',
    region: 'Asia-Pacific',
    country: 'India',
    city: 'Delivery Center (Sample)',
    address: 'Street address pending Operations confirmation',
    contactNote: 'Operations & engineering contact via Contact page',
  },
  {
    id: 'loc-jp',
    region: 'Asia-Pacific',
    country: 'Japan',
    city: 'Japan Office (Sample)',
    address: 'Street address pending Operations confirmation',
    contactNote: 'Localized inquiries routed to Japan team (Demo mode)',
  },
];

export interface OpenRole {
  id: string;
  title: string;
  team: 'Engineering' | 'Product' | 'Safety Operations' | 'Customer Success';
  location: 'United States' | 'India' | 'Japan' | 'Remote';
  summary: string;
}

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'job-01',
    title: 'Sample Role: Senior Frontend Engineer',
    team: 'Engineering',
    location: 'United States',
    summary: 'Accessible web interfaces for drug safety review workflows.',
  },
  {
    id: 'job-02',
    title: 'Sample Role: Pharmacovigilance Product Specialist',
    team: 'Product',
    location: 'India',
    summary: 'Translates aggregate reporting and case workflows into modular capabilities.',
  },
  {
    id: 'job-03',
    title: 'Sample Role: Safety Data Analyst',
    team: 'Safety Operations',
    location: 'Japan',
    summary: 'Supports signal review consistency and multilingual documentation.',
  },
  {
    id: 'job-04',
    title: 'Sample Role: Implementation Consultant',
    team: 'Customer Success',
    location: 'Remote',
    summary: 'Guides customer onboarding across case management, reporting, and signals.',
  },
];

export const CONTACT_DESTINATIONS = [
  {
    key: 'sales',
    label: 'Sales & Demos',
    description: 'Schedule a product walkthrough or ask about licensing.',
    actionLabel: 'Open Request a Demo',
    to: '/request-a-demo/?source=%2Fcontact%2F',
    note: 'Demo mode · Simulated Salesforce routing',
  },
  {
    key: 'support',
    label: 'Product Support',
    description: 'Existing customer assistance and operational questions.',
    actionLabel: 'Preview support routing',
    to: '/contact/?destination=support',
    note: 'Simulated support desk path · Pending client approval',
  },
  {
    key: 'careers',
    label: 'Careers',
    description: 'Explore open positions by team and region.',
    actionLabel: 'Browse open roles',
    to: '/careers/',
    note: 'Sample roles pending HR approval',
  },
  {
    key: 'partners',
    label: 'Partners',
    description: 'Technology alliances and regional partner inquiries.',
    actionLabel: 'Open partner inquiry',
    to: '/partners/',
    note: 'Dedicated partner queue separate from sales demos',
  },
  {
    key: 'safety',
    label: 'Safety Reporting',
    description: 'Suspected adverse events bypass marketing forms completely.',
    actionLabel: 'Safety reporting guidance',
    to: '/safety-reporting/',
    note: 'Dedicated safety handoff path',
  },
];
