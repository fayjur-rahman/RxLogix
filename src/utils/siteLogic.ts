import {
  COMPANY_LINKS,
  DOMAINS,
  INTERACT_LINKS,
  PLATFORM_MODULES,
  PVONE_LINKS,
  VALUE_LINKS,
  type ModuleGroupId,
} from '../data/catalog';

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function normalizePath(pathname: string): string {
  const [clean] = pathname.split('?');
  const withoutHash = clean.split('#')[0] || '/';
  if (withoutHash === '/') return '/';
  return withoutHash.endsWith('/') ? withoutHash : `${withoutHash}/`;
}

export function getModulesByGroup(group: ModuleGroupId) {
  return PLATFORM_MODULES.filter((mod) => mod.group === group);
}

export function filterModulesByGroup(group: 'all' | ModuleGroupId) {
  if (group === 'all') return PLATFORM_MODULES;
  return PLATFORM_MODULES.filter((mod) => mod.group === group);
}

export function filterDomainsByModule(moduleSlug: string, domainModuleMap: Record<string, string[]>) {
  if (!moduleSlug || moduleSlug === 'all') return DOMAINS;
  return DOMAINS.filter((domain) => (domainModuleMap[domain.slug] ?? [domain.primaryModuleSlug]).includes(moduleSlug));
}

export function filterAgentsByWorkflow<T extends { workflow: string }>(agents: T[], workflow: string): T[] {
  if (!workflow || workflow === 'all') return agents;
  return agents.filter((agent) => agent.workflow === workflow);
}

export interface InteractFilterCriteria {
  format: string;
  product: string;
  domain: string;
  query: string;
}

export function filterInteractItems<
  T extends { title: string; summary: string; format: string; productSlugs: string[]; domainSlugs: string[] },
