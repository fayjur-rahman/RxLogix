/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { CookieDialog } from './components/CookieDialog';
import { FilmDialog } from './components/FilmDialog';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RouterProvider, useRouter } from './components/Router';
import {
  CareersPage,
  CompanyOverviewPage,
  ContactPage,
  LeadershipPage,
  LocationsPage,
  PartnersPage,
} from './pages/CompanyPages';
import { CoveragePage } from './pages/CoveragePage';
import { DemoPage } from './pages/DemoPage';
import { DomainDetailPage } from './pages/DomainDetailPage';
import { HomePage } from './pages/HomePage';
import { InteractPage } from './pages/InteractPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { PlatformArchitecturePage } from './pages/PlatformArchitecturePage';
import { PlatformExplorerPage } from './pages/PlatformExplorerPage';
import { PvOneAgentsPage, PvOneGovernancePage, PvOneOverviewPage } from './pages/PvOneAiPage';
import { resolveRouteStubProps, RouteStubPage } from './pages/RouteStubPage';
import { SearchPage } from './pages/SearchPage';
import { SolutionsDirectoryPage } from './pages/SolutionsDirectoryPage';
import {
  JapanesePage,
  NotFoundPage,
  PrivacyPage,
  SafetyReportingPage,
} from './pages/UtilityPages';
import {
  BuildVsBuyPage,
  InnovationPage,
  OwnershipCostsPage,
  RegulatoryAdoptionPage,
  RoiPage,
  TrustCenterPage,
  WhyRxLogixPage,
} from './pages/ValuePages';
import { DOMAINS, PLATFORM_MODULES } from './data/catalog';
import type { InteractFormat } from './data/phase3Content';

const INTERACT_ROUTE_FORMAT: Record<string, InteractFormat> = {
  '/case-studies/': 'Case studies',
  '/webinars/': 'Webinars',
  '/events/': 'Events',
  '/podcasts/': 'Podcasts',
  '/insights/': 'Insights',
  '/publications/': 'Publications',
  '/news/': 'News',
};

