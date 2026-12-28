import { useState } from 'react';
import { ArrowLeft, ArrowRight, FileText, Sparkles } from 'lucide-react';
import { DOMAINS, PLATFORM_MODULES, type PlatformModule } from '../data/catalog';
import { MODULE_CONTENT_BY_SLUG, type ModuleStructuredContent } from '../data/phase2Content';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

function ModuleWorkflowVisual({ content }: { content: ModuleStructuredContent }) {
  const [reportTab, setReportTab] = useState<'periodic' | 'adhoc'>('periodic');

  if (content.workflowKind === 'reports-compare') {
    const active = reportTab === 'periodic' ? content.workflowSteps[0] : content.workflowSteps[1];
    return (
      <div className="space-y-4">
        <div role="tablist" aria-label="Compare reporting modes" className="inline-flex rounded-lg bg-white p-1 border border-rx-line">
          <button
            type="button"
            role="tab"
            aria-selected={reportTab === 'periodic'}
            onClick={() => setReportTab('periodic')}
            className={`min-h-[40px] rounded-md px-4 text-xs font-semibold cursor-pointer ${
              reportTab === 'periodic' ? 'bg-rx-orange-soft text-rx-orange' : 'text-rx-body hover:text-rx-ink'
            }`}
          >
            Periodic aggregate
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={reportTab === 'adhoc'}
            onClick={() => setReportTab('adhoc')}
            className={`min-h-[40px] rounded-md px-4 text-xs font-semibold cursor-pointer ${
              reportTab === 'adhoc' ? 'bg-rx-orange-soft text-rx-orange' : 'text-rx-body hover:text-rx-ink'
            }`}
          >
            Ad hoc query
          </button>
        </div>

        <div className="rounded-xl border border-rx-line bg-white p-5">
          <p className="text-xs font-bold text-rx-orange">{active.actor}</p>
          <h4 className="mt-1 font-display text-lg font-bold text-rx-ink">{active.label}</h4>
          <p className="mt-2 text-sm text-rx-body">{active.detail}</p>
          {reportTab === 'periodic' ? (
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-lg bg-rx-surface border border-rx-line p-3">
                <span className="block font-display text-2xl font-extrabold text-rx-ink tabular-nums">48</span>
                <span className="text-rx-muted">Total (synthetic)</span>
              </div>
              <div className="rounded-lg bg-rx-orange-soft border border-rx-orange-border p-3">
                <span className="block font-display text-2xl font-extrabold text-rx-orange tabular-nums">6</span>
                <span className="text-rx-ink">Pending follow-up</span>
              </div>
              <div className="rounded-lg bg-rx-surface border border-rx-line p-3">
                <span className="block font-display text-2xl font-extrabold text-rx-ink tabular-nums">42</span>
                <span className="text-rx-muted">Reviewed</span>
              </div>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-lg border border-rx-line">
              <table className="w-full text-left text-xs">
                <thead className="bg-rx-surface text-rx-muted border-b border-rx-line">
                  <tr>
                    <th className="px-3 py-2">Query filter</th>
                    <th className="px-3 py-2">Matching rows</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rx-line">
                  <tr>
                    <td className="px-3 py-2 font-medium text-rx-ink">Product Group A · Dose Timing</td>
                    <td className="px-3 py-2 font-mono tabular-nums">9 (synthetic)</td>
                    <td className="px-3 py-2 text-rx-body">Ready for export</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (content.workflowKind === 'analytics-chart') {
    return (
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 rounded-xl border border-rx-line bg-white p-5">
          <div className="flex items-center justify-between text-xs text-rx-muted mb-3">
            <span className="font-semibold text-rx-ink">Adult outpatient · Q1–Q4 (synthetic)</span>
            <span>Illustrative counts</span>
          </div>
          <svg viewBox="0 0 320 140" className="w-full h-36" role="img" aria-label="Comparison bar chart showing Cohort A at 14 illustrative reports and Cohort B at 8 over Q1 to Q4">
            <line x1="32" y1="112" x2="300" y2="112" stroke="#E5E7EB" strokeWidth="1" />
            <line x1="32" y1="72" x2="300" y2="72" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="32" y1="32" x2="300" y2="32" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="78" y="34" width="64" height="78" rx="6" fill="#F26522" />
            <text x="110" y="26" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700">14</text>
            <text x="110" y="130" textAnchor="middle" fill="#374151" fontSize="12" fontWeight="600">Cohort A</text>
            <rect x="190" y="67" width="64" height="45" rx="6" fill="#111827" />
            <text x="222" y="59" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="700">8</text>
            <text x="222" y="130" textAnchor="middle" fill="#374151" fontSize="12" fontWeight="600">Cohort B</text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3">
          {content.workflowSteps.map((step) => (
            <div key={step.label} className="rounded-xl border border-rx-line bg-white p-4">
              <p className="text-xs font-bold text-rx-orange">{step.label}</p>
              <p className="mt-0.5 text-xs font-semibold text-rx-muted">{step.actor}</p>
              <p className="mt-1 text-sm text-rx-ink">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (content.workflowKind === 'datahub-diagram') {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
        <div className="space-y-3">
          <div className="rounded-xl border border-rx-line bg-white p-4">
            <p className="text-xs font-bold text-rx-orange">Source 1</p>
            <p className="font-display text-sm font-bold text-rx-ink">PV Case Management</p>
            <p className="text-xs text-rx-muted">Reviewed case records</p>
          </div>
          <div className="rounded-xl border border-rx-line bg-white p-4">
            <p className="text-xs font-bold text-rx-orange">Source 2</p>
            <p className="font-display text-sm font-bold text-rx-ink">PV Gateway</p>
            <p className="text-xs text-rx-muted">Electronic partner messages</p>
          </div>
        </div>

        <div aria-hidden="true" className="hidden lg:flex items-center justify-center text-rx-orange">
          <ArrowRight className="h-6 w-6" />
        </div>

        <div className="rounded-xl bg-rx-ink p-5 text-white text-center">
          <p className="text-xs font-semibold text-orange-300">Shared module · MOD-14</p>
          <p className="mt-1 font-display text-lg font-bold">PV DataHub</p>
          <p className="mt-1 text-xs text-gray-300">Single reconciled safety foundation</p>
        </div>

        <div aria-hidden="true" className="hidden lg:flex items-center justify-center text-rx-orange">
          <ArrowRight className="h-6 w-6" />
        </div>

        <div className="space-y-3">
          <Link to="/platform/pv-reports/" className="block rounded-xl border border-rx-line bg-white p-4 hover:border-rx-orange-border transition-colors">
            <p className="text-xs font-bold text-rx-orange">Consumer 1</p>
            <p className="font-display text-sm font-bold text-rx-ink">PV Reports</p>
            <p className="text-xs text-rx-muted">Aggregate & ad hoc summaries</p>
          </Link>
          <Link to="/platform/pv-signal/" className="block rounded-xl border border-rx-line bg-white p-4 hover:border-rx-orange-border transition-colors">
            <p className="text-xs font-bold text-rx-orange">Consumer 2</p>
            <p className="font-display text-sm font-bold text-rx-ink">PV Signal</p>
            <p className="text-xs text-rx-muted">Alerts & dispositions</p>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {content.workflowSteps.map((step) => (
        <li
          key={step.label}
          className={`rounded-xl border p-5 ${
            step.highlight
              ? 'border-rx-orange-border bg-rx-orange-soft'
              : 'border-rx-line bg-white'
          }`}
        >
          <p className="text-xs font-bold text-rx-orange">{step.label}</p>
          <p className="mt-1 text-xs font-semibold text-rx-muted">{step.actor}</p>
          <p className="mt-2 text-sm text-rx-ink leading-relaxed">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function ModuleDetailPage({ module }: { module: PlatformModule }) {
  const content = MODULE_CONTENT_BY_SLUG[module.slug];
  const [showTranscript, setShowTranscript] = useState(false);

  const relatedModules = content.relatedModuleSlugs
    .map((slug) => PLATFORM_MODULES.find((m) => m.slug === slug))
    .filter((m): m is PlatformModule => Boolean(m));

  const relatedDomains = content.relatedDomainSlugs
    .map((slug) => DOMAINS.find((d) => d.slug === slug))
    .filter((d) => Boolean(d));

  const demoHref = `/request-a-demo/?product=${encodeURIComponent(module.name)}&source=${encodeURIComponent(module.path)}`;

  return (
    <div className="bg-white" data-req-id={module.id}>
      {/* Hero section kept compact so name, benefit, and Demo CTA stay visible before scrolling (USA-05) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Platform', to: '/platform/' },
            { label: module.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-rx-orange mb-2">
              <span className="font-mono">{module.id}</span>
              {' · '}
              <span>{module.groupLabel}</span>
              {module.isCore ? ' · Core product' : ''}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-rx-ink">
              {module.name}
            </h1>
            <p className="mt-3 max-w-2xl text-base sm:text-lg text-rx-body leading-relaxed">
              {content.benefit}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={demoHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-rx-orange px-6 text-sm font-semibold text-white hover:bg-rx-orange-hover whitespace-nowrap"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/platform/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-rx-line bg-white px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Platform</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-rx-line bg-rx-surface p-6 space-y-4">
            <div>
              <h2 className="font-display text-xs font-bold text-rx-muted">Positioning</h2>
              <p className="mt-1 text-sm font-semibold text-rx-ink">{content.positioning}</p>
            </div>
            <div className="border-t border-rx-line pt-4">
              <h2 className="font-display text-xs font-bold text-rx-muted">Business problem</h2>
              <p className="mt-1 text-sm text-rx-body">{content.problem}</p>
            </div>
            <div className="border-t border-rx-line pt-4">
              <h2 className="font-display text-xs font-bold text-rx-muted mb-2">Core capabilities</h2>
              <ul className="space-y-1.5 text-sm text-rx-ink">
                {content.capabilities.map((cap) => (
                  <li key={cap} className="flex gap-2">
                    <span className="text-rx-orange font-bold" aria-hidden="true">·</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Synthetic workflow visual (MOD-01..14, PLA-03) */}
      <section className="border-y border-rx-line bg-rx-surface py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-rx-orange mb-1">Synthetic workflow visual</p>
              <h2 className="font-display text-2xl font-extrabold text-rx-ink">{content.workflowTitle}</h2>
              <p className="mt-1 max-w-2xl text-sm text-rx-body">{content.workflowSubtitle}</p>
            </div>
            <button
              type="button"
              aria-expanded={showTranscript}
              onClick={() => setShowTranscript((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-rx-line bg-white px-3.5 text-xs font-semibold text-rx-ink hover:bg-gray-50 cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{showTranscript ? 'Hide 60–90s overview transcript' : 'Read 60–90s overview transcript'}</span>
            </button>
          </div>

          <ModuleWorkflowVisual content={content} />

          {showTranscript && (
            <div className="mt-5 rounded-xl border border-rx-line bg-white p-5">
              <p className="text-xs font-semibold text-rx-muted mb-3">
                Synthetic 60–90s product overview transcript · No customer or patient identifiers · Pending client approval
              </p>
              <ol className="space-y-2 text-sm text-rx-body">
                {content.overviewTranscript.map((line) => (
                  <li key={line.time} className="grid grid-cols-[3.5rem_1fr] gap-3">
                    <span className="font-mono text-xs text-rx-muted tabular-nums">{line.time}</span>
                    <span>{line.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* AI Use + Business Value + Expandable Technical Details (PLA-03, USA-05) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-rx-orange-border bg-rx-orange-soft p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-rx-orange mb-2">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>AI use with PVOne.AI</span>
            </div>
            <p className="text-sm text-rx-ink leading-relaxed">{content.aiStatement}</p>
            <Link to="/pvone-ai/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline">
              <span>Explore PVOne.AI</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6">
            <p className="text-xs font-semibold text-rx-orange mb-1">Pending client approval</p>
            <h2 className="font-display text-lg font-bold text-rx-ink">Business value evidence</h2>
            <p className="mt-2 text-sm text-rx-body">
              Approved efficiency and return on investment metrics for {module.name} appear here once cleared in the claims register.
            </p>
            <Link to="/roi/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-ink hover:text-rx-orange">
              <span>View ROI template</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Expandable technical details keep headings in view (USA-05) */}
        <details className="mt-6 rounded-xl border border-rx-line bg-rx-surface p-5">
          <summary className="font-display text-base font-bold text-rx-ink cursor-pointer">
            Technical details & dependencies
          </summary>
          <dl className="mt-4 divide-y divide-rx-line border-t border-rx-line text-sm">
            {content.technicalSpecs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">{spec.label}</dt>
                <dd className="sm:col-span-2 text-rx-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </details>

        {/* Related modules & domains */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 border-t border-rx-line pt-8">
          <div>
            <h2 className="font-display text-lg font-bold text-rx-ink mb-3">Related modules</h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {relatedModules.map((rel) => (
                <li key={rel.id}>
                  <Link
                    to={rel.path}
                    className="block rounded-lg border border-rx-line p-3.5 hover:border-rx-orange-border hover:bg-rx-orange-soft/30 transition-colors"
                  >
                    <span className="block font-mono text-xs text-rx-muted">{rel.id}</span>
                    <span className="block text-sm font-bold text-rx-ink">{rel.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-rx-ink mb-3">Related domains</h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {relatedDomains.map((dom) => dom && (
                <li key={dom.id}>
                  <Link
                    to={dom.path}
                    className="block rounded-lg border border-rx-line p-3.5 hover:border-rx-orange-border hover:bg-rx-orange-soft/30 transition-colors"
                  >
                    <span className="block font-mono text-xs text-rx-muted">{dom.id}</span>
                    <span className="block text-sm font-bold text-rx-ink">{dom.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
