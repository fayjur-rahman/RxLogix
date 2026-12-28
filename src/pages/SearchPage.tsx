import { useState } from 'react';
import { Search } from 'lucide-react';
import { searchSite } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useRouter } from '../components/Router';

const QUICK_TERMS = ['PVR', 'PVCM', 'aggregate reporting', 'PV Reprots', 'Trust Center', 'ROI', '日本語'];
const CATEGORY_FILTERS = ['all', 'Platform', 'Solutions', 'PVOne.AI', 'Trust & Value', 'Interact', 'Company', 'Utility'];

export function SearchPage() {
  const { route, navigate } = useRouter();
  const params = new URLSearchParams(route.search);
  const initialQuery = params.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('all');

  const output = searchSite(query, category);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(`/site-search/?q=${encodeURIComponent(query.trim())}`, { replace: true });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="UTI-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Site search' }]} />
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
        Site search
      </h1>
      <p className="mt-2 text-base text-rx-body">
        Search modules, domains, value pages, and common abbreviations such as PVR or PVCM.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="site-search-input" className="sr-only">
          Search RxLogix
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rx-muted" aria-hidden="true" />
          <input
            id="site-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try PVR, PVCM, aggregate reporting, Trust Center, or ROI"
            className="w-full min-h-[46px] rounded-md border border-gray-300 pl-10 pr-4 text-sm text-rx-ink bg-white focus:border-rx-orange"
          />
        </div>
        <button
          type="submit"
          className="min-h-[46px] rounded-md bg-rx-orange px-6 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
        >
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-rx-muted">
        <span>Try:</span>
        {QUICK_TERMS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              navigate(`/site-search/?q=${encodeURIComponent(term)}`, { replace: true });
            }}
            className="rounded-md border border-rx-line bg-rx-surface px-2.5 py-1 font-medium text-rx-ink hover:border-rx-orange-border hover:text-rx-orange cursor-pointer"
          >
            {term}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter search by section">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold cursor-pointer ${
              category === cat
                ? 'bg-rx-ink text-white'
                : 'border border-rx-line bg-white text-rx-body hover:border-rx-orange-border'
            }`}
          >
            {cat === 'all' ? 'All sections' : cat}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {!query.trim() ? (
          <p className="text-sm text-rx-muted">Enter a search term above to locate modules, domains, or guidance pages.</p>
        ) : output.results.length > 0 ? (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-rx-muted">
              {output.results.length} matching {output.results.length === 1 ? 'page' : 'pages'}
            </p>
            <ul className="divide-y divide-rx-line border-y border-rx-line">
              {output.results.map((doc) => (
                <li key={doc.path} className="py-4">
                  <Link to={doc.path} className="group block">
                    <span className="text-xs text-rx-muted">
                      {doc.category} · <span className="font-mono">{doc.id}</span>
                    </span>
                    <h2 className="mt-1 font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">
                      {doc.title}
                    </h2>
                    <p className="mt-1 text-sm text-rx-body">{doc.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-xl border border-rx-line bg-rx-surface p-6 space-y-3">
            <p className="text-sm font-semibold text-rx-ink">No exact matches found for “{query}”.</p>
            {output.suggestion && (
              <p className="text-sm text-rx-body">
                Did you mean{' '}
                <Link to={output.suggestion.path} className="font-semibold text-rx-orange hover:underline">
                  {output.suggestion.title}
                </Link>
                ?
              </p>
            )}
            <div className="flex flex-wrap gap-4 pt-2 text-sm">
              <Link to="/platform/" className="font-semibold text-rx-ink hover:text-rx-orange hover:underline">
                Browse Platform
              </Link>
              <Link to="/solutions/" className="font-semibold text-rx-ink hover:text-rx-orange hover:underline">
                Browse Solutions
              </Link>
              <Link to="/contact/" className="font-semibold text-rx-ink hover:text-rx-orange hover:underline">
                Contact us
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
