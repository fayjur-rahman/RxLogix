import {
  Activity,
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  HeartPulse,
  MessageSquare,
  PawPrint,
  Sparkles,
} from 'lucide-react';
import type { DomainItem } from '../data/catalog';

export function DomainIcon({ iconKey }: { iconKey: DomainItem['iconKey'] }) {
  const cls = 'h-6 w-6 text-rx-orange-vivid';
  switch (iconKey) {
    case 'human':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'animal':
      return <PawPrint className={cls} aria-hidden="true" />;
    case 'device':
      return <Activity className={cls} aria-hidden="true" />;
    case 'cosmetic':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'complaint':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'affairs':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'inquiry':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'error':
      return <AlertTriangle className={cls} aria-hidden="true" />;
  }
}

export function HeroPlatformVisual() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-rx-line bg-rx-surface p-6 sm:p-8 overflow-hidden"
      aria-label="Diagram of RxLogix platform architecture connecting three core products, PVOne.AI, and PV DataHub"
    >
      {/* Subtle geometric grid background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <pattern id="rx-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E7EB" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rx-grid)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs text-rx-muted">
        <span className="font-semibold text-rx-ink">Platform Architecture Preview</span>
        <span>Synthetic diagram</span>
      </div>

      {/* Three core product columns */}
      <div className="relative z-10 my-6 space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-rx-line bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-rx-orange">Manage cases</p>
            <p className="mt-1 font-display text-sm font-bold text-rx-ink">PV Case Management</p>
            <div className="mt-3 space-y-1.5" aria-hidden="true">
              <div className="h-2 w-full rounded bg-gray-100 overflow-hidden">
                <div className="h-full w-4/5 bg-rx-ink rounded" />
              </div>
              <div className="h-2 w-3/4 rounded bg-gray-100" />
              <div className="h-2 w-2/3 rounded bg-gray-100" />
            </div>
            <p className="mt-3 text-xs text-rx-muted">4 modules</p>
          </div>

          <div className="rounded-xl border border-rx-line bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-rx-orange">Prepare reports</p>
            <p className="mt-1 font-display text-sm font-bold text-rx-ink">PV Reports</p>
            <div className="mt-3 flex items-end gap-1.5 h-8" aria-hidden="true">
              <div className="w-1/4 h-4 rounded-sm bg-gray-200" />
              <div className="w-1/4 h-6 rounded-sm bg-gray-300" />
              <div className="w-1/4 h-5 rounded-sm bg-rx-orange-vivid/60" />
              <div className="w-1/4 h-8 rounded-sm bg-rx-orange-vivid" />
            </div>
            <p className="mt-3 text-xs text-rx-muted">5 modules</p>
          </div>

          <div className="rounded-xl border border-rx-line bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-rx-orange">Detect signals</p>
            <p className="mt-1 font-display text-sm font-bold text-rx-ink">PV Signal</p>
            <svg viewBox="0 0 120 32" className="mt-3 h-8 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#F26522"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2,26 24,22 44,24 68,12 90,15 118,5"
              />
              <circle cx="68" cy="12" r="3" fill="#111827" />
              <circle cx="118" cy="5" r="3.5" fill="#F26522" />
            </svg>
            <p className="mt-3 text-xs text-rx-muted">4 modules</p>
          </div>
        </div>

        {/* Intelligence layer */}
        <div className="rounded-xl border border-rx-orange-border bg-rx-orange-soft px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-bold text-rx-ink">PVOne.AI Intelligence Layer</p>
            <p className="text-xs text-rx-body">Structured suggestions across workflows with human reviewer control</p>
          </div>
          <span className="font-mono text-sm font-bold text-rx-orange shrink-0">01</span>
        </div>

        {/* Shared DataHub foundation */}
        <div className="rounded-xl bg-rx-ink px-4 py-3.5 text-white flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-bold">PV DataHub · Shared data foundation</p>
            <p className="text-xs text-gray-300">Single safety record connecting intake, reporting, and signal review</p>
          </div>
          <span className="font-mono text-xs text-orange-300 shrink-0">MOD-14</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-rx-muted border-t border-rx-line pt-3">
        <span>8 Safety & Medical Domains</span>
        <span>14 Connected Modules</span>
      </div>
    </div>
  );
}

