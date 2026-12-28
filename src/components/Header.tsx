import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import {
  COMPANY_LINKS,
  DOMAINS,
  INTERACT_LINKS,
  MODULE_GROUPS,
  PVONE_LINKS,
} from '../data/catalog';
import { getModulesByGroup, toggleLanguagePath } from '../utils/siteLogic';
import { Link, useRouter } from './Router';
import { RxLogixLogo } from './RxLogixLogo';

type MenuKey = 'platform' | 'solutions' | 'pvone' | 'interact' | 'company' | null;

const TOP_MENUS: { key: Exclude<MenuKey, null>; label: string }[] = [
  { key: 'platform', label: 'Platform' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'pvone', label: 'PVOne.AI' },
  { key: 'interact', label: 'Interact' },
  { key: 'company', label: 'Company' },
];

export function Header() {
  const { route } = useRouter();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const isJa = route.pathname === '/ja/' || route.pathname.startsWith('/ja/');
  const demoHref = `/request-a-demo/?source=${encodeURIComponent(route.pathname)}`;
  const langHref = toggleLanguagePath(route.pathname);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [route.pathname, route.search, route.hash]);

  // Outside click and Escape key handling (NAV-03)
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openMenu) {
          const prev = openMenu;
          setOpenMenu(null);
          triggerRefs.current[prev]?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
          mobileButtonRef.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu, mobileOpen]);

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      data-req-id="NAV-01"
      className="sticky top-0 z-40 border-b border-rx-line bg-white/95 backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand */}
        <Link
          to={isJa ? '/ja/' : '/'}
          aria-label="RxLogix Home"
          className="inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-offset-4"
        >
          <RxLogixLogo />
        </Link>

        {/* Zone 2: Five primary menus (NAV-01, NAV-03, USA-03) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
          {TOP_MENUS.map((item) => {
            const expanded = openMenu === item.key;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  triggerRefs.current[item.key] = el;
                }}
                type="button"
                aria-expanded={expanded}
                aria-controls={`menu-panel-${item.key}`}
                onClick={() => toggleMenu(item.key)}
                className={`inline-flex min-h-[40px] items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  expanded
                    ? 'bg-rx-orange-soft text-rx-orange'
                    : 'text-rx-ink hover:bg-rx-surface hover:text-rx-orange'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Separate utility links + primary Demo action (NAV-01, NAV-03, USA-04) */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1 border-r border-rx-line pr-2 mr-1">
            <Link
              to="/site-search/"
              aria-label="Site search"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md text-rx-body hover:bg-rx-surface hover:text-rx-orange transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={langHref}
              aria-label={isJa ? 'Switch language to English' : 'Switch language to Japanese'}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-rx-body hover:bg-rx-surface hover:text-rx-orange whitespace-nowrap shrink-0 transition-colors"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isJa ? 'EN' : 'JA'}</span>
            </Link>
          </div>

          <Link
            to={demoHref}
            className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center rounded-md bg-rx-orange px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-rx-orange-hover transition-colors"
          >
            Request a Demo
          </Link>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-rx-line text-rx-ink hover:bg-rx-surface lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop one-level dropdown panels (NAV-02, NAV-03, USA-03) */}
      {openMenu === 'platform' && (
        <div
          id="menu-panel-platform"
          data-req-id="NAV-02"
          className="hidden lg:block absolute inset-x-0 top-full border-b border-rx-line bg-white shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="mb-5 flex items-center justify-between border-b border-rx-line pb-4">
              <div>
                <p className="font-display text-sm font-bold text-rx-ink">RxLogix Safety Platform</p>
                <p className="text-xs text-rx-muted">
                  3 Core Products · 14 Connected Modules · Shared PV DataHub foundation
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/platform/"
                  onNavigate={() => setOpenMenu(null)}
                  className="text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap"
                >
                  Platform overview
                </Link>
                <Link
                  to="/platform/architecture/"
                  onNavigate={() => setOpenMenu(null)}
                  className="text-sm font-semibold text-rx-ink hover:text-rx-orange whitespace-nowrap"
                >
                  Architecture
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {MODULE_GROUPS.map((group) => {
                const items = getModulesByGroup(group.id);
                return (
                  <div key={group.id}>
                    <p className="text-xs font-bold text-rx-orange mb-1">{group.task}</p>
                    <p className="text-sm font-bold text-rx-ink mb-3">{group.label} ({items.length})</p>
                    <ul className="-mx-2.5 space-y-1">
                      {items.map((mod) => (
                        <li key={mod.id}>
                          <Link
                            to={mod.path}
                            onNavigate={() => setOpenMenu(null)}
                            className="block rounded-md px-2.5 py-2 hover:bg-rx-surface transition-colors"
                          >
                            <span className="block text-sm font-semibold text-rx-ink">{mod.name}</span>
                            <span className="block text-xs text-rx-muted">{mod.summary}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {openMenu === 'solutions' && (
        <div
          id="menu-panel-solutions"
          className="hidden lg:block absolute inset-x-0 top-full border-b border-rx-line bg-white shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="mb-4 flex items-center justify-between border-b border-rx-line pb-3">
              <div>
                <p className="font-display text-sm font-bold text-rx-ink">Safety & Medical Domains</p>
                <p className="text-xs text-rx-muted">Eight specialized workflows mapped to RxLogix modules.</p>
              </div>
              <Link
                to="/solutions/"
                onNavigate={() => setOpenMenu(null)}
                className="text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap"
              >
                All 8 domains
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-3">
              {DOMAINS.map((domain) => (
                <li key={domain.id}>
                  <Link
                    to={domain.path}
                    onNavigate={() => setOpenMenu(null)}
                    className="block rounded-md border border-transparent px-3 py-2.5 hover:border-rx-line hover:bg-rx-surface transition-colors"
                  >
                    <span className="block text-sm font-semibold text-rx-ink">{domain.name}</span>
                    <span className="mt-0.5 block text-xs text-rx-muted">{domain.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {openMenu === 'pvone' && (
        <div
          id="menu-panel-pvone"
          className="hidden lg:block absolute inset-x-0 top-full border-b border-rx-line bg-white shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="grid grid-cols-3 gap-6">
              {PVONE_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onNavigate={() => setOpenMenu(null)}
                  className="block rounded-md border border-rx-line p-4 hover:border-rx-orange-border hover:bg-rx-orange-soft/50 transition-colors"
                >
                  <span className="block font-display text-sm font-bold text-rx-ink">{link.label}</span>
                  <span className="mt-1 block text-xs text-rx-muted">{link.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {openMenu === 'interact' && (
        <div
          id="menu-panel-interact"
          className="hidden lg:block absolute inset-x-0 top-full border-b border-rx-line bg-white shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-8 py-6">
            <div className="mb-4 flex items-center justify-between border-b border-rx-line pb-3">
              <div>
                <p className="font-display text-sm font-bold text-rx-ink">Interact Resource Hub</p>
                <p className="text-xs text-rx-muted">Browse webinars, case studies, events, and podcasts directly.</p>
              </div>
              <Link
                to="/interact/"
                onNavigate={() => setOpenMenu(null)}
                className="text-sm font-semibold text-rx-orange hover:underline whitespace-nowrap"
              >
                Open Interact
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-3">
              {INTERACT_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onNavigate={() => setOpenMenu(null)}
                    className="block rounded-md px-3 py-2.5 hover:bg-rx-surface transition-colors"
                  >
                    <span className="block text-sm font-semibold text-rx-ink">{link.label}</span>
                    <span className="mt-0.5 block text-xs text-rx-muted">{link.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {openMenu === 'company' && (
        <div
          id="menu-panel-company"
          className="hidden lg:block absolute inset-x-0 top-full border-b border-rx-line bg-white shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-8 py-6">
            <ul className="grid grid-cols-3 gap-4">
              {COMPANY_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onNavigate={() => setOpenMenu(null)}
                    className="block rounded-md px-3 py-2.5 hover:bg-rx-surface transition-colors"
                  >
                    <span className="block text-sm font-semibold text-rx-ink">{link.label}</span>
                    <span className="mt-0.5 block text-xs text-rx-muted">{link.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Mobile Drawer: exposes all 14 module links immediately without nested expansion (NAV-02, USA-04) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          data-req-id="USA-04"
          className="lg:hidden border-t border-rx-line bg-white max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="px-4 py-5 space-y-6">
            {/* Quick utility links */}
            <div className="flex items-center gap-2">
              <Link
                to="/site-search/"
                onNavigate={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-rx-line px-3 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search</span>
              </Link>
              <Link
                to={langHref}
                onNavigate={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-rx-line px-3 text-sm font-semibold text-rx-ink hover:bg-rx-surface"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{isJa ? 'English' : '日本語 (/ja/)'}</span>
              </Link>
            </div>

            {/* Platform: All 14 direct module links grouped by task */}
            <section aria-labelledby="mobile-platform-heading">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="mobile-platform-heading" className="font-display text-base font-bold text-rx-ink">
                  Platform (14 Modules)
                </h2>
                <Link
                  to="/platform/"
                  onNavigate={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-rx-orange"
                >
                  Overview
                </Link>
              </div>
              <div className="space-y-4">
                {MODULE_GROUPS.map((group) => (
                  <div key={group.id} className="border-t border-rx-line pt-3">
                    <p className="text-xs font-bold text-rx-orange mb-1">{group.task} · {group.label}</p>
                    <ul className="grid grid-cols-1 gap-1">
                      {getModulesByGroup(group.id).map((mod) => (
                        <li key={mod.id}>
                          <Link
                            to={mod.path}
                            onNavigate={() => setMobileOpen(false)}
                            className="flex min-h-[44px] items-center justify-between rounded-md px-2 text-sm font-medium text-rx-ink hover:bg-rx-surface"
                          >
                            <span>{mod.name}</span>
                            <span className="text-xs text-rx-muted font-mono">{mod.id}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Solutions */}
            <section aria-labelledby="mobile-solutions-heading" className="border-t border-rx-line pt-4">
              <h2 id="mobile-solutions-heading" className="font-display text-base font-bold text-rx-ink mb-2">
                Solutions (8 Domains)
              </h2>
              <ul className="grid grid-cols-1 gap-1">
                {DOMAINS.map((domain) => (
                  <li key={domain.id}>
                    <Link
                      to={domain.path}
                      onNavigate={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center rounded-md px-2 text-sm font-medium text-rx-ink hover:bg-rx-surface"
                    >
                      {domain.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* PVOne.AI, Interact, Company */}
            <div className="grid grid-cols-1 gap-5 border-t border-rx-line pt-4">
              <div>
                <h2 className="font-display text-base font-bold text-rx-ink mb-2">PVOne.AI</h2>
                <ul>
                  {PVONE_LINKS.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onNavigate={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center px-2 text-sm font-medium text-rx-ink hover:bg-rx-surface rounded-md"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-rx-ink mb-2">Interact</h2>
                <ul>
                  {INTERACT_LINKS.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onNavigate={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center px-2 text-sm font-medium text-rx-ink hover:bg-rx-surface rounded-md"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-rx-ink mb-2">Company</h2>
                <ul>
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onNavigate={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center px-2 text-sm font-medium text-rx-ink hover:bg-rx-surface rounded-md"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
