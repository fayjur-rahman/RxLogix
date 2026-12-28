import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Captions, Pause, Play, Search } from 'lucide-react';
import { DOMAINS, PLATFORM_MODULES } from '../data/catalog';
import {
  INTERACT_FORMATS,
  INTERACT_ITEMS,
  type InteractEntry,
  type InteractFormat,
} from '../data/phase3Content';
import { filterInteractItems } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useRouter } from '../components/Router';

function InteractDetailView({
  item,
  backHref,
}: {
  item: InteractEntry;
  backHref: string;
}) {
  const [registered, setRegistered] = useState(false);
  const [regEmail, setRegEmail] = useState('');
  const [regError, setRegError] = useState('');
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 300);
    return () => window.clearInterval(id);
  }, [playing]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setRegError('Enter a valid work email address.');
      return;
    }
    setRegError('');
    setRegistered(true);
  };

  return (
    <article className="rounded-2xl border border-rx-line bg-white p-6 sm:p-8" data-req-id={item.reqId}>
      <Link
        to={backHref}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-rx-orange hover:underline mb-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to results</span>
      </Link>

      <p className="text-xs text-rx-muted">
        <span className="font-semibold text-rx-orange">Sample</span>
        {' · '}
        <span>{item.format}</span>
        {' · '}
        <span>{item.dateDisplay}{item.timeZone ? ` ${item.timeZone}` : ''}</span>
      </p>
      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-rx-ink">
        {item.title}
      </h2>
      {item.authorOrSpeaker && (
        <p className="mt-1 text-sm font-medium text-rx-muted">{item.authorOrSpeaker}</p>
      )}
      {item.venueOrChannel && (
        <p className="mt-1 text-xs text-rx-muted">{item.venueOrChannel}</p>
      )}

      <p className="mt-5 text-base text-rx-body leading-relaxed">{item.details}</p>

      {/* Upcoming Webinar Registration (RES-03) */}
      {item.format === 'Webinars' && !item.isPast && (
        <div className="mt-6 rounded-xl border border-rx-orange-border bg-rx-orange-soft p-5">
          <p className="text-xs font-bold text-rx-orange mb-1">Demo mode · Simulated registration</p>
          {registered ? (
            <p role="status" className="text-sm font-semibold text-rx-ink">
              Sample registration recorded locally. No email was sent.
            </p>
          ) : (
            <form onSubmit={handleRegister} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-end mt-2">
              <div className="flex-1">
                <label htmlFor="webinar-reg-email" className="block text-xs font-semibold text-rx-ink mb-1">
                  Work email (synthetic test only)
                </label>
                <input
                  id="webinar-reg-email"
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
                />
                {regError && <p role="alert" className="mt-1 text-xs font-semibold text-rx-orange">{regError}</p>}
              </div>
              <button
                type="submit"
                className="min-h-[42px] rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
              >
                Register (Demo mode)
              </button>
            </form>
          )}
        </div>
      )}

      {/* Replay / Podcast Simulated Player (RES-03, RES-05) */}
      {(item.format === 'Podcasts' || (item.format === 'Webinars' && item.isPast)) && (
        <div className="mt-6 rounded-xl border border-rx-line bg-rx-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-rx-ink">
              {item.format === 'Podcasts' ? 'Sample audio player' : 'Sample replay player'} · Demo mode ({item.duration})
            </p>
            {item.format === 'Webinars' && (
              <button
                type="button"
                aria-pressed={captionsOn}
                onClick={() => setCaptionsOn((p) => !p)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-rx-line bg-white px-3 text-xs font-semibold text-rx-ink cursor-pointer"
              >
                <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Captions {captionsOn ? 'on' : 'off'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <label htmlFor="media-seek" className="sr-only">Seek playback position</label>
            <input
              id="media-seek"
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="flex-1 accent-rx-orange cursor-pointer"
            />
            <span className="font-mono text-xs text-rx-muted tabular-nums w-10 text-right">{progress}%</span>
          </div>

          {captionsOn && item.transcript && (
            <div className="rounded-lg bg-white border border-rx-line px-4 py-2.5 text-sm text-rx-ink">
              {item.transcript[progress < 34 ? 0 : progress < 68 ? 1 : 2]}
            </div>
          )}

          {item.transcript && (
            <div className="border-t border-rx-line pt-3">
              <h3 className="text-xs font-bold text-rx-ink mb-2">Readable transcript (always available)</h3>
              <ul className="space-y-1.5 text-xs text-rx-body">
                {item.transcript.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {item.fileInfo && (
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-rx-surface p-4 text-xs text-rx-body">
          <strong>File reference:</strong> {item.fileInfo}. Download URL withheld in Demo mode until approved.
        </div>
      )}

      <div className="mt-8 border-t border-rx-line pt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3 text-xs">
          <span className="font-semibold text-rx-muted">Related modules:</span>
          {item.productSlugs.map((slug) => {
            const mod = PLATFORM_MODULES.find((m) => m.slug === slug);
            if (!mod) return null;
            return (
              <Link key={slug} to={mod.path} className="font-semibold text-rx-orange hover:underline">
                {mod.name}
              </Link>
            );
          })}
        </div>

        <Link
          to={`/request-a-demo/?source=${encodeURIComponent(`/interact/?item=${item.id}`)}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-rx-orange px-4 text-xs font-semibold text-white hover:bg-rx-orange-hover"
        >
          <span>Request a Demo</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function InteractPage({ lockedFormat }: { lockedFormat?: InteractFormat }) {
  const { route, navigate } = useRouter();
  const params = new URLSearchParams(route.search);

  const activeFormat = lockedFormat ?? (params.get('format') || 'all');
  const activeProduct = params.get('product') || 'all';
  const activeDomain = params.get('domain') || 'all';
  const activeQuery = params.get('q') || '';
  const openItemId = params.get('item') || '';

  const [queryInput, setQueryInput] = useState(activeQuery);

  useEffect(() => {
    setQueryInput(activeQuery);
  }, [activeQuery]);

  const updateFilters = (next: Partial<{ format: string; product: string; domain: string; q: string }>) => {
    const sp = new URLSearchParams();
    const fmt = lockedFormat ? '' : (next.format ?? activeFormat);
    const prod = next.product ?? activeProduct;
    const dom = next.domain ?? activeDomain;
    const q = next.q ?? activeQuery;

    if (fmt && fmt !== 'all') sp.set('format', fmt);
    if (prod && prod !== 'all') sp.set('product', prod);
    if (dom && dom !== 'all') sp.set('domain', dom);
    if (q.trim()) sp.set('q', q.trim());

    const qs = sp.toString();
    navigate(`${route.pathname}${qs ? `?${qs}` : ''}`, { replace: true });
  };

  const resetAll = () => {
    setQueryInput('');
    navigate(route.pathname, { replace: true });
  };

  const filtered = filterInteractItems(INTERACT_ITEMS, {
    format: activeFormat,
    product: activeProduct,
    domain: activeDomain,
    query: activeQuery,
  });

  // Sort News newest first (RES-08) and Events upcoming earliest first (RES-04)
  const ordered = [...filtered].sort((a, b) => {
    if (lockedFormat === 'Events') {
      if (Boolean(a.isPast) !== Boolean(b.isPast)) return a.isPast ? 1 : -1;
      return a.isPast ? b.dateISO.localeCompare(a.dateISO) : a.dateISO.localeCompare(b.dateISO);
    }
    return b.dateISO.localeCompare(a.dateISO);
  });

  const openItem = openItemId ? INTERACT_ITEMS.find((i) => i.id === openItemId) : null;

  const buildItemHref = (id: string) => {
    const sp = new URLSearchParams(route.search);
    sp.set('item', id);
    return `${route.pathname}?${sp.toString()}`;
  };

  const buildBackHref = () => {
    const sp = new URLSearchParams(route.search);
    sp.delete('item');
    const qs = sp.toString();
    return `${route.pathname}${qs ? `?${qs}` : ''}`;
  };

  const pageTitle = lockedFormat ?? 'Interact';
  const breadcrumbs = lockedFormat
    ? [
        { label: 'Home', to: '/' },
        { label: 'Interact', to: '/interact/' },
        { label: lockedFormat },
      ]
    : [{ label: 'Home', to: '/' }, { label: 'Interact' }];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="RES-01">
      <Breadcrumbs items={breadcrumbs} />

      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-rx-orange mb-2">
            RES-01 · Demo mode · Sample content
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            {pageTitle}
          </h1>
          <p className="mt-2 text-base text-rx-body">
            Filter sample resources by format, product, domain, and keyword. Filters persist in the URL across reloads.
          </p>
        </div>

        {(activeFormat !== 'all' && !lockedFormat) || activeProduct !== 'all' || activeDomain !== 'all' || activeQuery ? (
          <button
            type="button"
            onClick={resetAll}
            className="min-h-[40px] self-start rounded-md border border-rx-line bg-rx-surface px-4 text-xs font-semibold text-rx-ink hover:bg-gray-100 cursor-pointer"
          >
            Clear all filters
          </button>
        ) : null}
      </div>

      {openItem ? (
        <InteractDetailView item={openItem} backHref={buildBackHref()} />
      ) : (
        <>
          {/* Filter controls */}
          <div className="rounded-2xl border border-rx-line bg-rx-surface p-5 space-y-4">
            {!lockedFormat && (
              <div role="group" aria-label="Filter by format" className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  aria-pressed={activeFormat === 'all'}
                  onClick={() => updateFilters({ format: 'all' })}
                  className={`min-h-[38px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                    activeFormat === 'all'
                      ? 'bg-white text-rx-orange border border-rx-orange-border shadow-sm'
                      : 'text-rx-body hover:text-rx-ink border border-transparent'
                  }`}
                >
                  All formats
                </button>
                {INTERACT_FORMATS.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={activeFormat === fmt}
                    onClick={() => updateFilters({ format: fmt })}
                    className={`min-h-[38px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                      activeFormat === fmt
                        ? 'bg-white text-rx-orange border border-rx-orange-border shadow-sm'
                        : 'text-rx-body hover:text-rx-ink border border-transparent'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div>
                <label htmlFor="interact-product-filter" className="block text-xs font-semibold text-rx-muted mb-1">
                  Product / Module
                </label>
                <select
                  id="interact-product-filter"
                  value={activeProduct}
                  onChange={(e) => updateFilters({ product: e.target.value })}
                  className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
                >
                  <option value="all">All products</option>
                  {PLATFORM_MODULES.map((m) => (
                    <option key={m.id} value={m.slug}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="interact-domain-filter" className="block text-xs font-semibold text-rx-muted mb-1">
                  Domain
                </label>
                <select
                  id="interact-domain-filter"
                  value={activeDomain}
                  onChange={(e) => updateFilters({ domain: e.target.value })}
                  className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm text-rx-ink"
                >
                  <option value="all">All domains</option>
                  {DOMAINS.map((d) => (
                    <option key={d.id} value={d.slug}>{d.name}</option>
                  ))}
                </select>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateFilters({ q: queryInput });
                }}
              >
                <label htmlFor="interact-search-input" className="block text-xs font-semibold text-rx-muted mb-1">
                  Search Interact
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rx-muted" aria-hidden="true" />
                    <input
                      id="interact-search-input"
                      type="search"
                      value={queryInput}
                      onChange={(e) => {
                        setQueryInput(e.target.value);
                        updateFilters({ q: e.target.value });
                      }}
                      placeholder="Keyword..."
                      className="w-full min-h-[42px] rounded-md border border-gray-300 bg-white pl-9 pr-3 text-sm text-rx-ink"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>

          <p className="mt-6 text-xs font-semibold text-rx-muted">
            Showing <span className="text-rx-ink tabular-nums">{ordered.length}</span> sample{' '}
            {ordered.length === 1 ? 'item' : 'items'} · All entries labeled Sample
          </p>

          {ordered.length === 0 ? (
            <div className="mt-6 rounded-xl border border-rx-line bg-rx-surface p-8 text-center">
              <p className="text-sm font-semibold text-rx-ink">No sample items match the active filters.</p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-4 min-h-[42px] rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul data-testid="interact-results-list" className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ordered.map((item) => (
                <li key={item.id}>
                  <Link
                    to={buildItemHref(item.id)}
                    className="group flex h-full flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border transition-colors"
                  >
                    <div>
                      <p className="text-xs text-rx-muted">
                        <span className="font-semibold text-rx-orange">Sample</span>
                        {' · '}
                        <span>{item.format}</span>
                        {item.isPast ? ' · Past' : item.format === 'Webinars' || item.format === 'Events' ? ' · Upcoming' : ''}
                      </p>
                      <h2 className="mt-2 font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-rx-body">{item.summary}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-rx-line pt-3 text-xs">
                      <span className="text-rx-muted">{item.dateDisplay}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-rx-orange">
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