>(items: T[], criteria: InteractFilterCriteria): T[] {
  const q = criteria.query.trim().toLowerCase();
  return items.filter((item) => {
    if (criteria.format && criteria.format !== 'all' && item.format !== criteria.format) return false;
    if (criteria.product && criteria.product !== 'all' && !item.productSlugs.includes(criteria.product)) return false;
    if (criteria.domain && criteria.domain !== 'all' && !item.domainSlugs.includes(criteria.domain)) return false;
    if (q) {
      const hay = `${item.title} ${item.summary} ${item.format}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function filterCareersRoles<T extends { location: string; team: string }>(
  roles: T[],
  location: string,
  team: string,
): T[] {
  return roles.filter((role) => {
    if (location && location !== 'all' && role.location !== location) return false;
    if (team && team !== 'all' && role.team !== team) return false;
    return true;
  });
}

export interface SearchDocument {
  id: string;
  title: string;
  category: string;
  path: string;
  summary: string;
  keywords: string[];
}

export const SEARCH_INDEX: SearchDocument[] = [
  ...PLATFORM_MODULES.map((m) => ({
    id: m.id,
    title: m.name,
    category: `Platform · ${m.groupLabel}`,
    path: m.path,
    summary: m.summary,
    keywords: [
      m.name.toLowerCase(),
      m.abbreviation.toLowerCase(),
      m.groupLabel.toLowerCase(),
      m.taskLabel?.toLowerCase() ?? '',
      m.slug === 'pv-reports' ? 'aggregate reporting periodic summary pvr' : '',
      m.slug === 'pv-case-management' ? 'case intake follow-up review pvcm' : '',
      m.slug === 'pv-signal' ? 'signal detection alert pvs' : '',
    ].filter(Boolean),
  })),
  ...DOMAINS.map((d) => ({
    id: d.id,
    title: d.name,
    category: 'Solutions · Domain',
    path: d.path,
    summary: d.summary,
    keywords: [d.name.toLowerCase(), d.primaryModuleName.toLowerCase(), d.summary.toLowerCase()],
  })),
  ...PVONE_LINKS.map((p, idx) => ({
    id: `PVO-0${idx + 1}`,
    title: p.label,
    category: 'PVOne.AI',
    path: p.path,
    summary: p.description,
    keywords: [p.label.toLowerCase(), 'ai', 'intelligence layer', 'pvone', 'agent', 'governance'],
  })),
  ...INTERACT_LINKS.map((i, idx) => ({
    id: `RES-LINK-${idx + 1}`,
    title: i.label,
    category: 'Interact',
    path: i.path,
    summary: i.description,
    keywords: [i.label.toLowerCase(), i.description.toLowerCase(), 'recording', 'replay'],
  })),
  ...COMPANY_LINKS.map((c, idx) => ({
    id: `COM-LINK-${idx + 1}`,
    title: c.label,
    category: 'Company',
    path: c.path,
    summary: c.description,
    keywords: [c.label.toLowerCase(), c.description.toLowerCase()],
  })),
  ...VALUE_LINKS.map((v, idx) => ({
    id: `VAL-0${idx + 1}`,
    title: v.label,
    category: 'Trust & Value',
    path: v.path,
    summary: v.description,
    keywords: [v.label.toLowerCase(), v.description.toLowerCase()],
  })),
  {
    id: 'UTI-03',
    title: 'Privacy & Cookie Preferences',
    category: 'Utility',
    path: '/privacy/',
    summary: 'Regional privacy notices and optional cookie preference controls.',
    keywords: ['privacy', 'cookies', 'consent', 'preferences'],
  },
  {
    id: 'UTI-04',
    title: 'Safety Reporting',
    category: 'Utility',
    path: '/safety-reporting/',
    summary: 'Reporting guidance and dedicated handoff path outside marketing forms.',
    keywords: ['safety reporting', 'adverse event', 'handoff', 'urgent'],
  },
  {
    id: 'DEM-01',
    title: 'Request a Demo',
    category: 'Demo',
    path: '/request-a-demo/',
    summary: 'Schedule a walkthrough of RxLogix modules (simulated Salesforce routing).',
    keywords: ['demo', 'request', 'schedule', 'walkthrough', 'sales'],
  },
  {
    id: 'UTI-02',
    title: 'RxLogix 日本語 (Draft translation)',
    category: 'Utility · Language',
    path: '/ja/',
    summary: 'Japanese preview route labeled Draft translation, needs native review.',
    keywords: ['japanese', 'ja', '日本語', 'japan', 'language'],
  },
  {
    id: 'VAL-02-KEY',
    title: 'Build vs. Buy',
    category: 'Trust & Value',
    path: '/build-vs-buy/',
    summary: 'Compare staffing, maintenance, validation, duplicate work, and AI operating costs.',
    keywords: ['build vs buy', 'tco', 'comparison', 'in-house', 'subscription'],
  },
  {
    id: 'VAL-03-KEY',
    title: 'Ownership Costs',
    category: 'Trust & Value',
    path: '/ownership-costs/',
    summary: 'One-time and recurring cost structure for custom build versus subscription.',
    keywords: ['ownership costs', 'tco', 'pricing structure', 'recurring', 'validation cost'],
  },
  {
    id: 'VAL-05-KEY',
    title: 'ROI Business Case',
    category: 'Trust & Value',
    path: '/roi/',
    summary: 'Structured baseline, benefit, cost, and period template.',
    keywords: ['roi', 'return on investment', 'business case', 'value'],
  },
  {
    id: 'VAL-07-KEY',
    title: 'Innovation & Release History',
    category: 'Trust & Value',
    path: '/innovation/',
    summary: 'Dated sample module release notes and separately labeled planned concepts.',
    keywords: ['innovation', 'release notes', 'changelog', 'updates', 'planned'],
  },
  {
    id: 'VAL-08-KEY',
    title: 'Trust Center',
    category: 'Trust & Value',
    path: '/trust/',
    summary: 'Hosting, integrations, migration, validation, security review, and restricted requests.',
    keywords: ['trust center', 'security', 'validation', 'hosting', 'gxp', 'certifications'],
  },
];

// Deduplicate search index entries by path while preserving first entry
const SEEN_SEARCH_PATHS = new Set<string>();
const DEDUPED_SEARCH_INDEX: SearchDocument[] = [];
for (const doc of SEARCH_INDEX) {
  if (!SEEN_SEARCH_PATHS.has(doc.path)) {
    SEEN_SEARCH_PATHS.add(doc.path);
    DEDUPED_SEARCH_INDEX.push(doc);
  } else {
    const existing = DEDUPED_SEARCH_INDEX.find((d) => d.path === doc.path);
    if (existing) {
      existing.keywords = Array.from(new Set([...existing.keywords, ...doc.keywords]));
    }
  }
}

export function getSearchIndex(): SearchDocument[] {
  return DEDUPED_SEARCH_INDEX;
}

function editDistance(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array.from({ length: b.length + 1 }, () => 0),
  );
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

export interface SearchOutput {
  results: SearchDocument[];
  suggestion: SearchDocument | null;
}

export function searchSite(rawQuery: string, categoryFilter?: string): SearchOutput {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return { results: [], suggestion: null };
  }

  const pool =
    categoryFilter && categoryFilter !== 'all'
      ? DEDUPED_SEARCH_INDEX.filter((doc) => doc.category.startsWith(categoryFilter))
      : DEDUPED_SEARCH_INDEX;

  const scored = pool.map((doc) => {
    const titleLower = doc.title.toLowerCase();
    let score = 0;
    if (titleLower === q) score += 100;
    else if (doc.keywords.some((k) => k === q)) score += 95;
    else if (titleLower.includes(q)) score += 70;
    else if (doc.keywords.some((k) => k.includes(q))) score += 60;
    else if (doc.summary.toLowerCase().includes(q)) score += 40;
    else {
      const tokens = q.split(/\s+/).filter(Boolean);
      const tokenMatches = tokens.filter(
        (t) =>
          titleLower.includes(t) ||
          doc.summary.toLowerCase().includes(t) ||
          doc.keywords.some((k) => k.includes(t)),
      );
      if (tokenMatches.length === tokens.length && tokens.length > 0) {
        score += 50;
      }
    }
    return { doc, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));

  if (scored.length > 0) {
    return { results: scored.map((s) => s.doc), suggestion: null };
  }

  // Spelling suggestion for near matches (USA-08: e.g. "PV Reprots" -> "PV Reports")
  let bestDoc: SearchDocument | null = null;
  let bestDist = Infinity;
  for (const doc of DEDUPED_SEARCH_INDEX) {
    const dist = editDistance(q, doc.title.toLowerCase());
    const threshold = Math.max(2, Math.floor(doc.title.length * 0.3));
    if (dist <= threshold && dist < bestDist) {
      bestDist = dist;
      bestDoc = doc;
    }
  }
  return { results: [], suggestion: bestDoc };
}

export interface DemoFormInput {
  fullName: string;
  workEmail: string;
  organization: string;
  country: string;
  productInterest: string;
  domainInterest: string;
  sourcePage: string;
  marketingConsent: boolean;
}

export type DemoFormErrors = Partial<Record<'fullName' | 'workEmail' | 'organization' | 'country', string>>;

export function validateDemoForm(input: DemoFormInput): DemoFormErrors {
  const errors: DemoFormErrors = {};
  if (!input.fullName.trim()) {
    errors.fullName = 'Enter your full name.';
  }
  const email = input.workEmail.trim();
  if (!email) {
    errors.workEmail = 'Enter your work email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.workEmail = 'Enter a valid email address (for example, name@company.com).';
  }
  if (!input.organization.trim()) {
    errors.organization = 'Enter your organization name.';
  }
  if (!input.country.trim()) {
    errors.country = 'Select your country or region.';
  }
  return errors;
}

export function getSimulatedTerritoryQueue(country: string): string {
  if (country === 'United States') return 'Simulated Salesforce US Territory Queue';
  if (country === 'India') return 'Simulated Salesforce India Territory Queue';
  if (country === 'Japan') return 'Simulated Salesforce Japan Territory Queue';
  return 'Simulated Salesforce Global Fallback Queue';
}

export function generateReferenceCode(seedTimestamp: number): string {
  const suffix = Math.abs(seedTimestamp % 1000000)
    .toString()
    .padStart(6, '0');
  return `RXL-SIM-${suffix}`;
}

export function computeRoi(
  benefit: number,
  cost: number,
): { percent: number | null; label: string } {
  if (!Number.isFinite(benefit) || !Number.isFinite(cost) || cost <= 0) {
    return { percent: null, label: 'Unavailable' };
  }
  const percent = ((benefit - cost) / cost) * 100;
  const rounded = Math.round(percent * 10) / 10;
  return { percent: rounded, label: `${rounded}%` };
}

export function sortReleasesNewestFirst<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function filterReleasesByProduct<T extends { moduleSlug: string; date: string }>(
  items: T[],
  moduleSlug: string,
): T[] {
  const sorted = sortReleasesNewestFirst(items);
  if (!moduleSlug || moduleSlug === 'all') return sorted;
  return sorted.filter((item) => item.moduleSlug === moduleSlug);
}

export function stripJaPrefix(pathname: string): string {
  const normalized = normalizePath(pathname);
  if (normalized === '/ja/') return '/';
  if (normalized.startsWith('/ja/')) {
    return normalizePath(normalized.slice(3));
  }
  return normalized;
}

export function toggleLanguagePath(pathname: string): string {
  const normalized = normalizePath(pathname);
  if (normalized === '/ja/' || normalized.startsWith('/ja/')) {
    return stripJaPrefix(normalized);
  }
  if (normalized === '/') return '/ja/';
  return `/ja${normalized}`;
}

export function generateSafetyRefCode(seedTimestamp: number): string {
  const suffix = Math.abs(seedTimestamp % 1000000)
    .toString()
    .padStart(6, '0');
  return `RXL-SAF-SIM-${suffix}`;
}

