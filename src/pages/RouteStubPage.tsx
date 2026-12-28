import { ArrowRight } from 'lucide-react';
import {
  COMPANY_LINKS,
  DOMAINS,
  INTERACT_LINKS,
  MODULE_GROUPS,
  PLATFORM_MODULES,
  PVONE_LINKS,
  VALUE_LINKS,
} from '../data/catalog';
import { getModulesByGroup } from '../utils/siteLogic';
import { Breadcrumbs, type BreadcrumbItem } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

interface RouteStubProps {
  reqId: string;
  phase: 'Phase 1' | 'Phase 2' | 'Phase 3';
  title: string;
  intro: string;
  breadcrumbs: BreadcrumbItem[];
  statusNote?: string;
  demoProduct?: string;
  demoDomain?: string;
  childLinks?: { label: string; path: string; summary: string; meta?: string }[];
  showModuleGroups?: boolean;
  isNotFound?: boolean;
}

export function RouteStubPage({
  reqId,
  phase,
  title,
  intro,
  breadcrumbs,
  statusNote,
  demoProduct,
  demoDomain,
  childLinks,
  showModuleGroups,
  isNotFound,
}: RouteStubProps) {
  const demoParams = new URLSearchParams();
  if (demoProduct) demoParams.set('product', demoProduct);
  if (demoDomain) demoParams.set('domain', demoDomain);
  const demoUrl = demoParams.toString()
    ? `/request-a-demo/?${demoParams.toString()}`
    : '/request-a-demo/';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" data-req-id={reqId}>
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-rx-orange mb-2">
          {reqId} · {phase}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-ink">
          {title}
        </h1>
        <p className="mt-3 text-base text-rx-body leading-relaxed">{intro}</p>

        {statusNote && (
          <p className="mt-4 rounded-lg border border-dashed border-gray-300 bg-rx-surface px-4 py-3 text-xs text-rx-body">
            {statusNote}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {isNotFound ? (
            <>
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
              >
                Go to homepage
              </Link>
              <Link
                to="/site-search/"
                className="inline-flex min-h-[44px] items-center rounded-md border border-rx-line px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
              >
                Site search
              </Link>
              <Link
                to="/contact/"
                className="inline-flex min-h-[44px] items-center rounded-md border border-rx-line px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
              >
                Contact
              </Link>
            </>
          ) : (
            <>
              <Link
                to={demoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-rx-orange px-5 text-sm font-semibold text-white hover:bg-rx-orange-hover"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {breadcrumbs.length >= 2 && breadcrumbs[breadcrumbs.length - 2].to && (
                <Link
                  to={breadcrumbs[breadcrumbs.length - 2].to!}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-rx-line px-5 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
                >
                  Back to {breadcrumbs[breadcrumbs.length - 2].label}
                </Link>
              )}
            </>
          )}
        </div>
      </div>

      {showModuleGroups && (
        <div id="modules" className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {MODULE_GROUPS.map((group) => (
            <section key={group.id} className="space-y-3 border-t border-rx-line pt-4">
              <div>
                <p className="text-xs font-bold text-rx-orange">{group.task}</p>
                <h2 className="font-display text-lg font-bold text-rx-ink">
                  {group.label} ({getModulesByGroup(group.id).length})
                </h2>
              </div>
              <ul className="space-y-2">
                {getModulesByGroup(group.id).map((mod) => (
                  <li key={mod.id}>
                    <Link
                      to={mod.path}
                      className="block rounded-lg border border-rx-line p-3 hover:border-rx-orange-border hover:bg-rx-orange-soft/30 transition-colors"
                    >
                      <span className="block text-sm font-semibold text-rx-ink">{mod.name}</span>
                      <span className="mt-0.5 block text-xs text-rx-muted">{mod.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {childLinks && childLinks.length > 0 && (
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {childLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="flex h-full flex-col justify-between rounded-xl border border-rx-line p-5 hover:border-rx-orange-border transition-colors"
              >
                <div>
                  {link.meta && <p className="text-xs font-mono text-rx-muted mb-1">{link.meta}</p>}
                  <h2 className="font-display text-base font-bold text-rx-ink">{link.label}</h2>
                  <p className="mt-1.5 text-sm text-rx-body">{link.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rx-orange">
                  <span>Open page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function resolveRouteStubProps(pathname: string): RouteStubProps | null {
  if (pathname === '/platform/') {
    return {
      reqId: 'PLA-01',
      phase: 'Phase 2',
      title: 'RxLogix Platform',
      intro: 'Fourteen connected modules organized across PV Case Management, PV Reports, PV Signal, and shared data.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Platform' }],
      statusNote: 'Phase 1 provides direct URLs to all 14 modules below. The interactive filter explorer is scheduled for Phase 2.',
      showModuleGroups: true,
    };
  }

  if (pathname === '/platform/architecture/') {
    return {
      reqId: 'PLA-02',
      phase: 'Phase 2',
      title: 'Platform Architecture',
      intro: 'PV DataHub serves as the shared foundation while PVOne.AI supports reviewers across all three product groups.',
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Platform', to: '/platform/' },
        { label: 'Architecture' },
      ],
      statusNote: 'Interactive relationship mapping is scheduled for Phase 2. PVOne.AI is counted separately from the 14 modules.',
      showModuleGroups: true,
    };
  }

  const matchedModule = PLATFORM_MODULES.find((m) => m.path === pathname);
  if (matchedModule) {
    return {
      reqId: matchedModule.id,
      phase: 'Phase 2',
      title: matchedModule.name,
      intro: matchedModule.summary,
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Platform', to: '/platform/' },
        { label: matchedModule.name },
      ],
      statusNote: `Phase 1 reserves this dedicated URL for ${matchedModule.name}. Full synthetic workflow walkthrough and product media are scheduled for Phase 2. Pending client approval.`,
      demoProduct: matchedModule.name,
    };
  }

  if (pathname === '/solutions/') {
    return {
      reqId: 'SOL-01',
      phase: 'Phase 2',
      title: 'Solutions',
      intro: 'Eight drug safety and medical domains mapped to recommended RxLogix starting modules.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Solutions' }],
      statusNote: 'Full product-to-domain filtering is scheduled for Phase 2.',
      childLinks: DOMAINS.map((d) => ({
        label: d.name,
        path: d.path,
        summary: d.summary,
        meta: `${d.id} · Suggested: ${d.primaryModuleName}`,
      })),
    };
  }

  const matchedDomain = DOMAINS.find((d) => d.path === pathname);
  if (matchedDomain) {
    return {
      reqId: matchedDomain.id,
      phase: 'Phase 2',
      title: matchedDomain.name,
      intro: matchedDomain.summary,
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Solutions', to: '/solutions/' },
        { label: matchedDomain.name },
      ],
      statusNote: `Suggested starting module: ${matchedDomain.primaryModuleName}. Confirm mapping with Product before publication. Pending client approval.`,
      demoProduct: matchedDomain.primaryModuleName,
      demoDomain: matchedDomain.name,
      childLinks: [
        {
          label: matchedDomain.primaryModuleName,
          path: `/platform/${matchedDomain.primaryModuleSlug}/`,
          summary: matchedDomain.taskPrompt,
          meta: 'Recommended module',
        },
      ],
    };
  }

  const matchedPvOne = PVONE_LINKS.find((l) => l.path === pathname);
  if (matchedPvOne) {
    return {
      reqId: pathname === '/pvone-ai/' ? 'PVO-01' : pathname === '/pvone-ai/agents/' ? 'PVO-02' : 'PVO-03',
      phase: 'Phase 2',
      title: matchedPvOne.label,
      intro: matchedPvOne.description,
      breadcrumbs:
        pathname === '/pvone-ai/'
          ? [{ label: 'Home', to: '/' }, { label: 'PVOne.AI' }]
          : [
              { label: 'Home', to: '/' },
              { label: 'PVOne.AI', to: '/pvone-ai/' },
              { label: matchedPvOne.label },
            ],
      statusNote: 'Full interactive PVOne.AI agent directory and governance history trace are scheduled for Phase 2. Pending client approval.',
      demoProduct: 'PVOne.AI',
      childLinks: PVONE_LINKS.filter((l) => l.path !== pathname).map((l) => ({
        label: l.label,
        path: l.path,
        summary: l.description,
      })),
    };
  }

  if (pathname === '/interact/') {
    return {
      reqId: 'RES-01',
      phase: 'Phase 3',
      title: 'Interact',
      intro: 'Explore webinars, case studies, events, podcasts, insights, publications, and news.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Interact' }],
      statusNote: 'Persistent filters, search, and full media players are scheduled for Phase 3. Listings use simulated CMS data pending client approval.',
      childLinks: INTERACT_LINKS.map((l) => ({
        label: l.label,
        path: l.path,
        summary: l.description,
      })),
    };
  }

  const matchedInteract = INTERACT_LINKS.find((l) => l.path === pathname);
  if (matchedInteract) {
    return {
      reqId: 'RES-01',
      phase: 'Phase 3',
      title: matchedInteract.label,
      intro: matchedInteract.description,
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Interact', to: '/interact/' },
        { label: matchedInteract.label },
      ],
      statusNote: 'Simulated CMS content slot. Unapproved items remain unpublished until verified. Scheduled for Phase 3.',
    };
  }

  if (pathname === '/company/') {
    return {
      reqId: 'COM-01',
      phase: 'Phase 3',
      title: 'About RxLogix',
      intro: 'Learn how RxLogix supports drug safety teams across global offices and partner networks.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Company' }],
      statusNote: 'Company pages and full directories are scheduled for Phase 3. Pending client approval.',
      childLinks: COMPANY_LINKS.filter((l) => l.path !== '/company/').map((l) => ({
        label: l.label,
        path: l.path,
        summary: l.description,
      })),
    };
  }

  const matchedCompany = COMPANY_LINKS.find((l) => l.path === pathname);
  if (matchedCompany) {
    return {
      reqId: 'COM-01',
      phase: 'Phase 3',
      title: matchedCompany.label,
      intro: matchedCompany.description,
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Company', to: '/company/' },
        { label: matchedCompany.label },
      ],
      statusNote: 'Pending client approval. Full directory and routing workflows are scheduled for Phase 3.',
    };
  }

  const matchedValue = VALUE_LINKS.find((l) => l.path === pathname);
  if (matchedValue) {
    return {
      reqId: 'VAL-01',
      phase: 'Phase 2',
      title: matchedValue.label,
      intro: matchedValue.description,
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: matchedValue.label }],
      statusNote: 'Pending client approval. Verified metrics, regulator permissions, and certificates are withheld until approved in the claims register.',
      childLinks: VALUE_LINKS.filter((l) => l.path !== pathname)
        .slice(0, 3)
        .map((l) => ({
          label: l.label,
          path: l.path,
          summary: l.description,
        })),
    };
  }

  if (pathname === '/privacy/') {
    return {
      reqId: 'UTI-03',
      phase: 'Phase 1',
      title: 'Privacy & Cookie Notice',
      intro: 'Review regional privacy guidance and manage optional analytics preferences from Cookie choices in the footer.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Privacy' }],
      statusNote: 'Final legal privacy wording and retention timelines are Pending client approval.',
    };
  }

  if (pathname === '/safety-reporting/') {
    return {
      reqId: 'UTI-04',
      phase: 'Phase 1',
      title: 'Safety Reporting Guidance',
      intro: 'Adverse event reports bypass marketing forms and follow dedicated safety handoff procedures.',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Safety Reporting' }],
      statusNote: 'Do not submit patient or clinical case details through Request a Demo. Approved regional safety routing contacts are Pending client approval.',
    };
  }

  if (pathname === '/ja/') {
    return {
      reqId: 'UTI-02',
      phase: 'Phase 1',
      title: 'RxLogix 日本語サイト (プレビュー)',
      intro: 'このルートは /ja/ 用の言語切り替え枠組みです。翻訳文はネイティブレビュー承認待ちです。',
      breadcrumbs: [{ label: 'Home', to: '/' }, { label: '日本語 (/ja/)' }],
      statusNote: 'Pending client approval: Localized Japanese navigation, captions, forms, and validation messages require native review before launch.',
    };
  }

  return null;
}
