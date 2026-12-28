import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_PRODUCTS, MODULE_GROUPS, type ModuleGroupId } from '../data/catalog';
import { filterModulesByGroup } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

type FilterValue = 'all' | ModuleGroupId;

const FILTER_OPTIONS: { value: FilterValue; label: string; count: number }[] = [
  { value: 'all', label: 'All modules', count: 14 },
  { value: 'case-management', label: 'PV Case Management', count: 4 },
  { value: 'reports', label: 'PV Reports', count: 5 },
  { value: 'signal', label: 'PV Signal', count: 4 },
  { value: 'shared-data', label: 'Shared data', count: 1 },
];

export function PlatformExplorerPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const visibleModules = filterModulesByGroup(activeFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="PLA-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Platform' }]} />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-rx-orange mb-2">PLA-01 · Platform explorer</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            RxLogix Safety Platform
          </h1>
          <p className="mt-3 text-base text-rx-body">
            Filter all 14 connected modules across PV Case Management, PV Reports, PV Signal, and shared data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/platform/architecture/"
            className="inline-flex min-h-[44px] items-center rounded-md border border-rx-line bg-white px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface whitespace-nowrap"
          >
            View Architecture
          </Link>
          <Link
            to="/request-a-demo/?source=%2Fplatform%2F"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover whitespace-nowrap"
          >
            <span>Request a Demo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Three core products jump strip */}
      <section id="core-products" aria-labelledby="explorer-core-heading" className="mt-10 border-t border-rx-line pt-8">
        <h2 id="explorer-core-heading" className="font-display text-lg font-bold text-rx-ink mb-4">
          3 Core Products
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CORE_PRODUCTS.map((core) => (
            <Link
              key={core.id}
              to={core.path}
              className="group flex flex-col justify-between rounded-xl border border-rx-line bg-rx-surface p-5 hover:border-rx-orange-border hover:bg-rx-orange-soft/40 transition-colors"
            >
              <div>
                <p className="text-xs font-bold text-rx-orange">{core.taskLabel}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                  {core.name}
                </h3>
                <p className="mt-1.5 text-sm text-rx-body">{core.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rx-ink group-hover:text-rx-orange">
                <span>Open product page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Filter bar + 14 modules list */}
      <section id="modules" aria-labelledby="explorer-modules-heading" className="mt-12 border-t border-rx-line pt-8">
        <div className="mb-6 space-y-4">
          <div>
            <h2 id="explorer-modules-heading" className="font-display text-2xl font-extrabold text-rx-ink">
              14 Connected Modules
            </h2>
            <p className="mt-1 text-sm text-rx-muted">
              Showing <span className="font-semibold text-rx-ink tabular-nums">{visibleModules.length}</span>{' '}
              {visibleModules.length === 1 ? 'module' : 'modules'}
              {activeFilter === 'all' ? ' (includes all 3 core products)' : ''}. PVOne.AI is counted separately as 1 intelligence layer.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter modules by product group"
            className="inline-flex flex-wrap gap-1.5 rounded-lg bg-rx-surface p-1 border border-rx-line"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[40px] rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-rx-orange shadow-sm border border-rx-orange-border'
                      : 'text-rx-body hover:text-rx-ink border border-transparent'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              );
            })}
          </div>
        </div>

        <ul
          data-testid="explorer-module-list"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleModules.map((mod) => {
            const groupMeta = MODULE_GROUPS.find((g) => g.id === mod.group);
            return (
              <li key={mod.id}>
                <Link
                  to={mod.path}
                  className="group flex h-full flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border transition-colors"
                >
                  <div>
                    <p className="text-xs text-rx-muted">
                      <span className="font-mono font-semibold text-rx-ink">{mod.id}</span>
                      {' · '}
                      <span>{groupMeta?.label}</span>
                      {mod.isCore ? ' · Core product' : ''}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                      {mod.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-rx-body">{mod.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-rx-line pt-3 text-xs font-semibold">
                    <span className="text-rx-muted">{mod.abbreviation}</span>
                    <span className="inline-flex items-center gap-1 text-rx-orange">
                      <span>Open module</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
