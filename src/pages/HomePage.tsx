import { useRef } from 'react';
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Sparkles } from 'lucide-react';
import {
  CORE_PRODUCTS,
  DOMAINS,
  EQUATION_ITEMS,
  HOMEPAGE_INTROS,
  HOMEPAGE_WHATS_NEW,
} from '../data/catalog';
import {
  CaseManagementVisual,
  DomainIcon,
  HeroPlatformVisual,
  ReportsVisual,
  SignalVisual,
} from '../components/HomepageVisuals';
import { Link } from '../components/Router';

export function HomePage({ onOpenFilm }: { onOpenFilm: () => void }) {
  const filmTriggerRef = useRef<HTMLButtonElement>(null);

  const handleOpenFilm = () => {
    onOpenFilm();
  };

  return (
    <div className="bg-white">
      {/* HERO (HOM-01, HOM-02) */}
      <section
        data-req-id="HOM-01"
        aria-labelledby="hero-heading"
        className="mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-12"
      >
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-rx-orange mb-3">
              Drug safety technology platform
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-extrabold tracking-tight text-rx-ink sm:text-5xl lg:text-[3.5rem] leading-[1.08]"
            >
              You discover medicines. We power drug safety.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-rx-body">
              {HOMEPAGE_INTROS.hero}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/platform/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-rx-orange px-6 py-3 text-sm font-semibold text-white hover:bg-rx-orange-hover transition-colors whitespace-nowrap"
              >
                <span>Explore the Platform</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                ref={filmTriggerRef}
                type="button"
                onClick={handleOpenFilm}
                data-req-id="HOM-02"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-rx-line bg-white px-5 py-3 text-sm font-semibold text-rx-ink hover:bg-rx-surface hover:border-gray-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4 text-rx-orange-vivid fill-rx-orange-vivid" aria-hidden="true" />
                <span>Watch Film</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <HeroPlatformVisual />
          </div>
        </div>
      </section>

      {/* CLICKABLE 3 × 14 × 8 × 1 EQUATION (HOM-03, USA-02) */}
      <section
        data-req-id="HOM-03"
        aria-labelledby="equation-heading"
        className="border-y border-rx-line bg-rx-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="equation-heading" className="font-display text-lg font-bold text-rx-ink">
              One connected platform equation
            </h2>
            <p className="max-w-xl text-sm text-rx-muted">{HOMEPAGE_INTROS.equation}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch">
            {EQUATION_ITEMS.map((item, index) => (
              <div key={item.label} className="contents">
                <Link
                  to={item.path}
                  className="group flex flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border hover:bg-rx-orange-soft/40 transition-colors"
                >
                  <div>
                    <span className="block font-display text-4xl sm:text-5xl font-extrabold text-rx-orange-vivid tabular-nums leading-none">
                      {item.value}
                    </span>
                    <span className="mt-2 block font-display text-base font-bold text-rx-ink group-hover:text-rx-orange">
                      {item.label}
                    </span>
                  </div>
                  <span className="mt-3 block text-xs text-rx-muted leading-snug">
                    {item.description}
                  </span>
                </Link>
                {index < EQUATION_ITEMS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center px-1 font-display text-2xl font-bold text-gray-400"
                  >
                    ×
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE TASK SHORTCUTS / CORE PRODUCTS (HOM-04, USA-01) */}
      <section
        id="core-products"
        data-req-id="HOM-04"
        aria-labelledby="tasks-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="tasks-heading" className="font-display text-3xl font-extrabold tracking-tight text-rx-ink">
              Start with your safety task
            </h2>
            <p className="mt-2 max-w-2xl text-base text-rx-body">
              {HOMEPAGE_INTROS.coreProducts}
            </p>
          </div>
          <Link
            to="/platform/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all 14 modules</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div data-req-id="USA-01" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CORE_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={product.path}
              className="group flex flex-col justify-between rounded-2xl border border-rx-line bg-white p-6 hover:border-rx-orange-border transition-colors"
            >
              <div>
                <p className="text-sm font-bold text-rx-orange">{product.taskLabel}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-rx-ink group-hover:text-rx-orange transition-colors">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-rx-body mb-5">{product.summary}</p>
                {product.slug === 'pv-case-management' && <CaseManagementVisual />}
                {product.slug === 'pv-reports' && <ReportsVisual />}
                {product.slug === 'pv-signal' && <SignalVisual />}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-rx-line pt-4 text-sm font-semibold text-rx-ink group-hover:text-rx-orange">
                <span>Open {product.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* EIGHT DOMAINS COMPACT GRID (HOM-05) */}
      <section
        data-req-id="HOM-05"
        aria-labelledby="domains-heading"
        className="border-t border-rx-line bg-rx-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="domains-heading" className="font-display text-3xl font-extrabold tracking-tight text-rx-ink">
                Eight safety & medical domains
              </h2>
              <p className="mt-2 max-w-2xl text-base text-rx-body">
                {HOMEPAGE_INTROS.domains}
              </p>
            </div>
            <Link
              to="/solutions/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap shrink-0"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAINS.map((domain) => (
              <li key={domain.id}>
                <Link
                  to={domain.path}
                  className="group flex h-full flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border transition-colors"
                >
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-rx-orange-soft">
                      <DomainIcon iconKey={domain.iconKey} />
                    </div>
                    <h3 className="font-display text-base font-bold text-rx-ink group-hover:text-rx-orange">
                      {domain.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-rx-muted leading-relaxed">
                      {domain.summary}
                    </p>
                  </div>
                  <span className="mt-4 block text-xs font-semibold text-rx-body group-hover:text-rx-orange">
                    Suggested: {domain.primaryModuleName}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AI SUGGESTION VS REVIEWER DECISION (HOM-06) */}
      <section
        data-req-id="HOM-06"
        aria-labelledby="ai-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-rx-orange mb-2">PVOne.AI · 1 Intelligence Layer</p>
            <h2 id="ai-heading" className="font-display text-3xl font-extrabold tracking-tight text-rx-ink">
              AI suggests. Reviewers decide.
            </h2>
            <p className="mt-3 text-base text-rx-body">{HOMEPAGE_INTROS.aiExample}</p>
            <Link
              to="/pvone-ai/"
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-md border border-rx-line bg-white px-4 py-2 text-sm font-semibold text-rx-ink hover:border-rx-orange-border hover:bg-rx-orange-soft/50 transition-colors"
            >
              <span>See this example on PVOne.AI</span>
              <ArrowRight className="h-4 w-4 text-rx-orange" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Suggestion */}
            <div className="rounded-xl border border-rx-orange-border bg-rx-orange-soft p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-rx-orange mb-3">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>AI suggestion (synthetic input)</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="border-t border-rx-orange-border/70 pt-2.5">
                  <dt className="text-xs text-rx-muted">Incoming phrase</dt>
                  <dd className="font-medium text-rx-ink">“Reported dizziness two hours after dose.”</dd>
                </div>
                <div className="border-t border-rx-orange-border/70 pt-2.5">
                  <dt className="text-xs text-rx-muted">Suggested term</dt>
                  <dd className="font-semibold text-rx-ink">Dizziness (draft classification)</dd>
                </div>
                <div className="border-t border-rx-orange-border/70 pt-2.5">
                  <dt className="text-xs text-rx-muted">Follow-up prompt</dt>
                  <dd className="text-rx-body">Confirm dose timing and outcome.</dd>
                </div>
              </dl>
            </div>

            {/* Reviewer decision */}
            <div className="rounded-xl border border-rx-line bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-rx-ink mb-3">
                <CheckCircle2 className="h-4 w-4 text-rx-ink" aria-hidden="true" />
                <span>Human reviewer decision</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="border-t border-rx-line pt-2.5">
                  <dt className="text-xs text-rx-muted">Verified action</dt>
                  <dd className="font-semibold text-rx-ink">Accepted with dosage clarification</dd>
                </div>
                <div className="border-t border-rx-line pt-2.5">
                  <dt className="text-xs text-rx-muted">Assigned role</dt>
                  <dd className="text-rx-body">Safety Reviewer (synthetic example)</dd>
                </div>
                <div className="border-t border-rx-line pt-2.5">
                  <dt className="text-xs text-rx-muted">Audit status</dt>
                  <dd className="text-rx-body">Original suggestion and edit preserved</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* UNAPPROVED EVIDENCE SLOTS — NO INVENTED METRICS, LOGOS, OR TESTIMONIALS (HOM-07, HOM-08, HOM-09) */}
      <section className="border-t border-rx-line bg-rx-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* HOM-07 Business value */}
            <article
              data-req-id="HOM-07"
              className="flex flex-col justify-between rounded-xl border border-dashed border-gray-300 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold text-rx-orange">Pending client approval</p>
                <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">Business value metrics</h2>
                <p className="mt-2 text-sm text-rx-body">{HOMEPAGE_INTROS.businessValue}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-rx-muted" aria-hidden="true">
                  <div className="rounded-lg bg-rx-surface p-3 border border-rx-line">
                    <span className="block font-display text-lg font-bold text-gray-400">—</span>
                    <span>Efficiency unit</span>
                  </div>
                  <div className="rounded-lg bg-rx-surface p-3 border border-rx-line">
                    <span className="block font-display text-lg font-bold text-gray-400">—</span>
                    <span>ROI scope</span>
                  </div>
                </div>
              </div>
              <Link to="/roi/" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-ink hover:text-rx-orange">
                <span>View ROI template</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            {/* HOM-08 Global trust */}
            <article
              data-req-id="HOM-08"
              className="flex flex-col justify-between rounded-xl border border-dashed border-gray-300 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold text-rx-orange">Pending client approval</p>
                <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">Global trust & certifications</h2>
                <p className="mt-2 text-sm text-rx-body">{HOMEPAGE_INTROS.globalTrust}</p>
                <div className="mt-5 flex items-center gap-3 rounded-lg bg-rx-surface p-3 border border-rx-line text-xs text-rx-muted">
                  <ShieldCheck className="h-5 w-5 text-gray-400 shrink-0" aria-hidden="true" />
                  <span>Logos and certificates withheld until permissions are verified.</span>
                </div>
              </div>
              <Link to="/trust/" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-ink hover:text-rx-orange">
                <span>Open Trust Center</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            {/* HOM-09 Success stories */}
            <article
              data-req-id="HOM-09"
              className="flex flex-col justify-between rounded-xl border border-dashed border-gray-300 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold text-rx-orange">Pending client approval</p>
                <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">Success stories</h2>
                <p className="mt-2 text-sm text-rx-body">{HOMEPAGE_INTROS.successStories}</p>
                <div className="mt-5 rounded-lg bg-rx-surface p-3 border border-rx-line text-xs text-rx-muted">
                  No customer quotes or unverified results are displayed in this build.
                </div>
              </div>
              <Link to="/case-studies/" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-ink hover:text-rx-orange">
                <span>View Case Studies slot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* WHAT'S NEW FROM INTERACT (HOM-10) */}
      <section
        data-req-id="HOM-10"
        aria-labelledby="whats-new-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="whats-new-heading" className="font-display text-3xl font-extrabold tracking-tight text-rx-ink">
              What’s new from Interact
            </h2>
            <p className="mt-2 max-w-2xl text-base text-rx-body">{HOMEPAGE_INTROS.whatsNew}</p>
          </div>
          <Link
            to="/interact/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse Interact</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOMEPAGE_WHATS_NEW.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className="group flex flex-col justify-between rounded-xl border border-rx-line bg-white p-6 hover:border-rx-orange-border transition-colors"
            >
              <div>
                <p className="text-xs text-rx-muted">
                  <span className="font-semibold text-rx-ink">{item.category}</span>
                  {' · '}
                  <span>{item.statusLabel}</span>
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-rx-body">{item.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-rx-line pt-3 text-xs text-rx-muted">
                <span>{item.dateLabel}</span>
                <span className="font-semibold text-rx-orange">{item.ctaLabel}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CLOSING CTA (HOM-11) */}
      <section
        data-req-id="HOM-11"
        aria-labelledby="closing-cta-heading"
        className="border-t border-rx-line bg-rx-ink text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 id="closing-cta-heading" className="font-display text-3xl font-extrabold tracking-tight text-white">
              Ready to explore RxLogix?
            </h2>
            <p className="mt-2 text-base text-gray-300">{HOMEPAGE_INTROS.closing}</p>
          </div>
          <Link
            to="/request-a-demo/?source=homepage"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-rx-orange px-6 py-3 text-sm font-semibold text-white hover:bg-rx-orange-hover transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request a Demo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
