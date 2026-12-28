import { useState } from 'react';
import { REQUIREMENT_COVERAGE, type CoveragePhase } from '../data/requirements';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

const PHASE_FILTERS: ('All' | CoveragePhase)[] = ['All', 'Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'];

export function CoveragePage() {
  const [phaseFilter, setPhaseFilter] = useState<'All' | CoveragePhase>('All');

  const items =
    phaseFilter === 'All'
      ? REQUIREMENT_COVERAGE
      : REQUIREMENT_COVERAGE.filter((item) => item.phase === phaseFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Requirements coverage' }]} />
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            Requirements coverage
          </h1>
          <p className="mt-2 max-w-2xl text-base text-rx-body">
            Tracks requirements coverage across Phases 1 through 4, including approval-gated and later items.
          </p>
        </div>

        <div className="inline-flex rounded-lg bg-rx-surface p-1 border border-rx-line">
          {PHASE_FILTERS.map((phase) => (
            <button
              key={phase}
              type="button"
              aria-pressed={phaseFilter === phase}
              onClick={() => setPhaseFilter(phase)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                phaseFilter === phase
                  ? 'bg-white text-rx-ink shadow-sm'
                  : 'text-rx-muted hover:text-rx-ink'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-rx-line">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-rx-surface text-xs font-semibold text-rx-muted border-b border-rx-line">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Phase</th>
              <th className="px-4 py-3">Feature</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rx-line bg-white">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-rx-ink whitespace-nowrap">
                  {item.id}
                </td>
                <td className="px-4 py-3 text-xs text-rx-muted whitespace-nowrap">{item.phase}</td>
                <td className="px-4 py-3 font-medium text-rx-ink">
                  <Link to={item.route} className="hover:text-rx-orange hover:underline">
                    {item.feature}
                  </Link>
                </td>
                <td className="px-4 py-3 text-xs font-semibold whitespace-nowrap">
                  <span
                    className={
                      item.status === 'Implemented'
                        ? 'text-rx-ink'
                        : item.status === 'Pending client approval'
                          ? 'text-rx-orange'
                          : 'text-rx-muted'
                    }
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-rx-body">{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