export function CaseManagementVisual() {
  return (
    <div className="rounded-xl border border-rx-line bg-rx-surface p-5">
      <div className="flex items-center justify-between text-xs text-rx-muted mb-4">
        <span className="font-mono tabular-nums">CASE-SYN-01</span>
        <span>Synthetic workflow</span>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-lg bg-white border border-rx-line px-3.5 py-2.5">
          <span className="text-xs font-semibold text-rx-ink">01. Receipt</span>
          <span className="text-xs text-rx-muted">Initial event logged</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-rx-orange-soft border border-rx-orange-border px-3.5 py-2.5">
          <span className="text-xs font-semibold text-rx-orange">02. Follow-up</span>
          <span className="text-xs text-rx-ink">Missing dose requested</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white border border-rx-line px-3.5 py-2.5">
          <span className="text-xs font-semibold text-rx-ink">03. Review</span>
          <span className="text-xs text-rx-muted">Ready for sign-off</span>
        </div>
      </div>
    </div>
  );
}

export function ReportsVisual() {
  const bars = [
    { label: 'Q1', h: 36, active: false },
    { label: 'Q2', h: 52, active: false },
    { label: 'Q3', h: 44, active: false },
    { label: 'Q4', h: 68, active: true },
  ];
  return (
    <div className="rounded-xl border border-rx-line bg-rx-surface p-5">
      <div className="flex items-center justify-between text-xs text-rx-muted mb-4">
        <span className="font-mono tabular-nums">REP-SYN-04</span>
        <span>Aggregate summary</span>
      </div>
      <div className="rounded-lg bg-white border border-rx-line p-4">
        <div className="grid grid-cols-4 gap-3 items-end h-20" aria-hidden="true">
          {bars.map((bar) => (
            <div key={bar.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className={`w-full rounded-t ${bar.active ? 'bg-rx-orange-vivid' : 'bg-gray-200'}`}
                style={{ height: `${bar.h}%` }}
              />
              <span className="text-[11px] font-mono text-rx-muted">{bar.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-rx-line pt-2.5 text-xs">
          <span className="font-medium text-rx-ink">Periodic & ad hoc</span>
          <span className="text-rx-muted">Synthetic view</span>
        </div>
      </div>
    </div>
  );
}

export function SignalVisual() {
  return (
    <div className="rounded-xl border border-rx-line bg-rx-surface p-5">
      <div className="flex items-center justify-between text-xs text-rx-muted mb-4">
        <span className="font-mono tabular-nums">SIG-SYN-09</span>
        <span>Review comparison</span>
      </div>
      <div className="rounded-lg bg-white border border-rx-line p-4">
        <svg viewBox="0 0 240 84" className="w-full h-20" aria-hidden="true">
          <line x1="0" y1="68" x2="240" y2="68" stroke="#E5E7EB" strokeWidth="1" />
          <line x1="0" y1="36" x2="240" y2="36" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
          <polyline
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="2"
            strokeDasharray="3 3"
            points="8,58 54,54 102,52 150,48 198,46 232,44"
          />
          <polyline
            fill="none"
            stroke="#F26522"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="8,62 54,55 102,49 150,28 198,32 232,16"
          />
          <circle cx="150" cy="28" r="4" fill="#111827" />
          <circle cx="232" cy="16" r="4.5" fill="#F26522" />
        </svg>
        <div className="mt-2 flex items-center justify-between border-t border-rx-line pt-2.5 text-xs">
          <span className="font-medium text-rx-ink">Alert disposition</span>
          <span className="text-rx-orange font-semibold">Reviewer tracked</span>
        </div>
      </div>
    </div>
  );
}
