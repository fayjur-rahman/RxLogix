import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Lock,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';
import {
  BUILD_VS_BUY_ACCORDIONS,
  BUILD_VS_BUY_ROWS,
  INNOVATION_RELEASES,
  OWNERSHIP_COST_ASSUMPTIONS,
  OWNERSHIP_COST_LINES,
  PHASE4_INTROS,
  REGULATORY_SLOTS,
  RESTRICTED_DOCUMENTS,
  ROI_SYNTHETIC_CASE,
  TRUST_PILLARS,
  WHY_RXLOGIX_PILLARS,
} from '../data/phase4Content';
import { computeRoi, filterReleasesByProduct } from '../utils/siteLogic';

function ValueSubNav({ activePath }: { activePath: string }) {
  const items = [
    { label: 'Why RxLogix', path: '/why-rxlogix/' },
    { label: 'Build vs. Buy', path: '/build-vs-buy/' },
    { label: 'Ownership Costs', path: '/ownership-costs/' },
    { label: 'ROI', path: '/roi/' },
    { label: 'Regulatory Adoption', path: '/regulatory-adoption/' },
    { label: 'Innovation', path: '/innovation/' },
    { label: 'Trust Center', path: '/trust/' },
  ];
  return (
    <nav aria-label="Value and Trust pages" className="mb-8 flex flex-wrap gap-2 border-b border-rx-line pb-4">
      {items.map((item) => {
        const active = item.path === activePath;
        return (
          <Link
            key={item.path}
            to={item.path}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex min-h-[38px] items-center rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              active
                ? 'bg-rx-orange text-white'
                : 'border border-rx-line bg-white text-rx-ink hover:border-rx-orange-border hover:bg-rx-surface'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/* VAL-01: Why RxLogix */
export function WhyRxLogixPage({ onOpenFilm }: { onOpenFilm: () => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Why RxLogix' }]} />
      <ValueSubNav activePath="/why-rxlogix/" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold text-rx-orange mb-2">VAL-01 · Platform value</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-rx-ink">
            Why RxLogix
          </h1>
          <p className="mt-4 max-w-2xl text-base text-rx-body leading-relaxed">
            {PHASE4_INTROS.whyRxLogix}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/build-vs-buy/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
            >
              <span>Compare Build vs. Buy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onOpenFilm}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
            >
              <Play className="h-4 w-4 text-rx-orange-vivid fill-rx-orange-vivid" aria-hidden="true" />
              <span>Watch Brand Film</span>
            </button>
          </div>
        </div>

        {/* Visual architecture snapshot */}
        <div className="lg:col-span-5 rounded-2xl border border-rx-line bg-rx-surface p-6">
          <p className="text-xs font-semibold text-rx-muted mb-3">Platform equation</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { n: '3', label: 'Core Products' },
              { n: '14', label: 'Connected Modules' },
              { n: '8', label: 'Safety Domains' },
              { n: '1', label: 'PVOne.AI Layer' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-rx-line bg-white p-4">
                <span className="block font-display text-3xl font-extrabold text-rx-orange-vivid tabular-nums">
                  {item.n}
                </span>
                <span className="mt-1 block text-xs font-semibold text-rx-ink">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="pillars-heading" className="mt-14">
        <h2 id="pillars-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-6">
          Four platform pillars
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {WHY_RXLOGIX_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-xl border border-rx-line bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-rx-ink">{pillar.title}</h3>
                  <span className="text-xs font-semibold text-rx-orange whitespace-nowrap">
                    {pillar.statusNote}
                  </span>
                </div>
                <p className="mt-2 text-sm text-rx-body leading-relaxed">{pillar.summary}</p>
                <div className="mt-4 rounded-lg border border-rx-line bg-rx-surface px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-rx-muted">{pillar.visualMetricLabel}</span>
                  <span className="font-semibold text-rx-ink">{pillar.visualValue}</span>
                </div>
              </div>
              <Link
                to={pillar.evidencePath}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline"
              >
                <span>{pillar.evidenceLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="next-steps-val01" className="mt-12 rounded-2xl border border-rx-line bg-rx-surface p-6 sm:p-8">
        <h2 id="next-steps-val01" className="font-display text-xl font-bold text-rx-ink">
          Continue your evaluation
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Build vs. Buy', desc: 'Staffing, validation, and AI comparison.', to: '/build-vs-buy/' },
            { label: 'ROI Template', desc: 'Structured baseline and benefit view.', to: '/roi/' },
            { label: 'Trust Center', desc: 'Hosting, security, and validation overview.', to: '/trust/' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-xl border border-rx-line bg-white p-4 hover:border-rx-orange-border transition-colors"
            >
              <span className="block font-display text-base font-bold text-rx-ink">{link.label}</span>
              <span className="mt-1 block text-xs text-rx-muted">{link.desc}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* VAL-02: Build vs. Buy */
export function BuildVsBuyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-02">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Why RxLogix', to: '/why-rxlogix/' },
          { label: 'Build vs. Buy' },
        ]}
      />
      <ValueSubNav activePath="/build-vs-buy/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-02 · Operational comparison</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Build vs. Buy
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{PHASE4_INTROS.buildVsBuy}</p>
        <p className="mt-3 rounded-lg border border-dashed border-gray-300 bg-rx-surface px-4 py-2.5 text-xs text-rx-body">
          Qualitative comparison structure · Pending client approval for any numerical benchmark claims.
        </p>
      </div>

      {/* Side-by-side category table */}
      <div className="mt-10 overflow-x-auto rounded-xl border border-rx-line">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-rx-surface border-b border-rx-line">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-display font-bold text-rx-ink w-1/5">
                Category
              </th>
              <th scope="col" className="px-5 py-3.5 font-display font-bold text-rx-ink w-2/5">
                Custom In-House Build
              </th>
              <th scope="col" className="px-5 py-3.5 font-display font-bold text-rx-orange w-2/5">
                RxLogix Platform
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rx-line bg-white">
            {BUILD_VS_BUY_ROWS.map((row) => (
              <tr key={row.id}>
                <th scope="row" className="px-5 py-4 font-semibold text-rx-ink align-top">
                  {row.category}
                </th>
                <td className="px-5 py-4 text-rx-body align-top">{row.buildCustom}</td>
                <td className="px-5 py-4 text-rx-ink align-top bg-rx-orange-soft/30">
                  {row.rxlogixPlatform}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Independent expandable question groups */}
      <section aria-labelledby="bvb-questions" className="mt-12">
        <h2 id="bvb-questions" className="font-display text-2xl font-extrabold text-rx-ink mb-4">
          Key decision questions
        </h2>
        <div className="space-y-3">
          {BUILD_VS_BUY_ACCORDIONS.map((item) => (
            <details
              key={item.id}
              data-accordion-id={item.id}
              className="group rounded-xl border border-rx-line bg-white overflow-hidden"
            >
              <summary className="flex min-h-[54px] cursor-pointer items-center justify-between px-5 py-3.5 font-display text-base font-bold text-rx-ink hover:bg-rx-surface list-none">
                <span>{item.title}</span>
                <ChevronDown
                  className="h-4 w-4 text-rx-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-rx-line px-5 py-5 space-y-4">
                <p className="text-sm font-semibold text-rx-ink">{item.question}</p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-rx-line bg-rx-surface p-4">
                    <p className="text-xs font-bold text-rx-muted mb-1">Custom Build</p>
                    <p className="text-sm text-rx-body">{item.buildAnswer}</p>
                  </div>
                  <div className="rounded-lg border border-rx-orange-border bg-rx-orange-soft/40 p-4">
                    <p className="text-xs font-bold text-rx-orange mb-1">RxLogix Platform</p>
                    <p className="text-sm text-rx-ink">{item.buyAnswer}</p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/ownership-costs/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
        >
          <span>Review Ownership Costs</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/webinars/?item=web-01"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
        >
          <span>Watch Sample Webinar</span>
        </Link>
      </div>
    </div>
  );
}

/* VAL-03: Ownership Costs (VAL-04 skipped, marked Later) */
export function OwnershipCostsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-03">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Why RxLogix', to: '/why-rxlogix/' },
          { label: 'Ownership Costs' },
        ]}
      />
      <ValueSubNav activePath="/ownership-costs/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-03 · Cost structure</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Ownership Costs
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{PHASE4_INTROS.ownershipCosts}</p>
      </div>

      {/* Assumptions strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-rx-line bg-rx-surface p-4">
          <p className="text-xs font-semibold text-rx-muted">Time period</p>
          <p className="mt-1 font-display text-base font-bold text-rx-ink">
            {OWNERSHIP_COST_ASSUMPTIONS.period}
          </p>
        </div>
        <div className="rounded-xl border border-rx-line bg-rx-surface p-4">
          <p className="text-xs font-semibold text-rx-muted">Currency</p>
          <p className="mt-1 font-display text-base font-bold text-rx-ink">
            {OWNERSHIP_COST_ASSUMPTIONS.currency}
          </p>
        </div>
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-4">
          <p className="text-xs font-semibold text-rx-orange">Pending client approval</p>
          <p className="mt-1 text-xs text-rx-body">{OWNERSHIP_COST_ASSUMPTIONS.note}</p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-rx-line">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="border-b border-rx-line bg-rx-surface">
            <tr>
              <th scope="col" className="px-4 py-3.5 font-display font-bold text-rx-ink">
                Cost driver
              </th>
              <th scope="col" className="px-4 py-3.5 font-display font-bold text-rx-ink">
                Build · One-time
              </th>
              <th scope="col" className="px-4 py-3.5 font-display font-bold text-rx-ink">
                Build · Recurring
              </th>
              <th scope="col" className="px-4 py-3.5 font-display font-bold text-rx-orange">
                Subscription · One-time
              </th>
              <th scope="col" className="px-4 py-3.5 font-display font-bold text-rx-orange">
                Subscription · Recurring
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rx-line bg-white">
            {OWNERSHIP_COST_LINES.map((row) => (
              <tr key={row.category}>
                <th scope="row" className="px-4 py-4 font-semibold text-rx-ink align-top">
                  {row.category}
                </th>
                <td className="px-4 py-4 text-rx-body align-top">{row.buildOneTime}</td>
                <td className="px-4 py-4 text-rx-body align-top">{row.buildRecurring}</td>
                <td className="px-4 py-4 text-rx-ink bg-rx-orange-soft/25 align-top">
                  {row.subscriptionOneTime}
                </td>
                <td className="px-4 py-4 text-rx-ink bg-rx-orange-soft/25 align-top">
                  {row.subscriptionRecurring}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Explicit VAL-04 deferred note */}
      <div
        data-req-id="VAL-04"
        className="mt-8 rounded-xl border border-dashed border-gray-300 bg-rx-surface px-5 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-xs font-bold text-rx-ink">Interactive calculator (VAL-04 · Later)</p>
          <p className="text-xs text-rx-muted">
            Deferred from Phase 4 release scope until approved Finance cost formulas are provided.
          </p>
        </div>
        <Link
          to="/request-a-demo/?source=%2Fownership-costs%2F"
          className="inline-flex min-h-[40px] items-center rounded-md border border-rx-line bg-white px-4 text-xs font-semibold text-rx-ink hover:border-rx-orange-border whitespace-nowrap"
        >
          Request a scoped estimate
        </Link>
      </div>
    </div>
  );
}

/* VAL-05: ROI Business Case */
export function RoiPage() {
  const [zeroCostPreview, setZeroCostPreview] = useState(false);
  const effectiveCost = zeroCostPreview ? 0 : ROI_SYNTHETIC_CASE.cost;
  const roi = computeRoi(ROI_SYNTHETIC_CASE.benefit, effectiveCost);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-05">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Why RxLogix', to: '/why-rxlogix/' },
          { label: 'ROI' },
        ]}
      />
      <ValueSubNav activePath="/roi/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-05 · Business case template</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Return on Investment (ROI)
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{PHASE4_INTROS.roi}</p>
      </div>

      {/* Unapproved customer ROI gate */}
      <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-rx-surface p-5">
        <p className="text-xs font-bold text-rx-orange">Pending client approval</p>
        <p className="mt-1 text-sm text-rx-body">
          Live customer ROI figures remain hidden until linked to approved baseline evidence in{' '}
          <Link to="/case-studies/" className="font-semibold text-rx-ink underline hover:text-rx-orange">
            Case Studies
          </Link>
          . Below is a synthetic formula walkthrough only.
        </p>
      </div>

      {/* Synthetic formula visual */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-rx-line bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rx-line pb-4">
            <div>
              <p className="text-xs font-semibold text-rx-orange">Sample · Not customer data</p>
              <h2 className="font-display text-xl font-bold text-rx-ink">
                Formula: (Benefit − Cost) ÷ Cost
              </h2>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-rx-ink cursor-pointer">
              <input
                type="checkbox"
                checked={zeroCostPreview}
                onChange={(e) => setZeroCostPreview(e.target.checked)}
                className="h-4 w-4 accent-rx-orange cursor-pointer"
              />
              <span>Test zero-cost guard</span>
            </label>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-lg bg-rx-surface p-4 border border-rx-line">
              <dt className="text-xs text-rx-muted">Baseline</dt>
              <dd className="mt-1 font-medium text-rx-ink">{ROI_SYNTHETIC_CASE.baseline}</dd>
            </div>
            <div className="rounded-lg bg-rx-surface p-4 border border-rx-line">
              <dt className="text-xs text-rx-muted">Evaluation period</dt>
              <dd className="mt-1 font-medium text-rx-ink">{ROI_SYNTHETIC_CASE.period}</dd>
            </div>
            <div className="rounded-lg bg-rx-surface p-4 border border-rx-line">
              <dt className="text-xs text-rx-muted">Synthetic benefit</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-rx-ink tabular-nums">
                {ROI_SYNTHETIC_CASE.benefit} {ROI_SYNTHETIC_CASE.currencyUnit}
              </dd>
            </div>
            <div className="rounded-lg bg-rx-surface p-4 border border-rx-line">
              <dt className="text-xs text-rx-muted">Synthetic cost</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-rx-ink tabular-nums">
                {effectiveCost} {ROI_SYNTHETIC_CASE.currencyUnit}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-rx-orange-border bg-rx-orange-soft/50 p-6">
          <div>
            <p className="text-xs font-bold text-rx-orange">Computed sample output</p>
            <p
              data-testid="roi-output"
              className="mt-3 font-display text-5xl font-extrabold text-rx-ink tabular-nums"
            >
              {roi.label}
            </p>
            <p className="mt-3 text-sm text-rx-body">
              {roi.percent === null
                ? 'When cost is zero or invalid, ROI safely displays Unavailable instead of dividing by zero.'
                : 'A synthetic benefit of 150 minus cost of 100 divided by 100 displays 50%.'}
            </p>
          </div>
          <p className="mt-6 border-t border-rx-orange-border pt-3 text-xs text-rx-body">
            {ROI_SYNTHETIC_CASE.evidenceNote}
          </p>
        </div>
      </div>
    </div>
  );
}

/* VAL-06: Regulatory Adoption */
export function RegulatoryAdoptionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-06">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Why RxLogix', to: '/why-rxlogix/' },
          { label: 'Regulatory Adoption' },
        ]}
      />
      <ValueSubNav activePath="/regulatory-adoption/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-06 · Authorized references</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Regulatory Adoption
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">
          {PHASE4_INTROS.regulatoryAdoption}
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-rx-surface p-5 text-sm text-rx-body">
        <p className="font-bold text-rx-ink">No unapproved agency names or logos displayed</p>
        <p className="mt-1">
          Missing permissions suppress regulator names and marks automatically. References never imply government or agency endorsement.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {REGULATORY_SLOTS.map((slot) => (
          <article
            key={slot.id}
            className="rounded-xl border border-dashed border-gray-300 bg-white p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-rx-orange">{slot.permissionStatus}</p>
              <h2 className="mt-2 font-display text-lg font-bold text-rx-ink">{slot.regionLabel}</h2>
              <p className="mt-2 text-sm text-rx-body">{slot.scopePlaceholder}</p>
            </div>
            <div className="mt-5 border-t border-rx-line pt-3 text-xs text-rx-muted">
              Scope: {slot.productLabel}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* VAL-07: Innovation & Release History */
export function InnovationPage() {
  const [selectedModule, setSelectedModule] = useState('all');
  const filtered = filterReleasesByProduct(INNOVATION_RELEASES, selectedModule);
  const released = filtered.filter((r) => r.status === 'Sample release');
  const planned = filtered.filter((r) => r.status === 'Planned');

  const moduleOptions = [
    { slug: 'all', label: 'All modules' },
    { slug: 'pv-reports', label: 'PV Reports' },
    { slug: 'pv-signal', label: 'PV Signal' },
    { slug: 'pv-case-management', label: 'PV Case Management' },
    { slug: 'pv-datahub', label: 'PV DataHub' },
    { slug: 'pv-analytics', label: 'PV Analytics' },
    { slug: 'pv-quality', label: 'PV Quality' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-07">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Why RxLogix', to: '/why-rxlogix/' },
          { label: 'Innovation' },
        ]}
      />
      <ValueSubNav activePath="/innovation/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-07 · Release history</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Innovation & Release Notes
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{PHASE4_INTROS.innovation}</p>
        <p className="mt-3 text-xs font-semibold text-rx-muted">
          Sample entries shown newest first · Pending client approval for live release dates.
        </p>
      </div>

      {/* Product filter bar */}
      <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter releases by module">
        {moduleOptions.map((opt) => {
          const active = selectedModule === opt.slug;
          return (
            <button
              key={opt.slug}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedModule(opt.slug)}
              className={`min-h-[40px] rounded-md px-3.5 text-xs font-semibold cursor-pointer transition-colors ${
                active
                  ? 'bg-rx-ink text-white'
                  : 'border border-rx-line bg-white text-rx-ink hover:border-rx-orange-border'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
        {selectedModule !== 'all' && (
          <button
            type="button"
            onClick={() => setSelectedModule('all')}
            className="min-h-[40px] px-3 text-xs font-semibold text-rx-orange hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {/* Released sample updates */}
      <section aria-labelledby="released-heading" className="mt-10">
        <h2 id="released-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-4">
          Sample releases (newest first)
        </h2>
        {released.length === 0 ? (
          <p className="rounded-xl border border-rx-line bg-rx-surface p-5 text-sm text-rx-muted">
            No sample released entries for this module filter.
          </p>
        ) : (
          <div className="space-y-4">
            {released.map((entry) => (
              <article key={entry.id} className="rounded-xl border border-rx-line bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-mono text-rx-muted">
                    {entry.date} · {entry.version} · {entry.moduleName}
                  </p>
                  <span className="text-xs font-semibold text-rx-orange">Sample</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-rx-ink">{entry.title}</h3>
                <p className="mt-1.5 text-sm text-rx-body">{entry.summary}</p>
                <details className="mt-4 border-t border-rx-line pt-3">
                  <summary className="cursor-pointer text-xs font-semibold text-rx-ink hover:text-rx-orange">
                    View release notes
                  </summary>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-xs text-rx-body">
                    {entry.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/platform/${entry.moduleSlug}/`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rx-orange hover:underline"
                  >
                    <span>Open {entry.moduleName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </details>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Separately labeled Planned concepts */}
      <section aria-labelledby="planned-heading" className="mt-12">
        <h2 id="planned-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-4">
          Planned concepts (not yet released)
        </h2>
        {planned.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 bg-rx-surface p-5 text-sm text-rx-muted">
            No planned concepts match this module filter.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {planned.map((entry) => (
              <article
                key={entry.id}
                className="rounded-xl border border-dashed border-gray-300 bg-rx-surface p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-rx-muted">{entry.moduleName}</span>
                  <span className="font-bold text-rx-ink">Planned</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-rx-ink">{entry.title}</h3>
                <p className="mt-1.5 text-sm text-rx-body">{entry.summary}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* VAL-08: Trust Center */
export function TrustCenterPage() {
  const [selectedDoc, setSelectedDoc] = useState(RESTRICTED_DOCUMENTS[0].id);
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);

  const handleRequestSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !org.trim()) {
      setError('Enter a valid work email and organization name to simulate a reviewed request.');
      return;
    }
    setError(null);
    const ref = `RXL-SEC-SIM-${String(Date.now() % 1000000).padStart(6, '0')}`;
    setReceipt(ref);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="VAL-08">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Trust Center' },
        ]}
      />
      <ValueSubNav activePath="/trust/" />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">VAL-08 · Security & validation</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Trust Center
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{PHASE4_INTROS.trustCenter}</p>
      </div>

      {/* Certifications gate — zero invented certs */}
      <section aria-labelledby="cert-gate-heading" className="mt-8 rounded-xl border border-dashed border-gray-300 bg-rx-surface p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-rx-orange mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="cert-gate-heading" className="font-display text-base font-bold text-rx-ink">
              Current certifications (Pending client approval)
            </h2>
            <p className="mt-1 text-sm text-rx-body">
              Only active, verified certifications with scope and expiration dates publish here. Zero certificate names or badges are shown in this preview.
            </p>
          </div>
        </div>
      </section>

      {/* Five Trust Pillars */}
      <section aria-labelledby="trust-pillars-heading" className="mt-12">
        <h2 id="trust-pillars-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-6">
          Security, hosting & validation overview
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar) => (
            <article key={pillar.id} className="rounded-xl border border-rx-line bg-white p-5">
              <h3 className="font-display text-lg font-bold text-rx-ink">{pillar.title}</h3>
              <p className="mt-1.5 text-sm text-rx-body">{pillar.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-rx-line pt-3 text-xs text-rx-body">
                {pillar.controls.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-rx-orange mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Restricted documents — NO public download URLs */}
      <section aria-labelledby="restricted-docs-heading" className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 id="restricted-docs-heading" className="font-display text-2xl font-extrabold text-rx-ink">
            Restricted documentation
          </h2>
          <p className="text-sm text-rx-body">
            Validation packs and security architecture briefs require reviewed approval and carry no public download URLs.
          </p>
          <ul className="space-y-3">
            {RESTRICTED_DOCUMENTS.map((doc) => (
              <li
                key={doc.id}
                className="rounded-xl border border-rx-line bg-white p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-mono text-rx-muted">
                    {doc.id} · {doc.audience}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-rx-ink">{doc.title}</p>
                  <p className="mt-1 text-xs text-rx-body">{doc.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-rx-muted whitespace-nowrap">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restricted</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleRequestSubmit}
            className="rounded-2xl border border-rx-line bg-rx-surface p-6 space-y-4"
            noValidate
          >
            <div>
              <p className="text-xs font-bold text-rx-orange">Demo mode · No real data is sent</p>
              <h3 className="mt-1 font-display text-lg font-bold text-rx-ink">
                Request restricted access
              </h3>
            </div>

            <div>
              <label htmlFor="trust-doc" className="block text-xs font-semibold text-rx-ink mb-1">
                Document
              </label>
              <select
                id="trust-doc"
                value={selectedDoc}
                onChange={(e) => setSelectedDoc(e.target.value)}
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              >
                {RESTRICTED_DOCUMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="trust-org" className="block text-xs font-semibold text-rx-ink mb-1">
                Organization
              </label>
              <input
                id="trust-org"
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Example Pharma"
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              />
            </div>

            <div>
              <label htmlFor="trust-email" className="block text-xs font-semibold text-rx-ink mb-1">
                Work email
              </label>
              <input
                id="trust-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="security@company.com"
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            {receipt ? (
              <div role="status" className="rounded-lg border border-rx-orange-border bg-white p-3 text-xs text-rx-ink">
                <p className="font-bold text-rx-orange">Simulated request logged (Demo mode)</p>
                <p className="mt-1">
                  Reference: <span className="font-mono font-semibold">{receipt}</span>. No file link is exposed publicly.
                </p>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
              >
                Submit access request
              </button>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
