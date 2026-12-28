import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface CookiePreference {
  essential: true;
  optionalAnalytics: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'rxlogix_cookie_pref_v1';

export function loadCookiePreference(): CookiePreference | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookiePreference;
    return typeof parsed.optionalAnalytics === 'boolean' ? parsed : null;
  } catch {
    return null;
  }
}

export function CookieDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [optionalAnalytics, setOptionalAnalytics] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const pref = loadCookiePreference();
    setOptionalAnalytics(pref?.optionalAnalytics ?? false);
    setSavedNotice(null);
    window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savePreference = (allowOptional: boolean) => {
    const record: CookiePreference = {
      essential: true,
      optionalAnalytics: allowOptional,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage unavailable
    }
    setOptionalAnalytics(allowOptional);
    setSavedNotice(
      allowOptional
        ? 'Preferences saved. Optional analytics enabled.'
        : 'Preferences saved. Optional analytics disabled.',
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-dialog-title"
        data-req-id="UTI-03"
        className="w-full max-w-lg rounded-xl border border-rx-line bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cookie-dialog-title" className="font-display text-xl font-bold text-rx-ink">
              Cookie choices
            </h2>
            <p className="mt-1 text-sm text-rx-muted">
              Essential cookies stay active for core site navigation. Optional analytics wait for your choice.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close cookie choices"
            onClick={onClose}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md text-rx-muted hover:bg-rx-surface hover:text-rx-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-start justify-between gap-4 border-t border-rx-line pt-4">
            <div>
              <p className="text-sm font-semibold text-rx-ink">Essential site preferences</p>
              <p className="text-xs text-rx-muted">Required for routing, forms, and saving these choices.</p>
            </div>
            <span className="text-xs font-semibold text-rx-muted whitespace-nowrap">Always active</span>
          </div>

          <div className="flex items-start justify-between gap-4 border-t border-rx-line pt-4">
            <label htmlFor="optional-analytics-toggle" className="cursor-pointer">
              <span className="block text-sm font-semibold text-rx-ink">Optional analytics</span>
              <span className="block text-xs text-rx-muted">
                Measures page views and demo funnel events when approved. You can withdraw consent at any time.
              </span>
            </label>
            <input
              id="optional-analytics-toggle"
              type="checkbox"
              checked={optionalAnalytics}
              onChange={(e) => setOptionalAnalytics(e.target.checked)}
              className="mt-1 h-5 w-5 accent-rx-orange cursor-pointer shrink-0"
            />
          </div>
        </div>

        {savedNotice && (
          <p role="status" className="mt-4 rounded-md bg-rx-orange-soft px-3 py-2 text-xs font-semibold text-rx-orange">
            {savedNotice}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => savePreference(false)}
            className="min-h-[40px] rounded-md border border-rx-line px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => savePreference(optionalAnalytics)}
            className="min-h-[40px] rounded-md border border-rx-line px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            Save choices
          </button>
          <button
            type="button"
            onClick={() => savePreference(true)}
            className="min-h-[40px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
