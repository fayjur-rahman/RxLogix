import { FOOTER_PRIMARY_LINKS, VALUE_LINKS } from '../data/catalog';
import { toggleLanguagePath } from '../utils/siteLogic';
import { Link, useRouter } from './Router';
import { RxLogixLogo } from './RxLogixLogo';

export function Footer({ onOpenCookies }: { onOpenCookies: () => void }) {
  const { route } = useRouter();
  const isJa = route.pathname === '/ja/' || route.pathname.startsWith('/ja/');
  const enHref = isJa ? toggleLanguagePath(route.pathname) : route.pathname;
  const jaHref = isJa ? route.pathname : toggleLanguagePath(route.pathname);

  return (
    <footer data-req-id="NAV-05" className="border-t border-rx-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" aria-label="RxLogix Home" className="inline-flex items-center">
              <RxLogixLogo compact />
            </Link>
            <p className="text-sm text-rx-muted leading-relaxed">
              Drug safety technology connecting case management, reporting, signal review, and shared data.
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold text-rx-ink mb-3">Platform</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/platform/" className="text-rx-body hover:text-rx-orange hover:underline">
                  Platform overview
                </Link>
              </li>
              <li>
                <Link to="/platform/architecture/" className="text-rx-body hover:text-rx-orange hover:underline">
                  Architecture
                </Link>
              </li>
              <li>
                <Link to="/solutions/" className="text-rx-body hover:text-rx-orange hover:underline">
                  Solutions (8 domains)
                </Link>
              </li>
              <li>
                <Link to="/pvone-ai/" className="text-rx-body hover:text-rx-orange hover:underline">
                  PVOne.AI
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold text-rx-ink mb-3">Resources & Value</h2>
            <ul className="space-y-2 text-sm">
              {VALUE_LINKS.slice(0, 6).map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-rx-body hover:text-rx-orange hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/coverage/" className="text-rx-body hover:text-rx-orange hover:underline">
                  Requirements coverage
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold text-rx-ink mb-3">Company & Legal</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_PRIMARY_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-rx-body hover:text-rx-orange hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="text-left text-rx-body hover:text-rx-orange hover:underline cursor-pointer"
                >
                  Cookie choices
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-rx-line pt-6 text-xs text-rx-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© RxLogix. Preview uses synthetic data; unapproved content is marked Pending client approval.</p>
          <div className="flex items-center gap-4">
            <Link to={enHref} className="hover:text-rx-ink hover:underline">
              English
            </Link>
            <span aria-hidden="true">·</span>
            <Link to={jaHref} className="hover:text-rx-ink hover:underline">
              日本語 (/ja/)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