function AppShell() {
  const { route } = useRouter();
  const [filmOpen, setFilmOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openFilm = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setFilmOpen(true);
  };

  const closeFilm = () => {
    setFilmOpen(false);
    window.requestAnimationFrame(() => lastFocusedRef.current?.focus());
  };

  const openCookies = () => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setCookiesOpen(true);
  };

  const closeCookies = () => {
    setCookiesOpen(false);
    window.requestAnimationFrame(() => lastFocusedRef.current?.focus());
  };

  const matchedModule = PLATFORM_MODULES.find((m) => m.path === route.pathname);
  const matchedDomain = DOMAINS.find((d) => d.path === route.pathname);
  const lockedInteractFormat = INTERACT_ROUTE_FORMAT[route.pathname];
  const isJaRoute = route.pathname === '/ja/' || route.pathname.startsWith('/ja/');
  const stubProps = resolveRouteStubProps(route.pathname);

  useEffect(() => {
    if (route.pathname === '/') {
      document.title = 'RxLogix — You discover medicines. We power drug safety.';
    } else if (route.pathname === '/platform/') {
      document.title = 'Platform Explorer — RxLogix';
    } else if (route.pathname === '/platform/architecture/') {
      document.title = 'Platform Architecture — RxLogix';
    } else if (matchedModule) {
      document.title = `${matchedModule.name} — RxLogix Platform`;
    } else if (route.pathname === '/solutions/') {
      document.title = 'Solutions — RxLogix';
    } else if (matchedDomain) {
      document.title = `${matchedDomain.name} — RxLogix Solutions`;
    } else if (route.pathname === '/pvone-ai/') {
      document.title = 'PVOne.AI — RxLogix';
    } else if (route.pathname === '/pvone-ai/agents/') {
      document.title = 'AI Agents — PVOne.AI — RxLogix';
    } else if (route.pathname === '/pvone-ai/governance/') {
      document.title = 'AI Governance — PVOne.AI — RxLogix';
    } else if (route.pathname === '/interact/') {
      document.title = 'Interact — RxLogix';
    } else if (lockedInteractFormat) {
      document.title = `${lockedInteractFormat} — Interact — RxLogix`;
    } else if (route.pathname === '/company/') {
      document.title = 'About RxLogix — Company';
    } else if (route.pathname === '/leadership/') {
      document.title = 'Leadership — RxLogix';
    } else if (route.pathname === '/locations/') {
      document.title = 'Locations — RxLogix';
    } else if (route.pathname === '/careers/') {
      document.title = 'Careers — RxLogix';
    } else if (route.pathname === '/partners/') {
      document.title = 'Partners — RxLogix';
    } else if (route.pathname === '/contact/') {
      document.title = 'Contact — RxLogix';
    } else if (route.pathname === '/request-a-demo/') {
      document.title = 'Request a Demo — RxLogix';
    } else if (route.pathname === '/confirmation/') {
      document.title = 'Demo Confirmation — RxLogix';
    } else if (route.pathname === '/why-rxlogix/') {
      document.title = 'Why RxLogix — Value';
    } else if (route.pathname === '/build-vs-buy/') {
      document.title = 'Build vs. Buy — RxLogix';
    } else if (route.pathname === '/ownership-costs/') {
      document.title = 'Ownership Costs — RxLogix';
    } else if (route.pathname === '/roi/') {
      document.title = 'ROI Business Case — RxLogix';
    } else if (route.pathname === '/regulatory-adoption/') {
      document.title = 'Regulatory Adoption — RxLogix';
    } else if (route.pathname === '/innovation/') {
      document.title = 'Innovation & Release Notes — RxLogix';
    } else if (route.pathname === '/trust/') {
      document.title = 'Trust Center — RxLogix';
    } else if (route.pathname === '/privacy/') {
      document.title = 'Privacy & Cookie Choices — RxLogix';
    } else if (route.pathname === '/safety-reporting/') {
      document.title = 'Safety Reporting Guidance — RxLogix';
    } else if (isJaRoute) {
      document.title = 'RxLogix 日本語プレビュー (Draft translation)';
    } else if (route.pathname === '/site-search/') {
      document.title = 'Site Search — RxLogix';
    } else if (route.pathname === '/coverage/') {
      document.title = 'Requirements Coverage — RxLogix';
    } else if (stubProps) {
      document.title = `${stubProps.title} — RxLogix`;
    } else {
      document.title = 'Page Not Found (404) — RxLogix';
    }
  }, [route.pathname, stubProps, matchedModule, matchedDomain, lockedInteractFormat, isJaRoute]);

  let mainContent = <HomePage onOpenFilm={openFilm} />;
  if (route.pathname === '/platform/') {
    mainContent = <PlatformExplorerPage />;
  } else if (route.pathname === '/platform/architecture/') {
    mainContent = <PlatformArchitecturePage />;
  } else if (matchedModule) {
    mainContent = <ModuleDetailPage module={matchedModule} />;
  } else if (route.pathname === '/solutions/') {
    mainContent = <SolutionsDirectoryPage />;
  } else if (matchedDomain) {
    mainContent = <DomainDetailPage domain={matchedDomain} />;
  } else if (route.pathname === '/pvone-ai/') {
    mainContent = <PvOneOverviewPage />;
  } else if (route.pathname === '/pvone-ai/agents/') {
    mainContent = <PvOneAgentsPage />;
  } else if (route.pathname === '/pvone-ai/governance/') {
    mainContent = <PvOneGovernancePage />;
  } else if (route.pathname === '/interact/') {
    mainContent = <InteractPage />;
  } else if (lockedInteractFormat) {
    mainContent = <InteractPage lockedFormat={lockedInteractFormat} />;
  } else if (route.pathname === '/company/') {
    mainContent = <CompanyOverviewPage />;
  } else if (route.pathname === '/leadership/') {
    mainContent = <LeadershipPage />;
  } else if (route.pathname === '/locations/') {
    mainContent = <LocationsPage />;
  } else if (route.pathname === '/careers/') {
    mainContent = <CareersPage />;
  } else if (route.pathname === '/partners/') {
    mainContent = <PartnersPage />;
  } else if (route.pathname === '/contact/') {
    mainContent = <ContactPage />;
  } else if (route.pathname === '/request-a-demo/' || route.pathname === '/confirmation/') {
    mainContent = <DemoPage />;
  } else if (route.pathname === '/why-rxlogix/') {
    mainContent = <WhyRxLogixPage onOpenFilm={openFilm} />;
  } else if (route.pathname === '/build-vs-buy/') {
    mainContent = <BuildVsBuyPage />;
  } else if (route.pathname === '/ownership-costs/') {
    mainContent = <OwnershipCostsPage />;
  } else if (route.pathname === '/roi/') {
    mainContent = <RoiPage />;
  } else if (route.pathname === '/regulatory-adoption/') {
    mainContent = <RegulatoryAdoptionPage />;
  } else if (route.pathname === '/innovation/') {
    mainContent = <InnovationPage />;
  } else if (route.pathname === '/trust/') {
    mainContent = <TrustCenterPage />;
  } else if (route.pathname === '/privacy/') {
    mainContent = <PrivacyPage onOpenCookies={openCookies} />;
  } else if (route.pathname === '/safety-reporting/') {
    mainContent = <SafetyReportingPage />;
  } else if (isJaRoute) {
    mainContent = <JapanesePage pathname={route.pathname} onOpenFilm={openFilm} />;
  } else if (route.pathname === '/site-search/') {
    mainContent = <SearchPage />;
  } else if (route.pathname === '/coverage/') {
    mainContent = <CoveragePage />;
  } else if (stubProps) {
    mainContent = <RouteStubPage {...stubProps} />;
  } else if (route.pathname !== '/') {
    mainContent = <NotFoundPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-rx-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {mainContent}
      </main>
      <Footer onOpenCookies={openCookies} />
      <FilmDialog open={filmOpen} onClose={closeFilm} />
      <CookieDialog open={cookiesOpen} onClose={closeCookies} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
