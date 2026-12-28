import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { AI_AGENTS, GOVERNANCE_DECISION_TRACE, PVONE_USE_CASES } from '../data/phase2Content';
import { filterAgentsByWorkflow } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

function PvOneSubNav({ active }: { active: 'overview' | 'agents' | 'governance' }) {
  const tabs = [
    { key: 'overview' as const, label: 'Overview', to: '/pvone-ai/' },
    { key: 'agents' as const, label: 'AI Agents', to: '/pvone-ai/agents/' },
    { key: 'governance' as const, label: 'AI Governance', to: '/pvone-ai/governance/' },
  ];
  return (
    <nav aria-label="PVOne.AI sections" className="mb-8 inline-flex rounded-lg bg-rx-surface p-1 border border-rx-line">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          to={tab.to}
          aria-current={active === tab.key ? 'page' : undefined}
          className={`min-h-[40px] inline-flex items-center rounded-md px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
            active === tab.key
              ? 'bg-white text-rx-orange shadow-sm border border-rx-orange-border'
              : 'text-rx-body hover:text-rx-ink border border-transparent'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

export function PvOneOverviewPage() {
  const [activeCaseId, setActiveCaseId] = useState<'cases' | 'reporting' | 'signal'>('cases');
  const currentCase = PVONE_USE_CASES.find((u) => u.id === activeCaseId) ?? PVONE_USE_CASES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="PVO-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'PVOne.AI' }]} />
      <PvOneSubNav active="overview" />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">PVO-01 · 1 Intelligence Layer</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          PVOne.AI across cases, reporting, and signals
        </h1>
        <p className="mt-3 text-base text-rx-body">
          One intelligence layer drafts structured suggestions while qualified human reviewers retain every final decision.
        </p>
      </div>

      {/* Three linked product use cases */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PVONE_USE_CASES.map((uc) => {
          const isSelected = activeCaseId === uc.id;
          return (
            <button
              key={uc.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCaseId(uc.id as 'cases' | 'reporting' | 'signal')}
              className={`text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-rx-orange bg-rx-orange-soft'
                  : 'border-rx-line bg-white hover:border-gray-300'
              }`}
            >
              <p className="text-xs font-bold text-rx-orange">{uc.workflow}</p>
              <p className="mt-1 font-display text-base font-bold text-rx-ink">{uc.moduleName}</p>
              <p className="mt-1 text-xs text-rx-body">{uc.title}</p>
            </button>
          );
        })}
      </div>

      {/* Selected use case detail */}
      <section className="mt-6 rounded-2xl border border-rx-line bg-rx-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-semibold text-rx-orange">Synthetic reviewed use case</p>
            <h2 className="font-display text-2xl font-bold text-rx-ink">{currentCase.title}</h2>
          </div>
          <Link
            to={currentCase.modulePath}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-rx-line bg-white px-4 text-xs font-semibold text-rx-ink hover:border-rx-orange-border hover:text-rx-orange"
          >
            <span>Open {currentCase.moduleName}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-rx-line bg-white p-5">
            <p className="text-xs font-bold text-rx-muted">Input</p>
            <p className="mt-2 text-sm text-rx-ink">{currentCase.input}</p>
          </div>
          <div className="rounded-xl border border-rx-orange-border bg-white p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rx-orange">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI output (suggestion)</span>
            </div>
            <p className="mt-2 text-sm text-rx-ink">{currentCase.output}</p>
          </div>
          <div className="rounded-xl border border-rx-line bg-white p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rx-ink">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Responsible human role</span>
            </div>
            <p className="mt-2 text-sm font-medium text-rx-ink">{currentCase.responsibleRole}</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-rx-muted">
          Pending client approval · PVOne.AI is counted separately from the 14 connected platform modules.
        </p>
      </section>
    </div>
  );
}

export function PvOneAgentsPage() {
  const [workflowFilter, setWorkflowFilter] = useState('all');
  const [selectedAgentId, setSelectedAgentId] = useState(AI_AGENTS[0].id);

  const visibleAgents = filterAgentsByWorkflow(AI_AGENTS, workflowFilter);
  const selectedAgent = visibleAgents.find((a) => a.id === selectedAgentId) ?? visibleAgents[0];

  const filters = [
    { value: 'all', label: 'All workflows' },
    { value: 'case-management', label: 'Case management' },
    { value: 'reports', label: 'Reporting' },
    { value: 'signal', label: 'Signal' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="PVO-02">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'PVOne.AI', to: '/pvone-ai/' },
          { label: 'AI Agents' },
        ]}
      />
      <PvOneSubNav active="agents" />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-rx-orange mb-2">PVO-02 · Agent directory</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            AI agents by workflow
          </h1>
          <p className="mt-3 text-base text-rx-body">
            Review each agent’s purpose, trigger, output, and human review checkpoint. Unreleased concepts are labeled separately.
          </p>
        </div>

        <div role="group" aria-label="Filter agents by workflow" className="inline-flex flex-wrap gap-1 rounded-lg bg-rx-surface p-1 border border-rx-line">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={workflowFilter === f.value}
              onClick={() => setWorkflowFilter(f.value)}
              className={`min-h-[38px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                workflowFilter === f.value
                  ? 'bg-white text-rx-orange shadow-sm border border-rx-orange-border'
                  : 'text-rx-body hover:text-rx-ink border border-transparent'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <ul className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleAgents.map((agent) => {
            const active = selectedAgent?.id === agent.id;
            return (
              <li key={agent.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`flex h-full w-full flex-col justify-between text-left rounded-xl border p-5 cursor-pointer transition-colors ${
                    active
                      ? 'border-rx-orange bg-rx-orange-soft/60'
                      : 'border-rx-line bg-white hover:border-gray-300'
                  }`}
                >
                  <div>
                    <p className="text-xs text-rx-muted">
                      <span className="font-semibold text-rx-orange">{agent.workflowLabel}</span>
                      {' · '}
                      <span>{agent.releaseStatus}</span>
                    </p>
                    <h2 className="mt-1.5 font-display text-base font-bold text-rx-ink">{agent.name}</h2>
                    <p className="mt-1.5 text-xs text-rx-body leading-relaxed">{agent.purpose}</p>
                  </div>
                  <span className="mt-4 block text-xs font-semibold text-rx-ink">Module: {agent.moduleName}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {selectedAgent && (
          <aside className="lg:col-span-5 rounded-2xl border border-rx-line bg-rx-surface p-6 space-y-4">
            <div>
              <p className="text-xs text-rx-muted">
                <span className="font-mono">{selectedAgent.id}</span>
                {' · '}
                <span>{selectedAgent.releaseStatus}</span>
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">{selectedAgent.name}</h2>
            </div>

            <dl className="divide-y divide-rx-line border-t border-rx-line text-sm">
              <div className="py-3">
                <dt className="text-xs font-bold text-rx-muted">Trigger</dt>
                <dd className="mt-0.5 text-rx-ink">{selectedAgent.trigger}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-bold text-rx-muted">Sample task</dt>
                <dd className="mt-0.5 text-rx-ink">{selectedAgent.sampleTask}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-bold text-rx-muted">Draft output</dt>
                <dd className="mt-0.5 text-rx-ink">{selectedAgent.output}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-bold text-rx-orange">Required human review point</dt>
                <dd className="mt-0.5 font-medium text-rx-ink">{selectedAgent.reviewPoint}</dd>
              </div>
            </dl>

            <Link
              to={selectedAgent.modulePath}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-white border border-rx-line px-4 text-sm font-semibold text-rx-ink hover:border-rx-orange-border hover:text-rx-orange"
            >
              <span>Open {selectedAgent.moduleName}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
}

export function PvOneGovernancePage() {
  const trace = GOVERNANCE_DECISION_TRACE;
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="PVO-03">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'PVOne.AI', to: '/pvone-ai/' },
          { label: 'AI Governance' },
        ]}
      />
      <PvOneSubNav active="governance" />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">PVO-03 · Decision history</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Traceable AI suggestion to final decision
        </h1>
        <p className="mt-3 text-base text-rx-body">
          Inspect how a synthetic suggestion, model version, reviewer edit, and final recorded outcome stay preserved together.
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-rx-line bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rx-line bg-rx-surface px-6 py-4 text-xs">
          <div className="inline-flex items-center gap-2 font-semibold text-rx-ink">
            <ShieldCheck className="h-4 w-4 text-rx-orange" aria-hidden="true" />
            <span>Audit record {trace.recordId}</span>
          </div>
          <span className="text-rx-muted">{trace.timestamp}</span>
        </div>

        <dl className="divide-y divide-rx-line px-6 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-muted">Original input</dt>
            <dd className="sm:col-span-2 text-rx-ink">{trace.originalInput}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-orange">AI suggested field</dt>
            <dd className="sm:col-span-2 font-medium text-rx-ink">{trace.suggestedField}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-muted">Model version</dt>
            <dd className="sm:col-span-2 font-mono text-xs text-rx-ink">{trace.modelVersion}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-muted">Confidence score</dt>
            <dd className="sm:col-span-2 text-rx-ink tabular-nums">{trace.confidenceLabel}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-muted">Reviewer correction</dt>
            <dd className="sm:col-span-2 text-rx-ink">{trace.reviewerEdit}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-4 gap-2">
            <dt className="font-semibold text-rx-ink">Final outcome</dt>
            <dd className="sm:col-span-2 font-semibold text-rx-ink">{trace.finalOutcome}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rx-line bg-rx-surface px-6 py-4">
          <p className="text-xs text-rx-muted">Pending client approval · Synthetic demonstration record only.</p>
          <Link
            to="/request-a-demo/?product=PVOne.AI&source=%2Fpvone-ai%2Fgovernance%2F"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
          >
            <span>Request a Demo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
