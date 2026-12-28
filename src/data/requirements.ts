export type CoveragePhase = 'Phase 1' | 'Phase 2' | 'Phase 3' | 'Phase 4';
export type CoverageStatus = 'Implemented' | 'Stubbed route' | 'Pending client approval' | 'Planned' | 'Later';

export interface RequirementCoverageItem {
  id: string;
  area: string;
  page: string;
  feature: string;
  phase: CoveragePhase;
  status: CoverageStatus;
  notes: string;
  route: string;
}

export const REQUIREMENT_COVERAGE: RequirementCoverageItem[] = [
  { id: 'NAV-01', area: 'Navigation', page: 'All pages', feature: 'Sticky header with 5 menus and Request a Demo', phase: 'Phase 1', status: 'Implemented', notes: 'Logo returns home; exact order Platform, Solutions, PVOne.AI, Interact, Company.', route: '/' },
  { id: 'NAV-02', area: 'Navigation', page: 'All pages', feature: 'All 14 direct module links in Platform menu', phase: 'Phase 1', status: 'Implemented', notes: 'Grouped 4 + 5 + 4 + 1 on desktop and mobile with no nested expansion.', route: '/' },
  { id: 'NAV-03', area: 'Navigation', page: 'All pages', feature: 'One-level dropdowns, separate search & language', phase: 'Phase 1', status: 'Implemented', notes: 'Keyboard/touch open, single open menu, Escape closes and restores focus.', route: '/' },
  { id: 'NAV-04', area: 'Navigation', page: 'Detail pages', feature: 'Breadcrumbs with Home, parent, current title', phase: 'Phase 1', status: 'Implemented', notes: 'Active on all non-home routes with aria-current="page".', route: '/platform/pv-reports/' },
  { id: 'NAV-05', area: 'Navigation', page: 'All pages', feature: 'Footer links and Cookie Choices panel', phase: 'Phase 1', status: 'Implemented', notes: 'Contact, Careers, Trust Center, Privacy, Cookie Choices, Safety Reporting.', route: '/' },
  { id: 'NAV-06', area: 'Navigation', page: 'All pages', feature: 'White canvas, RxLogix orange, bold headings', phase: 'Phase 1', status: 'Implemented', notes: 'Accessible #C2410C interactive orange, reduced-motion CSS support.', route: '/' },
  { id: 'NAV-07', area: 'Navigation', page: 'All pages', feature: 'Section intros <= 30 words', phase: 'Phase 1', status: 'Implemented', notes: 'Verified automatically by unit test suite.', route: '/' },
  { id: 'HOM-01', area: 'Home', page: 'Homepage', feature: 'Headline, Explore the Platform, Watch Film', phase: 'Phase 1', status: 'Implemented', notes: '7-word headline: You discover medicines. We power drug safety.', route: '/' },
  { id: 'HOM-02', area: 'Home', page: 'Homepage', feature: 'On-demand brand film with captions & transcript', phase: 'Phase 4', status: 'Implemented', notes: 'Placeholder storyboard with captions, transcript, Escape focus return, and failed-load fallback.', route: '/' },
  { id: 'HOM-03', area: 'Home', page: 'Homepage', feature: 'Clickable 3 × 14 × 8 × 1 platform equation', phase: 'Phase 1', status: 'Implemented', notes: 'Each figure + label is one accessible link.', route: '/' },
  { id: 'HOM-04', area: 'Home', page: 'Homepage', feature: 'Three core product visuals', phase: 'Phase 1', status: 'Implemented', notes: 'PV Case Management, PV Reports, PV Signal with synthetic UI previews.', route: '/' },
  { id: 'HOM-05', area: 'Home', page: 'Homepage', feature: 'Eight labeled domain icons in compact grid', phase: 'Phase 1', status: 'Implemented', notes: 'Matches Solutions index exactly.', route: '/' },
  { id: 'HOM-06', area: 'Home', page: 'Homepage', feature: 'AI suggestion vs. reviewer decision example', phase: 'Phase 1', status: 'Implemented', notes: 'Synthetic input, clearly distinct suggestion and decision.', route: '/' },
  { id: 'HOM-07', area: 'Home', page: 'Homepage', feature: 'Business value metrics slot', phase: 'Phase 4', status: 'Pending client approval', notes: 'Unapproved metrics kept hidden; links to /roi/ template.', route: '/roi/' },
  { id: 'HOM-08', area: 'Home', page: 'Homepage', feature: 'Global trust logos & certifications slot', phase: 'Phase 4', status: 'Pending client approval', notes: 'Unapproved logos and certs hidden; links to /trust/.', route: '/trust/' },
  { id: 'HOM-09', area: 'Home', page: 'Homepage', feature: 'Success stories slot', phase: 'Phase 4', status: 'Pending client approval', notes: 'No invented testimonials or customer results; links to /case-studies/.', route: '/case-studies/' },
  { id: 'HOM-10', area: 'Home', page: 'Homepage', feature: 'What’s new from Interact (simulated CMS)', phase: 'Phase 1', status: 'Implemented', notes: 'Clearly labeled synthetic preview items pending approval.', route: '/' },
  { id: 'HOM-11', area: 'Home', page: 'Homepage', feature: 'Closing Request a Demo action', phase: 'Phase 1', status: 'Implemented', notes: 'Passes ?source=homepage to demo form.', route: '/' },
  { id: 'USA-01', area: 'Usability', page: 'Homepage', feature: 'Task labels above core product names', phase: 'Phase 1', status: 'Implemented', notes: 'Manage cases, Prepare reports, Detect signals.', route: '/' },
  { id: 'USA-02', area: 'Usability', page: 'Homepage', feature: 'Single-link equation numbers with labels', phase: 'Phase 1', status: 'Implemented', notes: 'Visible keyboard focus outlines.', route: '/' },
  { id: 'USA-03', area: 'Usability', page: 'Main menu', feature: 'Clear descriptions inside five menus', phase: 'Phase 1', status: 'Implemented', notes: 'No nested menus or hover-only triggers.', route: '/' },
  { id: 'USA-04', area: 'Usability', page: 'Mobile menu', feature: 'Request a Demo outside collapsed menu; 44px targets', phase: 'Phase 1', status: 'Implemented', notes: 'All 14 modules accessible directly on mobile menu open.', route: '/' },
  { id: 'USA-11', area: 'Usability', page: 'All pages', feature: 'No arrival popups, autoplay, or chat overlays', phase: 'Phase 1', status: 'Implemented', notes: 'Clean browsing even with optional cookies declined.', route: '/' },
  { id: 'PLA-01', area: 'Platform', page: 'Platform explorer', feature: 'Group 14 modules by product and shared data', phase: 'Phase 2', status: 'Implemented', notes: 'Interactive filter counts return 4, 5, 4, 1 and All restores 14.', route: '/platform/' },
  { id: 'PLA-02', area: 'Platform', page: 'Architecture', feature: 'Interactive PV DataHub and PVOne.AI map', phase: 'Phase 2', status: 'Implemented', notes: 'Selectable product groups plus accessible text alternative.', route: '/platform/architecture/' },
  { id: 'MOD-01..14', area: 'Modules', page: '14 module pages', feature: 'Shared module template with synthetic workflows', phase: 'Phase 2', status: 'Implemented', notes: 'All 14 direct URLs share ModuleDetailPage with tailored synthetic visuals.', route: '/platform/pv-case-management/' },
  { id: 'SOL-01..02', area: 'Solutions', page: 'Solutions & 8 domains', feature: 'Domain directory and 8 domain templates', phase: 'Phase 2', status: 'Implemented', notes: 'Module filter + Reset; all 8 domain URLs share DomainDetailPage.', route: '/solutions/' },
  { id: 'PVO-01..03', area: 'PVOne.AI', page: 'AI pages', feature: 'Overview, agent directory, governance trace', phase: 'Phase 2', status: 'Implemented', notes: 'Reviewed synthetic use cases, workflow-filtered agents, and traceable edit log.', route: '/pvone-ai/' },
  { id: 'RES-01..08', area: 'Interact', page: 'Interact hub', feature: 'Search, persistent filters, media templates', phase: 'Phase 3', status: 'Implemented', notes: 'URL-persisted filters, Sample labeling, webinar registration, replay/podcast players.', route: '/interact/' },
  { id: 'COM-01..06', area: 'Company', page: 'Company pages', feature: 'About, Leadership, Locations, Careers, Partners, Contact', phase: 'Phase 3', status: 'Implemented', notes: 'All 6 routes live with focus-restoring bio dialog, filters, separate partner queue, and safety handoff.', route: '/company/' },
  { id: 'DEM-01..07', area: 'Demo', page: 'Request a Demo', feature: 'Validated form, confirmation, simulated Salesforce', phase: 'Phase 3', status: 'Implemented', notes: 'Demo mode · Inline validation, preselected product, outage retry test, no real data sent.', route: '/request-a-demo/' },
  { id: 'VAL-01', area: 'Value', page: 'Why RxLogix', feature: 'Differentiators linked to evidence & value pages', phase: 'Phase 4', status: 'Implemented', notes: 'Groups platform breadth, regulatory adoption, innovation, and business results.', route: '/why-rxlogix/' },
  { id: 'VAL-02', area: 'Value', page: 'Build vs. Buy', feature: 'Comparison across staffing, maintenance, validation, AI', phase: 'Phase 4', status: 'Implemented', notes: '3 independent expandable accordions plus Ownership Costs and webinar links.', route: '/build-vs-buy/' },
  { id: 'VAL-03', area: 'Value', page: 'Ownership Costs', feature: 'One-time vs recurring cost structure', phase: 'Phase 4', status: 'Implemented', notes: '3-year sample structure with currency & assumptions; unapproved figures omitted.', route: '/ownership-costs/' },
  { id: 'VAL-04', area: 'Value', page: 'Ownership Costs', feature: 'Interactive calculator', phase: 'Phase 4', status: 'Later', notes: 'Skipped per Phase 4 scope (marked Later).', route: '/ownership-costs/' },
  { id: 'VAL-05', area: 'Value', page: 'ROI', feature: 'Business case template with zero-cost guard', phase: 'Phase 4', status: 'Implemented', notes: 'Synthetic 150 benefit / 100 cost displays 50%; zero cost displays Unavailable.', route: '/roi/' },
  { id: 'VAL-06', area: 'Value', page: 'Regulatory Adoption', feature: 'Permission-gated regulator reference slots', phase: 'Phase 4', status: 'Pending client approval', notes: 'Suppresses unapproved agency names/logos; states no endorsement implied.', route: '/regulatory-adoption/' },
  { id: 'VAL-07', area: 'Value', page: 'Innovation', feature: 'Dated module release history & planned concepts', phase: 'Phase 4', status: 'Implemented', notes: 'Newest first, module filter, expandable notes, Planned labeled separately.', route: '/innovation/' },
  { id: 'VAL-08', area: 'Value', page: 'Trust Center', feature: 'Hosting, security, validation & restricted requests', phase: 'Phase 4', status: 'Implemented', notes: 'No invented certs; restricted docs have no public download URLs (Demo mode request form).', route: '/trust/' },
  { id: 'UTI-01', area: 'Utilities', page: 'Site search', feature: 'Search with abbreviations & section filters', phase: 'Phase 4', status: 'Implemented', notes: 'PVR -> PV Reports, PVCM -> PV Case Management, typo suggestion, section filter chips.', route: '/site-search/' },
  { id: 'UTI-02', area: 'Utilities', page: 'Language switch', feature: 'English & Japanese under /ja/ retaining route', phase: 'Phase 4', status: 'Pending client approval', notes: 'Labeled "Draft translation, needs native review"; Japan-team demo queue simulated.', route: '/ja/' },
  { id: 'UTI-03', area: 'Utilities', page: 'Privacy', feature: 'Inline regional notice & cookie consent controls', phase: 'Phase 4', status: 'Implemented', notes: 'Accept, reject, save, and withdraw consent persisted in localStorage.', route: '/privacy/' },
  { id: 'UTI-04', area: 'Utilities', page: 'Safety Reporting', feature: 'Dedicated handoff & fictional simulation', phase: 'Phase 4', status: 'Implemented', notes: 'Records UTC receipt time & restricted queue reference; 0 fields to marketing analytics.', route: '/safety-reporting/' },
  { id: 'UTI-05', area: 'Utilities', page: 'Page not found', feature: 'Localized 404 recovery (EN & JA)', phase: 'Phase 4', status: 'Implemented', notes: 'Home, Site search, and Contact recovery actions in selected language.', route: '/not-found-example/' },
  { id: 'DEL-05', area: 'Delivery', page: 'Accessibility', feature: 'WCAG 2.2 AA baseline', phase: 'Phase 1', status: 'Implemented', notes: 'Contrast >= 4.5:1, skip link, keyboard focus, reduced motion.', route: '/' },
];
