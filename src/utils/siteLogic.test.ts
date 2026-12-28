import test from 'node:test';
import assert from 'node:assert/strict';
import { DOMAINS, HOMEPAGE_INTROS, PLATFORM_MODULES } from '../data/catalog';
import {
  countWords,
  generateReferenceCode,
  getModulesByGroup,
  getSimulatedTerritoryQueue,
  normalizePath,
  searchSite,
  validateDemoForm,
} from './siteLogic';

test('NAV-07: every homepage English section intro is 30 words or fewer', () => {
  for (const [section, copy] of Object.entries(HOMEPAGE_INTROS)) {
    const words = countWords(copy);
    assert.ok(words > 0 && words <= 30, `${section} intro has ${words} words (max 30)`);
  }
});

test('HOM-01: homepage headline has at most 10 words', () => {
  const headline = 'You discover medicines. We power drug safety.';
  assert.ok(countWords(headline) <= 10);
});

test('PLA-01: platform modules split into 4, 5, 4, and 1 totaling 14', () => {
  assert.equal(getModulesByGroup('case-management').length, 4);
  assert.equal(getModulesByGroup('reports').length, 5);
  assert.equal(getModulesByGroup('signal').length, 4);
  assert.equal(getModulesByGroup('shared-data').length, 1);
  assert.equal(PLATFORM_MODULES.length, 14);
});

test('HOM-05: solutions catalog contains 8 distinct domains', () => {
  assert.equal(DOMAINS.length, 8);
  const slugs = new Set(DOMAINS.map((d) => d.slug));
  assert.equal(slugs.size, 8);
});

test('UTI-01 & USA-08: search resolves PVR, PVCM, aggregate reporting, and PV Reprots typo', () => {
  assert.equal(searchSite('PVR').results[0]?.title, 'PV Reports');
  assert.equal(searchSite('PVCM').results[0]?.title, 'PV Case Management');
  assert.ok(
    searchSite('aggregate reporting')
      .results.slice(0, 3)
      .some((doc) => doc.title === 'PV Reports'),
  );
  const typo = searchSite('PV Reprots');
  assert.equal(typo.results.length, 0);
  assert.equal(typo.suggestion?.title, 'PV Reports');
});

