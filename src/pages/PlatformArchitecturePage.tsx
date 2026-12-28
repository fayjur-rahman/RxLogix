import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MODULE_GROUPS, type ModuleGroupId } from '../data/catalog';
import { getModulesByGroup } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

type SelectableGroup = Exclude<ModuleGroupId, 'shared-data'>;

const PRODUCT_GROUPS: { id: SelectableGroup; label: string; task: string }[] = [
  { id: 'case-management', label: 'PV Case Management', task: 'Manage cases' },
  { id: 'reports', label: 'PV Reports', task: 'Prepare reports' },
  { id: 'signal', label: 'PV Signal', task: 'Detect signals' },
];

export function PlatformArchitecturePage() {
  const [selected, setSelected] = useState<SelectableGroup>('case-management');
  const selectedModules = getModulesByGroup(selected);
  const activeGroupMeta = PRODUCT_GROUPS.find((g) => g.id === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="PLA-02">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Platform', to: '/platform/' },
          { label: 'Architecture' },
        ]}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">PLA-02 · Architecture</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Shared foundation, modular workflows
        </h1>
        <p className="mt-3 text-base text-rx-body">
          PV DataHub unites all 14 modules while PVOne.AI spans across every product group without counting as a module.
        </p>
      </div>

      {/* Interactive Relationship Map */}
      <section aria-labelledby="arch-map-heading" className="mt-10 rounded-2xl border border-rx-line bg-rx-surface p-6 sm:p-8">
        <h2 id="arch-map-heading" className="sr-only">Interactive platform relationship diagram</h2>

        <p className="text-xs font-semibold text-rx-muted mb-4">
          Select a product group to reveal its connected modules.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRODUCT_GROUPS.map((group) => {
            const isSelected = selected === group.id;
            const count = getModulesByGroup(group.id).length;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(group.id)}
                className={`text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-rx-orange bg-white shadow-sm'
                    : 'border-rx-line bg-white hover:border-gray-300'
                }`}
              >
                <p className="text-xs font-bold text-rx-orange">{group.task}</p>
                <p className="mt-1 font-display text-lg font-bold text-rx-ink">{group.label}</p>
                <p className="mt-1 text-xs text-rx-muted tabular-nums">{count} connected modules</p>
              </button>
            );
          })}
        </div>

        {/* Connected modules reveal panel */}
        <div className="mt-6 rounded-xl border border-rx-line bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-rx-ink">
              Modules in {activeGroupMeta?.label} ({selectedModules.length})
            </h3>
            <span className="text-xs text-rx-muted">Connected to PV DataHub & PVOne.AI</span>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {selectedModules.map((mod) => (
              <li key={mod.id}>
                <Link
                  to={mod.path}
                  className="block h-full rounded-lg border border-rx-line bg-rx-surface p-3.5 hover:border-rx-orange-border hover:bg-rx-orange-soft/30 transition-colors"
                >
                  <span className="block font-mono text-xs text-rx-muted">{mod.id}</span>
                  <span className="mt-1 block text-sm font-bold text-rx-ink">{mod.name}</span>
                  <span className="mt-1 block text-xs text-rx-body">{mod.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Shared layers below */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            to="/pvone-ai/"
            className="group flex items-center justify-between rounded-xl border border-rx-orange-border bg-rx-orange-soft p-5 hover:bg-orange-100/70 transition-colors"
          >
            <div>
              <p className="font-display text-base font-bold text-rx-ink">PVOne.AI · 1 Intelligence Layer</p>
              <p className="mt-1 text-xs text-rx-body">
                Spans all three product groups. Not counted among the 14 modules.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-rx-orange shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/platform/pv-datahub/"
            className="group flex items-center justify-between rounded-xl bg-rx-ink p-5 text-white hover:bg-gray-800 transition-colors"
          >
            <div>
              <p className="font-display text-base font-bold">PV DataHub · Common Data Foundation</p>
              <p className="mt-1 text-xs text-gray-300">
                1 shared module (MOD-14) serving PV Case Management, PV Reports, and PV Signal.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Accessible text alternative listing every link (PLA-02) */}
      <section aria-labelledby="arch-text-alt-heading" className="mt-12 border-t border-rx-line pt-8">
        <h2 id="arch-text-alt-heading" className="font-display text-xl font-bold text-rx-ink mb-2">
          Text alternative: complete module relationships
        </h2>
        <p className="text-sm text-rx-muted mb-6">
          Lists every module link grouped by product family alongside the shared PV DataHub foundation and PVOne.AI intelligence layer.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MODULE_GROUPS.map((group) => (
            <div key={group.id}>
              <h3 className="font-display text-sm font-bold text-rx-ink mb-2">{group.label}</h3>
              <ul className="space-y-1.5 text-sm">
                {getModulesByGroup(group.id).map((mod) => (
                  <li key={mod.id}>
                    <Link to={mod.path} className="text-rx-body hover:text-rx-orange hover:underline">
                      {mod.name} ({mod.id})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
