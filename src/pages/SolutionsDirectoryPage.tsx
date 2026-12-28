import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DOMAINS, PLATFORM_MODULES } from '../data/catalog';
import { DOMAIN_CONTENT_BY_SLUG } from '../data/phase2Content';
import { filterDomainsByModule } from '../utils/siteLogic';
import { DomainIcon } from '../components/HomepageVisuals';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

const DOMAIN_MODULE_MAP = Object.fromEntries(
  Object.entries(DOMAIN_CONTENT_BY_SLUG).map(([slug, data]) => [slug, data.mappedModuleSlugs]),
);

export function SolutionsDirectoryPage() {
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const visibleDomains = filterDomainsByModule(moduleFilter, DOMAIN_MODULE_MAP);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="SOL-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]} />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-rx-orange mb-2">SOL-01 · Solutions overview</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            Eight safety & medical domains
          </h1>
          <p className="mt-3 text-base text-rx-body">
            Choose your domain to see a reviewed example and recommended starting module, or filter by module.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label htmlFor="solutions-module-filter" className="block text-xs font-semibold text-rx-muted mb-1">
              Filter by module
            </label>
            <select
              id="solutions-module-filter"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="min-h-[44px] rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-rx-ink focus:border-rx-orange"
            >
              <option value="all">All modules (8 domains)</option>
              {PLATFORM_MODULES.map((mod) => (
                <option key={mod.id} value={mod.slug}>
                  {mod.name}
                </option>
              ))}
            </select>
          </div>

          {moduleFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setModuleFilter('all')}
              className="min-h-[44px] rounded-md border border-rx-line bg-rx-surface px-4 text-sm font-semibold text-rx-ink hover:bg-gray-100 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs font-semibold text-rx-muted">
        Showing <span className="text-rx-ink tabular-nums">{visibleDomains.length}</span> of {DOMAINS.length} domains
      </p>

      {visibleDomains.length === 0 ? (
        <div className="mt-6 rounded-xl border border-rx-line bg-rx-surface p-8 text-center">
          <p className="text-sm font-semibold text-rx-ink">No domains map directly to the selected module.</p>
          <button
            type="button"
            onClick={() => setModuleFilter('all')}
            className="mt-4 min-h-[40px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <ul
          data-testid="solutions-domain-list"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleDomains.map((domain) => (
            <li key={domain.id}>
              <Link
                to={domain.path}
                className="group flex h-full flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border transition-colors"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-rx-orange-soft">
                    <DomainIcon iconKey={domain.iconKey} />
                  </div>
                  <p className="font-mono text-xs text-rx-muted mb-1">{domain.id}</p>
                  <h2 className="font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                    {domain.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-rx-body">{domain.summary}</p>
                </div>
                <div className="mt-5 border-t border-rx-line pt-3 text-xs">
                  <span className="block text-rx-muted">Recommended start:</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 font-semibold text-rx-ink group-hover:text-rx-orange">
                    <span>{domain.primaryModuleName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
