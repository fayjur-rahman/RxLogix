import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { COUNTRY_OPTIONS, DOMAINS, PLATFORM_MODULES } from '../data/catalog';
import {
  generateReferenceCode,
  getSimulatedTerritoryQueue,
  validateDemoForm,
  type DemoFormErrors,
} from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useRouter } from '../components/Router';

interface SavedDemoReceipt {
  reference: string;
  queue: string;
  productInterest: string;
  domainInterest: string;
  sourcePage: string;
  utmSource: string;
  utmCampaign: string;
  submittedAt: string;
  marketingConsent: boolean;
}

const RECEIPT_KEY = 'rxlogix_last_demo_receipt_v1';

export function DemoPage() {
  const { route, navigate } = useRouter();
  const params = new URLSearchParams(route.search);
  const initialProduct = params.get('product') || 'PV Case Management';
  const initialDomain = params.get('domain') || '';
  const sourcePage = params.get('source') || '/';
  const utmSource = params.get('utm_source') || '';
  const utmCampaign = params.get('utm_campaign') || '';

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('');
  const [productInterest, setProductInterest] = useState(initialProduct);
  const [domainInterest, setDomainInterest] = useState(initialDomain);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [simulateOutage, setSimulateOutage] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SavedDemoReceipt | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const orgRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);

  const isConfirmationRoute = route.pathname === '/confirmation/';

  useEffect(() => {
    setProductInterest(initialProduct);
  }, [initialProduct]);

  useEffect(() => {
    if (isConfirmationRoute && !receipt) {
      try {
        const stored = window.sessionStorage.getItem(RECEIPT_KEY);
        if (stored) setReceipt(JSON.parse(stored) as SavedDemoReceipt);
      } catch {
        // Ignore storage read failure
      }
    }
  }, [isConfirmationRoute, receipt]);

  if (isConfirmationRoute) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="DEM-04">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Confirmation' }]} />
        <div className="rounded-2xl border border-rx-line bg-white p-8">
          <div className="flex items-center gap-2 text-xs font-bold text-rx-orange mb-3">
            <span>Demo mode · No real data sent</span>
          </div>
          <div className="flex items-center gap-3 text-rx-orange mb-4">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            <h1 className="font-display text-3xl font-extrabold text-rx-ink">Demo request recorded</h1>
          </div>
          <p className="text-base text-rx-body">
            Your simulated request is stored locally in this browser session only. Nothing was transmitted to Salesforce or any external CRM.
          </p>

          {receipt ? (
            <dl className="mt-6 divide-y divide-rx-line border-y border-rx-line text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Reference ID</dt>
                <dd className="sm:col-span-2 font-mono font-semibold text-rx-ink tabular-nums">
                  {receipt.reference}
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Simulated routing</dt>
                <dd className="sm:col-span-2 text-rx-ink">{receipt.queue}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Product interest</dt>
                <dd className="sm:col-span-2 text-rx-ink">{receipt.productInterest}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Domain interest</dt>
                <dd className="sm:col-span-2 text-rx-ink">{receipt.domainInterest || 'Not specified'}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Source page</dt>
                <dd className="sm:col-span-2 font-mono text-xs text-rx-body">{receipt.sourcePage}</dd>
              </div>
              {(receipt.utmSource || receipt.utmCampaign) && (
                <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                  <dt className="font-semibold text-rx-muted">Campaign (UTM)</dt>
                  <dd className="sm:col-span-2 font-mono text-xs text-rx-body">
                    {receipt.utmSource || '—'} / {receipt.utmCampaign || '—'}
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-1">
                <dt className="font-semibold text-rx-muted">Marketing consent</dt>
                <dd className="sm:col-span-2 text-rx-ink">
                  {receipt.marketingConsent ? 'Opted in' : 'Not selected'} · {receipt.submittedAt}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-6 rounded-md bg-rx-surface p-4 text-sm text-rx-body">
              No recent demo submission is stored in this browser session.
            </p>
          )}

          <p className="mt-5 text-xs text-rx-muted">
            Demo mode · No personal data is included in the confirmation URL. Reloading creates no duplicate request.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
            >
              Return to homepage
            </Link>
            <Link
              to="/platform/"
              className="inline-flex min-h-[44px] items-center rounded-md border border-rx-line px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setStorageError(null);

    const nextErrors = validateDemoForm({
      fullName,
      workEmail,
      organization,
      country,
      productInterest,
      domainInterest,
      sourcePage,
      marketingConsent,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.workEmail) emailRef.current?.focus();
      else if (nextErrors.organization) orgRef.current?.focus();
      else if (nextErrors.country) countryRef.current?.focus();
      return;
    }

    if (simulateOutage) {
      setStorageError(
        'Demo mode simulated outage: The request was queued for retry without recording a false confirmation. Turn off the outage test and click Retry.',
      );
      return;
    }

    setIsSubmitting(true);
    const saved: SavedDemoReceipt = {
      reference: generateReferenceCode(Date.now()),
      queue: getSimulatedTerritoryQueue(country),
      productInterest,
      domainInterest,
      sourcePage,
      utmSource,
      utmCampaign,
      submittedAt: new Date().toISOString(),
      marketingConsent,
    };
    try {
      window.sessionStorage.setItem(RECEIPT_KEY, JSON.stringify(saved));
    } catch {
      setIsSubmitting(false);
      setStorageError('Browser storage is unavailable. Please retry.');
      return;
    }
    setReceipt(saved);
    setIsSubmitting(false);
    navigate('/confirmation/');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="DEM-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Request a Demo' }]} />

      <div className="mb-8">
        <p className="text-xs font-bold text-rx-orange mb-2">DEM-01..07 · Demo mode</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Request a Demo
        </h1>
        <p className="mt-2 text-base text-rx-body">
          Complete the form below to test inline validation, preselected product routing, and the confirmation receipt.
        </p>
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-rx-orange-border bg-rx-orange-soft px-4 py-3 text-xs text-rx-ink">
          <Info className="h-4 w-4 text-rx-orange shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Demo mode (Simulated Salesforce integration):</strong> No real data is sent to any external server. Do not enter clinical or patient information.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-rx-line bg-white p-6 sm:p-8">
        {storageError && (
          <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-rx-orange bg-rx-orange-soft p-4 text-xs text-rx-ink">
            <AlertCircle className="h-4 w-4 text-rx-orange shrink-0 mt-0.5" aria-hidden="true" />
            <span>{storageError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-name" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Full name <span className="text-rx-orange">*</span>
            </label>
            <input
              ref={nameRef}
              id="demo-name"
              name="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'demo-name-error' : undefined}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            />
            {errors.fullName && (
              <p id="demo-name-error" role="alert" className="mt-1 text-xs font-semibold text-rx-orange">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-email" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Work email <span className="text-rx-orange">*</span>
            </label>
            <input
              ref={emailRef}
              id="demo-email"
              name="workEmail"
              type="email"
              autoComplete="email"
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              aria-invalid={Boolean(errors.workEmail)}
              aria-describedby={errors.workEmail ? 'demo-email-error' : undefined}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            />
            {errors.workEmail && (
              <p id="demo-email-error" role="alert" className="mt-1 text-xs font-semibold text-rx-orange">
                {errors.workEmail}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-org" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Organization <span className="text-rx-orange">*</span>
            </label>
            <input
              ref={orgRef}
              id="demo-org"
              name="organization"
              type="text"
              autoComplete="organization"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              aria-invalid={Boolean(errors.organization)}
              aria-describedby={errors.organization ? 'demo-org-error' : undefined}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            />
            {errors.organization && (
              <p id="demo-org-error" role="alert" className="mt-1 text-xs font-semibold text-rx-orange">
                {errors.organization}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="demo-country" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Country or region <span className="text-rx-orange">*</span>
            </label>
            <select
              ref={countryRef}
              id="demo-country"
              name="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-invalid={Boolean(errors.country)}
              aria-describedby={errors.country ? 'demo-country-error' : undefined}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            >
              <option value="">Select a country</option>
              {COUNTRY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.country && (
              <p id="demo-country-error" role="alert" className="mt-1 text-xs font-semibold text-rx-orange">
                {errors.country}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-product" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Product interest
            </label>
            <select
              id="demo-product"
              name="productInterest"
              value={productInterest}
              onChange={(e) => setProductInterest(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            >
              {PLATFORM_MODULES.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
              <option value="PVOne.AI">PVOne.AI</option>
            </select>
          </div>

          <div>
            <label htmlFor="demo-domain" className="block text-sm font-semibold text-rx-ink mb-1.5">
              Domain (optional)
            </label>
            <select
              id="demo-domain"
              name="domainInterest"
              value={domainInterest}
              onChange={(e) => setDomainInterest(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm text-rx-ink bg-white focus:border-rx-orange"
            >
              <option value="">Not specified</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-3 border-t border-rx-line pt-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(e) => setMarketingConsent(e.target.checked)}
              className="mt-1 h-4 w-4 accent-rx-orange shrink-0"
            />
            <span className="text-xs text-rx-body leading-relaxed">
              Optional: Receive product updates and Interact event invitations. Submitting works with this box unchecked.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer text-xs text-rx-muted">
            <input
              type="checkbox"
              checked={simulateOutage}
              onChange={(e) => setSimulateOutage(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-rx-orange shrink-0"
            />
            <span>Demo mode test: Simulate storage outage to verify retry recovery (DEM-03 / DEM-07).</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rx-line pt-4">
          <p className="text-xs text-rx-muted">
            <Link to="/privacy/" className="underline hover:text-rx-orange">
              Privacy notice
            </Link>
            <span aria-hidden="true"> · </span>
            <Link to="/safety-reporting/" className="underline hover:text-rx-orange">
              Safety reporting guidance
            </Link>
            <span aria-hidden="true"> · </span>
            <span>Source: {sourcePage}</span>
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-rx-orange px-6 text-sm font-semibold text-white hover:bg-rx-orange-hover disabled:opacity-60 cursor-pointer"
          >
            {storageError ? 'Retry submission' : isSubmitting ? 'Submitting...' : 'Submit demo request'}
          </button>
        </div>
      </form>
    </div>
  );
}
