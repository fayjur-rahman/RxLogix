import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Globe,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { loadCookiePreference, type CookiePreference } from '../components/CookieDialog';
import { Link } from '../components/Router';
import { DOMAINS, PLATFORM_MODULES, VALUE_LINKS } from '../data/catalog';
import {
  JA_NAV_LABELS,
  PHASE4_INTROS,
  PRIVACY_REGIONS,
  SAFETY_HANDOFF_STEPS,
} from '../data/phase4Content';
import {
  generateSafetyRefCode,
  getSimulatedTerritoryQueue,
  stripJaPrefix,
  toggleLanguagePath,
  validateDemoForm,
} from '../utils/siteLogic';

const COOKIE_STORAGE_KEY = 'rxlogix_cookie_pref_v1';

/* UTI-03: Privacy & Cookie Preferences Page */
export function PrivacyPage({ onOpenCookies }: { onOpenCookies: () => void }) {
  const initialPref = loadCookiePreference();
  const [optionalAnalytics, setOptionalAnalytics] = useState(
    initialPref?.optionalAnalytics ?? false,
  );
  const [savedState, setSavedState] = useState<'none' | 'accepted' | 'rejected' | 'withdrawn'>(
    initialPref ? (initialPref.optionalAnalytics ? 'accepted' : 'rejected') : 'none',
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const persistChoice = (allow: boolean, label: 'accepted' | 'rejected' | 'withdrawn', msg: string) => {
    const record: CookiePreference = {
      essential: true,
      optionalAnalytics: allow,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage unavailable
    }
    setOptionalAnalytics(allow);
    setSavedState(label);
    setStatusMessage(msg);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="UTI-03">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy & Cookie Choices' }]} />

      <p className="text-xs font-bold text-rx-orange mb-2">UTI-03 · Privacy & consent</p>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
        Privacy & Cookie Choices
      </h1>
      <p className="mt-3 max-w-2xl text-base text-rx-body leading-relaxed">
        {PHASE4_INTROS.privacy}
      </p>

      {/* Interactive preference controls */}
      <section aria-labelledby="cookie-inline-heading" className="mt-8 rounded-2xl border border-rx-line bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rx-line pb-4">
          <div>
            <h2 id="cookie-inline-heading" className="font-display text-xl font-bold text-rx-ink">
              Your cookie preferences
            </h2>
            <p className="mt-1 text-xs text-rx-muted">
              Current optional analytics state:{' '}
              <span className="font-semibold text-rx-ink">
                {savedState === 'accepted'
                  ? 'Enabled'
                  : savedState === 'rejected'
                    ? 'Rejected'
                    : savedState === 'withdrawn'
                      ? 'Withdrawn (disabled)'
                      : 'Not selected (waiting for consent)'}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCookies}
            className="min-h-[38px] rounded-md border border-rx-line px-3.5 text-xs font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            Open dialog panel
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-start justify-between gap-4 border-b border-rx-line pb-4">
            <div>
              <p className="text-sm font-semibold text-rx-ink">Essential site storage</p>
              <p className="text-xs text-rx-muted">Keeps navigation, accessibility, and saved consent choices working.</p>
            </div>
            <span className="text-xs font-semibold text-rx-muted whitespace-nowrap">Always active</span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <label htmlFor="privacy-optional-toggle" className="cursor-pointer">
              <span className="block text-sm font-semibold text-rx-ink">Optional analytics</span>
              <span className="block text-xs text-rx-muted">
                Remains off until you accept. Withdrawing consent stops optional tracking immediately.
              </span>
            </label>
            <input
              id="privacy-optional-toggle"
              type="checkbox"
              checked={optionalAnalytics}
              onChange={(e) => setOptionalAnalytics(e.target.checked)}
              className="mt-1 h-5 w-5 accent-rx-orange cursor-pointer shrink-0"
            />
          </div>
        </div>

        {statusMessage && (
          <p role="status" className="mt-4 rounded-md bg-rx-orange-soft px-3.5 py-2.5 text-xs font-semibold text-rx-orange">
            {statusMessage}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => persistChoice(true, 'accepted', 'All preferences saved. Optional analytics enabled.')}
            className="min-h-[42px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() =>
              persistChoice(
                optionalAnalytics,
                optionalAnalytics ? 'accepted' : 'rejected',
                optionalAnalytics
                  ? 'Choices saved. Optional analytics enabled.'
                  : 'Choices saved. Optional analytics disabled.',
              )
            }
            className="min-h-[42px] rounded-md border border-rx-line px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            Save choices
          </button>
          <button
            type="button"
            onClick={() => persistChoice(false, 'rejected', 'Optional analytics rejected.')}
            className="min-h-[42px] rounded-md border border-rx-line px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => persistChoice(false, 'withdrawn', 'Consent withdrawn. Optional analytics disabled.')}
            className="min-h-[42px] rounded-md border border-gray-300 bg-rx-surface px-4 text-sm font-semibold text-rx-ink hover:bg-white cursor-pointer"
          >
            Withdraw consent
          </button>
        </div>
      </section>

      {/* Regional notices */}
      <section aria-labelledby="regional-privacy-heading" className="mt-12">
        <h2 id="regional-privacy-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-4">
          Regional privacy notices
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRIVACY_REGIONS.map((item) => (
            <article key={item.id} className="rounded-xl border border-rx-line bg-white p-5">
              <p className="text-xs font-semibold text-rx-orange">Pending client approval</p>
              <h3 className="mt-1 font-display text-base font-bold text-rx-ink">{item.region}</h3>
              <p className="mt-2 text-sm text-rx-body">{item.summary}</p>
              <p className="mt-4 border-t border-rx-line pt-2.5 text-xs text-rx-muted">
                {item.retention}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* UTI-04: Safety Reporting Handoff Page */
export function SafetyReportingPage() {
  const [region, setRegion] = useState('United States');
  const [confirmFictional, setConfirmFictional] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<{ ref: string; utcTime: string; region: string } | null>(
    null,
  );

  const handleSimulateHandoff = (event: React.FormEvent) => {
    event.preventDefault();
    if (!confirmFictional) {
      setError('Confirm this test uses no real patient or adverse event details.');
      return;
    }
    setError(null);
    const now = new Date();
    setHandoff({
      ref: generateSafetyRefCode(now.getTime()),
      utcTime: now.toISOString(),
      region,
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="UTI-04">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Safety Reporting' }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-bold text-rx-orange mb-2">UTI-04 · Safety handoff</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Safety Reporting Guidance
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">
          {PHASE4_INTROS.safetyReporting}
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-rx-orange-border bg-rx-orange-soft/60 p-5 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-rx-orange mt-0.5 shrink-0" aria-hidden="true" />
        <div className="text-sm text-rx-ink">
          <p className="font-bold">Do not submit real patient details through Request a Demo or marketing forms.</p>
          <p className="mt-1 text-rx-body">
            Official regional safety hotlines and email addresses are Pending client approval from the Safety Lead.
          </p>
        </div>
      </div>

      {/* 4-step handoff visual */}
      <section aria-labelledby="handoff-steps-heading" className="mt-10">
        <h2 id="handoff-steps-heading" className="font-display text-2xl font-extrabold text-rx-ink mb-4">
          Dedicated handoff procedure
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY_HANDOFF_STEPS.map((s) => (
            <div key={s.step} className="rounded-xl border border-rx-line bg-white p-5">
              <span className="font-display text-2xl font-extrabold text-rx-orange-vivid tabular-nums">
                {s.step}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-rx-ink">{s.title}</h3>
              <p className="mt-1.5 text-xs text-rx-body leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fictional handoff simulation */}
      <section aria-labelledby="sim-handoff-heading" className="mt-12 rounded-2xl border border-rx-line bg-rx-surface p-6">
        <p className="text-xs font-bold text-rx-orange">Demo mode · Fictional simulation only</p>
        <h2 id="sim-handoff-heading" className="mt-1 font-display text-xl font-bold text-rx-ink">
          Simulate misdirected safety handoff
        </h2>
        <p className="mt-1 text-sm text-rx-body">
          Verifies UTC receipt timestamp, restricted queue transfer, and acknowledgement without writing anything to marketing analytics.
        </p>

        {handoff ? (
          <div role="status" className="mt-5 rounded-xl border border-rx-orange-border bg-white p-5 space-y-2 text-sm">
            <p className="font-bold text-rx-orange">Simulated safety transfer acknowledged</p>
            <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs pt-2 border-t border-rx-line">
              <div>
                <dt className="text-rx-muted">Reference</dt>
                <dd className="font-mono font-semibold text-rx-ink">{handoff.ref}</dd>
              </div>
              <div>
                <dt className="text-rx-muted">Receipt time (UTC)</dt>
                <dd className="font-mono font-semibold text-rx-ink">{handoff.utcTime}</dd>
              </div>
              <div>
                <dt className="text-rx-muted">Restricted target</dt>
                <dd className="font-semibold text-rx-ink">Safety Intake ({handoff.region})</dd>
              </div>
            </dl>
            <p className="text-xs text-rx-muted pt-1">
              Marketing analytics received: 0 fields. No real message was transmitted.
            </p>
            <button
              type="button"
              onClick={() => {
                setHandoff(null);
                setConfirmFictional(false);
              }}
              className="mt-2 inline-flex min-h-[38px] items-center rounded-md border border-rx-line px-3.5 text-xs font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
            >
              Run another simulation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSimulateHandoff} className="mt-5 space-y-4 max-w-lg" noValidate>
            <div>
              <label htmlFor="safety-region" className="block text-xs font-semibold text-rx-ink mb-1">
                Target region queue
              </label>
              <select
                id="safety-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              >
                <option value="United States">United States</option>
                <option value="European Union">European Union / EEA</option>
                <option value="Japan">Japan</option>
                <option value="Global">Global Safety Queue</option>
              </select>
            </div>
            <label className="flex items-start gap-2.5 text-xs text-rx-body cursor-pointer">
              <input
                type="checkbox"
                checked={confirmFictional}
                onChange={(e) => setConfirmFictional(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-rx-orange shrink-0 cursor-pointer"
              />
              <span>I confirm this is a fictional test with zero patient or medical case details.</span>
            </label>
            {error && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="min-h-[44px] rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
            >
              Record simulated handoff
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

/* UTI-05: Dedicated 404 Page (EN & JA) */
export function NotFoundPage({ isJa = false }: { isJa?: boolean }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8" data-req-id="UTI-05">
      <Breadcrumbs
        items={[
          { label: isJa ? 'ホーム' : 'Home', to: isJa ? '/ja/' : '/' },
          { label: isJa ? 'ページが見つかりません (404)' : 'Page not found (404)' },
        ]}
      />

      <div className="rounded-2xl border border-rx-line bg-rx-surface p-8 sm:p-12">
        <div className="flex items-center gap-3 text-rx-orange mb-3">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          <span className="font-mono text-sm font-bold">HTTP 404</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-rx-ink">
          {isJa ? 'お探しのページが見つかりません' : 'Page not found'}
        </h1>
        <p className="mt-4 max-w-xl text-base text-rx-body leading-relaxed">
          {isJa
            ? 'Draft translation, needs native review: URLが変更または削除された可能性があります。以下のオプションから目的のページへお進みください。'
            : PHASE4_INTROS.notFound}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to={isJa ? '/ja/' : '/'}
            className="inline-flex min-h-[46px] items-center rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
          >
            {isJa ? 'ホームへ戻る' : 'Go to homepage'}
          </Link>
          <Link
            to="/site-search/"
            className="inline-flex min-h-[46px] items-center rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:border-rx-orange-border"
          >
            {isJa ? 'サイト内検索' : 'Site search'}
          </Link>
          <Link
            to="/contact/"
            className="inline-flex min-h-[46px] items-center rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:border-rx-orange-border"
          >
            {isJa ? 'お問い合わせ' : 'Contact'}
          </Link>
        </div>
      </div>
    </div>
  );
}

/* UTI-02: Localized Japanese Preview Route (/ja/ and /ja/*) */
const KNOWN_JA_PATHS = new Set<string>([
  '/',
  '/platform/',
  '/platform/architecture/',
  '/solutions/',
  '/pvone-ai/',
  '/pvone-ai/agents/',
  '/pvone-ai/governance/',
  '/interact/',
  '/case-studies/',
  '/webinars/',
  '/events/',
  '/podcasts/',
  '/insights/',
  '/publications/',
  '/news/',
  '/company/',
  '/leadership/',
  '/locations/',
  '/careers/',
  '/partners/',
  '/contact/',
  '/request-a-demo/',
  '/why-rxlogix/',
  '/build-vs-buy/',
  '/ownership-costs/',
  '/roi/',
  '/regulatory-adoption/',
  '/innovation/',
  '/trust/',
  '/privacy/',
  '/safety-reporting/',
  '/site-search/',
  ...PLATFORM_MODULES.map((m) => m.path),
  ...DOMAINS.map((d) => d.path),
]);

export function JapanesePage({
  pathname,
  onOpenFilm,
}: {
  pathname: string;
  onOpenFilm: () => void;
}) {
  const equivalentEnPath = stripJaPrefix(pathname);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!KNOWN_JA_PATHS.has(equivalentEnPath)) {
    return <NotFoundPage isJa />;
  }

  const pageTitleJa =
    JA_NAV_LABELS[equivalentEnPath] ||
    PLATFORM_MODULES.find((m) => m.path === equivalentEnPath)?.name ||
    DOMAINS.find((d) => d.path === equivalentEnPath)?.name ||
    'RxLogix 日本語プレビュー';

  const handleJaDemoSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errs = validateDemoForm({
      fullName: name,
      workEmail: email,
      organization: org,
      country: 'Japan',
      productInterest: '',
      domainInterest: '',
      sourcePage: pathname,
      marketingConsent: false,
    });
    if (Object.keys(errs).length > 0) {
      setFormErrors({
        ...(errs.fullName ? { fullName: 'お名前を入力してください。' } : {}),
        ...(errs.workEmail ? { workEmail: '有効なメールアドレスを入力してください。' } : {}),
        ...(errs.organization ? { organization: '所属組織名を入力してください。' } : {}),
      });
      return;
    }
    setFormErrors({});
    setSubmittedRef(`RXL-JP-SIM-${String(Date.now() % 1000000).padStart(6, '0')}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="UTI-02" lang="ja">
      {/* Explicit Draft translation notice */}
      <div className="mb-8 rounded-xl border border-rx-orange-border bg-rx-orange-soft/60 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm font-bold text-rx-ink">
          <Globe className="h-4 w-4 text-rx-orange shrink-0" aria-hidden="true" />
          <span>Draft translation, needs native review</span>
          <span className="font-normal text-rx-body">· 日本語プレビュー（ネイティブ確認待ち）</span>
        </div>
        <Link
          to={toggleLanguagePath(pathname)}
          className="inline-flex min-h-[36px] items-center rounded-md border border-rx-line bg-white px-3 text-xs font-semibold text-rx-ink hover:border-rx-orange-border whitespace-nowrap"
        >
          View equivalent English page ({equivalentEnPath})
        </Link>
      </div>

      <Breadcrumbs
        items={[
          { label: 'ホーム', to: '/ja/' },
          ...(equivalentEnPath !== '/' ? [{ label: pageTitleJa }] : []),
        ]}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-bold text-rx-orange mb-2">UTI-02 · /ja/ Localized Preview</p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-rx-ink leading-tight">
              {equivalentEnPath === '/'
                ? '医薬品の発見は皆様の使命。安全性の支援は私たちの役割。'
                : pageTitleJa}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-rx-body leading-relaxed">
              {PHASE4_INTROS.jaHome}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenFilm}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
            >
              <Play className="h-4 w-4 text-rx-orange-vivid fill-rx-orange-vivid" aria-hidden="true" />
              <span>ブランドフィルムを見る (字幕・文字起こし)</span>
            </button>
            <Link
              to={equivalentEnPath}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-rx-line bg-white px-5 text-sm font-semibold text-rx-ink hover:border-rx-orange-border"
            >
              <span>English version</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Localized navigation tiles */}
          <div className="border-t border-rx-line pt-6">
            <h2 className="font-display text-lg font-bold text-rx-ink mb-4">
              主なページ（現在のURLを維持して切り替え）
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                '/platform/',
                '/solutions/',
                '/pvone-ai/',
                '/why-rxlogix/',
                '/trust/',
                '/safety-reporting/',
                ...VALUE_LINKS.slice(1, 3).map((v) => v.path),
              ].map((p) => (
                <Link
                  key={p}
                  to={`/ja${p}`}
                  className="rounded-lg border border-rx-line bg-white p-3.5 hover:border-rx-orange-border flex items-center justify-between text-sm font-semibold text-rx-ink"
                >
                  <span>{JA_NAV_LABELS[p] || p}</span>
                  <ArrowRight className="h-4 w-4 text-rx-orange" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Localized Japan-team demo request form (Demo mode) */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleJaDemoSubmit}
            className="rounded-2xl border border-rx-line bg-rx-surface p-6 space-y-4"
            noValidate
          >
            <div>
              <p className="text-xs font-bold text-rx-orange">Demo mode · 実際のデータは送信されません</p>
              <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">
                デモのお申し込み（日本チーム宛）
              </h2>
              <p className="mt-1 text-xs text-rx-muted">
                Routing target: {getSimulatedTerritoryQueue('Japan')}
              </p>
            </div>

            <div>
              <label htmlFor="ja-name" className="block text-xs font-semibold text-rx-ink mb-1">
                お名前
              </label>
              <input
                id="ja-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="山田 太郎"
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              />
              {formErrors.fullName && (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-700">
                  {formErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ja-email" className="block text-xs font-semibold text-rx-ink mb-1">
                勤務先メールアドレス
              </label>
              <input
                id="ja-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.co.jp"
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              />
              {formErrors.workEmail && (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-700">
                  {formErrors.workEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ja-org" className="block text-xs font-semibold text-rx-ink mb-1">
                組織・企業名
              </label>
              <input
                id="ja-org"
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="サンプル製薬株式会社"
                className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
              />
              {formErrors.organization && (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-700">
                  {formErrors.organization}
                </p>
              )}
            </div>

            {submittedRef ? (
              <div role="status" className="rounded-lg border border-rx-orange-border bg-white p-4 text-xs text-rx-ink space-y-1">
                <p className="font-bold text-rx-orange">送信シミュレーション完了 (Demo mode)</p>
                <p>参照番号: <span className="font-mono font-semibold">{submittedRef}</span></p>
                <p>宛先キュー: {getSimulatedTerritoryQueue('Japan')}</p>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
              >
                デモを申し込む (シミュレーション)
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
