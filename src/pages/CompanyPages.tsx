import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { COMPANY_LINKS } from '../data/catalog';
import {
  CONTACT_DESTINATIONS,
  LEADERSHIP_PROFILES,
  OFFICE_LOCATIONS,
  OPEN_ROLES,
  type LeadershipProfile,
} from '../data/phase3Content';
import { filterCareersRoles, generateReferenceCode } from '../utils/siteLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link, useRouter } from '../components/Router';

export function CompanyOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-01">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Company' }]} />
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">COM-01 · Company overview</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          About RxLogix
        </h1>
        <p className="mt-3 text-base text-rx-body">
          Drug safety technology focused on modular workflows across case management, reporting, signal detection, and shared data.
        </p>
        <p className="mt-3 rounded-lg border border-dashed border-gray-300 bg-rx-surface px-4 py-3 text-xs text-rx-body">
          Pending client approval · Company milestones, founding metrics, and global office details appear here after sign-off.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMPANY_LINKS.filter((l) => l.path !== '/company/').map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className="group flex h-full flex-col justify-between rounded-xl border border-rx-line bg-white p-5 hover:border-rx-orange-border transition-colors"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-rx-ink group-hover:text-rx-orange">{link.label}</h2>
                <p className="mt-1.5 text-sm text-rx-body">{link.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rx-orange">
                <span>Open page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LeadershipPage() {
  const [selected, setSelected] = useState<LeadershipProfile | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    window.requestAnimationFrame(() => closeRef.current?.focus());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [selected]);

  const closeBio = () => {
    setSelected(null);
    window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-02">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/company/' },
          { label: 'Leadership' },
        ]}
      />
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">COM-02 · Leadership</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Leadership profiles
        </h1>
        <p className="mt-2 text-base text-rx-body">
          Select a profile slot to preview the biography dialog. Real names and portraits are pending client approval.
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {LEADERSHIP_PROFILES.map((person) => (
          <li key={person.id}>
            <button
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setSelected(person);
              }}
              className="flex h-full w-full flex-col justify-between text-left rounded-xl border border-dashed border-gray-300 bg-white p-6 hover:border-rx-orange-border hover:bg-rx-orange-soft/30 transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-semibold text-rx-orange">{person.status}</p>
                <h2 className="mt-2 font-display text-lg font-bold text-rx-ink">{person.name}</h2>
                <p className="mt-1 text-sm text-rx-muted">{person.role}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-rx-ink">
                <span>View biography</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBio();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leader-bio-title"
            className="w-full max-w-md rounded-xl border border-rx-line bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-rx-orange">{selected.status}</p>
                <h2 id="leader-bio-title" className="mt-1 font-display text-xl font-bold text-rx-ink">
                  {selected.name}
                </h2>
                <p className="text-sm text-rx-muted">{selected.role}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close biography dialog"
                onClick={closeBio}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md text-rx-muted hover:bg-rx-surface cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm text-rx-body leading-relaxed">{selected.bio}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function LocationsPage() {
  const [region, setRegion] = useState('all');
  const regions = ['all', 'North America', 'Europe', 'Asia-Pacific'];
  const visible = region === 'all' ? OFFICE_LOCATIONS : OFFICE_LOCATIONS.filter((l) => l.region === region);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-03">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/company/' },
          { label: 'Locations' },
        ]}
      />
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-rx-orange mb-2">COM-03 · Locations</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            Global offices
          </h1>
          <p className="mt-2 text-base text-rx-body">
            Filter offices by region. Exact street addresses are pending Operations confirmation.
          </p>
        </div>

        <div role="group" aria-label="Filter offices by region" className="inline-flex flex-wrap gap-1 rounded-lg bg-rx-surface p-1 border border-rx-line">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={region === r}
              onClick={() => setRegion(r)}
              className={`min-h-[38px] rounded-md px-3 text-xs font-semibold cursor-pointer ${
                region === r
                  ? 'bg-white text-rx-orange border border-rx-orange-border shadow-sm'
                  : 'text-rx-body hover:text-rx-ink border border-transparent'
              }`}
            >
              {r === 'all' ? 'All regions' : r}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((office) => (
          <li key={office.id} className="rounded-xl border border-rx-line bg-white p-5">
            <p className="text-xs font-semibold text-rx-orange">{office.region}</p>
            <h2 className="mt-1 font-display text-lg font-bold text-rx-ink">{office.country}</h2>
            <p className="text-sm font-medium text-rx-muted">{office.city}</p>
            <p className="mt-3 text-xs text-rx-body">{office.address}</p>
            <Link to="/contact/" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rx-orange hover:underline">
              <span>Contact office</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CareersPage() {
  const [location, setLocation] = useState('all');
  const [team, setTeam] = useState('all');
  const [appliedRole, setAppliedRole] = useState<string | null>(null);

  const visible = filterCareersRoles(OPEN_ROLES, location, team);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-04">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/company/' },
          { label: 'Careers' },
        ]}
      />
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold text-rx-orange mb-2">COM-04 · Careers · Sample roles</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
            Open positions
          </h1>
          <p className="mt-2 text-base text-rx-body">
            Filter sample roles by location and team. Links run in Demo mode pending HR confirmation.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div>
            <label htmlFor="career-loc" className="block text-xs font-semibold text-rx-muted mb-1">Location</label>
            <select
              id="career-loc"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm"
            >
              <option value="all">All locations</option>
              <option value="United States">United States</option>
              <option value="India">India</option>
              <option value="Japan">Japan</option>
              <option value="Remote">Remote</option>
            </select>
          </div>
          <div>
            <label htmlFor="career-team" className="block text-xs font-semibold text-rx-muted mb-1">Team</label>
            <select
              id="career-team"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              className="min-h-[42px] rounded-md border border-gray-300 bg-white px-3 text-sm"
            >
              <option value="all">All teams</option>
              <option value="Engineering">Engineering</option>
              <option value="Product">Product</option>
              <option value="Safety Operations">Safety Operations</option>
              <option value="Customer Success">Customer Success</option>
            </select>
          </div>
        </div>
      </div>

      {appliedRole && (
        <p role="status" className="mt-6 rounded-lg border border-rx-orange-border bg-rx-orange-soft px-4 py-3 text-sm font-semibold text-rx-ink">
          Demo mode: Simulated recruitment handoff triggered for “{appliedRole}”. No external application opened.
        </p>
      )}

      {visible.length === 0 ? (
        <div className="mt-8 rounded-xl border border-rx-line bg-rx-surface p-8 text-center">
          <p className="text-sm font-semibold text-rx-ink">No sample roles match the selected filters.</p>
          <button
            type="button"
            onClick={() => {
              setLocation('all');
              setTeam('all');
            }}
            className="mt-4 min-h-[40px] rounded-md bg-rx-orange px-4 text-sm font-semibold text-white cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-rx-line rounded-2xl border border-rx-line bg-white overflow-hidden">
          {visible.map((role) => (
            <li key={role.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-rx-muted">
                  <span className="font-semibold text-rx-orange">Sample</span>
                  {' · '}
                  <span>{role.team}</span>
                  {' · '}
                  <span>{role.location}</span>
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-rx-ink">{role.title}</h2>
                <p className="mt-1 text-sm text-rx-body">{role.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setAppliedRole(role.title)}
                className="min-h-[42px] rounded-md border border-rx-line bg-rx-surface px-4 text-xs font-semibold text-rx-ink hover:border-rx-orange-border hover:text-rx-orange whitespace-nowrap cursor-pointer"
              >
                Apply (Demo mode)
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PartnersPage() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [partnerRef, setPartnerRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter your company name and a valid work email.');
      return;
    }
    setError('');
    setPartnerRef(`PTR-SIM-${generateReferenceCode(Date.now()).slice(-6)}`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-05">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/company/' },
          { label: 'Partners' },
        ]}
      />
      <p className="text-xs font-semibold text-rx-orange mb-2">COM-05 · Partners · Demo mode</p>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
        Partner inquiries
      </h1>
      <p className="mt-2 text-base text-rx-body">
        Partner submissions route to the simulated partner queue without creating a sales demo request.
      </p>

      {partnerRef ? (
        <div role="status" className="mt-8 rounded-2xl border border-rx-orange-border bg-rx-orange-soft p-6">
          <div className="flex items-center gap-2 text-rx-orange font-bold mb-2">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>Partner inquiry queued (Demo mode)</span>
          </div>
          <p className="text-sm text-rx-ink">
            Reference: <strong className="font-mono">{partnerRef}</strong> · Destination: Simulated Partner Queue (no demo request generated).
          </p>
          <button
            type="button"
            onClick={() => {
              setPartnerRef(null);
              setCompany('');
              setEmail('');
            }}
            className="mt-4 min-h-[40px] rounded-md bg-white border border-rx-orange-border px-4 text-xs font-semibold text-rx-orange cursor-pointer"
          >
            Submit another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4 rounded-2xl border border-rx-line bg-white p-6">
          <p className="text-xs text-rx-muted">Demo mode · No real data is sent.</p>
          <div>
            <label htmlFor="partner-company" className="block text-sm font-semibold text-rx-ink mb-1">
              Partner organization *
            </label>
            <input
              id="partner-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="partner-email" className="block text-sm font-semibold text-rx-ink mb-1">
              Work email *
            </label>
            <input
              id="partner-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-gray-300 px-3 text-sm"
            />
          </div>
          {error && <p role="alert" className="text-xs font-semibold text-rx-orange">{error}</p>}
          <button
            type="submit"
            className="min-h-[44px] rounded-md bg-rx-orange px-6 text-sm font-semibold text-white hover:bg-rx-orange-hover cursor-pointer"
          >
            Send to partner queue
          </button>
        </form>
      )}
    </div>
  );
}

export function ContactPage() {
  const { route } = useRouter();
  const isSupport = new URLSearchParams(route.search).get('destination') === 'support';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id="COM-06">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/company/' },
          { label: 'Contact' },
        ]}
      />
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">COM-06 · Inquiry routing</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          Contact RxLogix
        </h1>
        <p className="mt-2 text-base text-rx-body">
          Choose the destination matching your inquiry. Safety reports bypass marketing forms completely.
        </p>
      </div>

      {isSupport && (
        <div role="status" className="mt-6 rounded-xl border border-rx-line bg-rx-surface p-4 text-sm text-rx-ink">
          <strong>Demo mode · Support destination:</strong> Existing customer support requests route directly to the simulated support desk (pending client approval).
        </div>
      )}

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CONTACT_DESTINATIONS.map((dest) => (
          <li key={dest.key}>
            <Link
              to={dest.to}
              className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-colors ${
                dest.key === 'safety'
                  ? 'border-rx-orange-border bg-rx-orange-soft hover:bg-orange-100/70'
                  : 'border-rx-line bg-white hover:border-rx-orange-border'
              }`}
            >
              <div>
                <h2 className="font-display text-lg font-bold text-rx-ink">{dest.label}</h2>
                <p className="mt-1.5 text-sm text-rx-body">{dest.description}</p>
                <p className="mt-3 text-xs text-rx-muted">{dest.note}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rx-orange">
                <span>{dest.actionLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