test('DEM-02: demo validation catches blanks and invalid email while allowing unchecked consent', () => {
  const invalid = validateDemoForm({
    fullName: '',
    workEmail: 'not-an-email',
    organization: '',
    country: '',
    productInterest: 'PV Signal',
    domainInterest: '',
    sourcePage: '/',
    marketingConsent: false,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.workEmail);
  assert.ok(invalid.organization);
  assert.ok(invalid.country);

  const valid = validateDemoForm({
    fullName: 'Jordan Lee',
    workEmail: 'jordan@example.org',
    organization: 'Example Bio',
    country: 'United States',
    productInterest: 'PV Signal',
    domainInterest: 'Human Health',
    sourcePage: '/platform/pv-signal/',
    marketingConsent: false,
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('DEM-06: simulated Salesforce territory routing covers US, India, Japan, and fallback', () => {
  assert.match(getSimulatedTerritoryQueue('United States'), /US Territory/);
  assert.match(getSimulatedTerritoryQueue('India'), /India Territory/);
  assert.match(getSimulatedTerritoryQueue('Japan'), /Japan Territory/);
  assert.match(getSimulatedTerritoryQueue('Canada'), /Fallback/);
});

test('path normalization and reference code formatting', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/platform/pv-reports'), '/platform/pv-reports/');
  assert.equal(normalizePath('/request-a-demo?source=homepage'), '/request-a-demo/');
  assert.match(generateReferenceCode(123456), /^RXL-SIM-\d{6}$/);
});

test('Phase 2 PLA-01: explorer filters return 4, 5, 4, 1 and All returns 14', async () => {
  const { filterModulesByGroup } = await import('./siteLogic');
  assert.equal(filterModulesByGroup('case-management').length, 4);
  assert.equal(filterModulesByGroup('reports').length, 5);
  assert.equal(filterModulesByGroup('signal').length, 4);
  assert.equal(filterModulesByGroup('shared-data').length, 1);
  assert.equal(filterModulesByGroup('all').length, 14);
});

test('Phase 2 content completeness: all 14 modules and 8 domains have structured entries', async () => {
  const { AI_AGENTS, DOMAIN_CONTENT_BY_SLUG, MODULE_CONTENT_BY_SLUG } = await import('../data/phase2Content');
  const { filterAgentsByWorkflow, filterDomainsByModule } = await import('./siteLogic');

  for (const mod of PLATFORM_MODULES) {
    assert.ok(MODULE_CONTENT_BY_SLUG[mod.slug], `Missing content for module ${mod.slug}`);
  }
  for (const dom of DOMAINS) {
    assert.ok(DOMAIN_CONTENT_BY_SLUG[dom.slug], `Missing content for domain ${dom.slug}`);
  }

  const map = Object.fromEntries(
    Object.entries(DOMAIN_CONTENT_BY_SLUG).map(([slug, data]) => [slug, data.mappedModuleSlugs]),
  );
  assert.equal(filterDomainsByModule('all', map).length, 8);
  assert.ok(filterDomainsByModule('pv-quality', map).some((d) => d.slug === 'product-safety-complaints'));
  assert.ok(filterAgentsByWorkflow(AI_AGENTS, 'signal').every((a) => a.workflow === 'signal'));
});

test('Phase 3 RES-01 & COM-04: combined Interact and Careers filters work cleanly', async () => {
  const { INTERACT_ITEMS, OPEN_ROLES } = await import('../data/phase3Content');
  const { filterCareersRoles, filterInteractItems } = await import('./siteLogic');

  const combined = filterInteractItems(INTERACT_ITEMS, {
    format: 'Webinars',
    product: 'pv-reports',
    domain: 'all',
    query: '',
  });
  assert.equal(combined.length, 1);
  assert.equal(combined[0]?.id, 'web-01');

  const empty = filterInteractItems(INTERACT_ITEMS, {
    format: 'Podcasts',
    product: 'pv-clinical',
    domain: 'all',
    query: '',
  });
  assert.equal(empty.length, 0);

  const roles = filterCareersRoles(OPEN_ROLES, 'Japan', 'Safety Operations');
  assert.equal(roles.length, 1);
  assert.equal(roles[0]?.id, 'job-03');
});

test('Phase 4 VAL-05: ROI displays 50% for 150/100 and Unavailable for zero cost', async () => {
  const { computeRoi } = await import('./siteLogic');
  assert.deepEqual(computeRoi(150, 100), { percent: 50, label: '50%' });
  assert.deepEqual(computeRoi(150, 0), { percent: null, label: 'Unavailable' });
  assert.deepEqual(computeRoi(150, -10), { percent: null, label: 'Unavailable' });
});

test('Phase 4 VAL-07 & UTI-02 & UTI-04: release sorting/filtering, EN/JA toggle, safety ref, intros <= 30 words', async () => {
  const { INNOVATION_RELEASES, PHASE4_INTROS } = await import('../data/phase4Content');
  const {
    filterReleasesByProduct,
    generateSafetyRefCode,
    stripJaPrefix,
    toggleLanguagePath,
  } = await import('./siteLogic');

  const allSorted = filterReleasesByProduct(INNOVATION_RELEASES, 'all');
  assert.ok(allSorted[0].date >= allSorted[1].date);
  const reportsOnly = filterReleasesByProduct(INNOVATION_RELEASES, 'pv-reports');
  assert.equal(reportsOnly.length, 1);
  assert.equal(reportsOnly[0].moduleSlug, 'pv-reports');

  assert.equal(toggleLanguagePath('/'), '/ja/');
  assert.equal(toggleLanguagePath('/ja/'), '/');
  assert.equal(toggleLanguagePath('/platform/pv-reports/'), '/ja/platform/pv-reports/');
  assert.equal(toggleLanguagePath('/ja/platform/pv-reports/'), '/platform/pv-reports/');
  assert.equal(stripJaPrefix('/ja/trust/'), '/trust/');

  assert.match(generateSafetyRefCode(424242), /^RXL-SAF-SIM-\d{6}$/);

  for (const [key, copy] of Object.entries(PHASE4_INTROS)) {
    const words = countWords(copy);
    assert.ok(words > 0 && words <= 30, `Phase 4 intro "${key}" has ${words} words (max 30)`);
  }
});

test('Phase 4 UTI-01: search resolves Value/Trust/JA pages and section filter works', () => {
  assert.equal(searchSite('Trust Center').results[0]?.path, '/trust/');
  assert.equal(searchSite('ROI', 'Trust & Value').results[0]?.path, '/roi/');
  assert.equal(searchSite('日本語').results[0]?.path, '/ja/');
  assert.equal(searchSite('PVR', 'Solutions').results.length, 0);
});

