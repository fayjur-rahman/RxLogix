import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PLATFORM_MODULES, type DomainItem, type PlatformModule } from '../data/catalog';
import { DOMAIN_CONTENT_BY_SLUG } from '../data/phase2Content';
import { DomainIcon } from '../components/HomepageVisuals';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../components/Router';

export function DomainDetailPage({ domain }: { domain: DomainItem }) {
  const content = DOMAIN_CONTENT_BY_SLUG[domain.slug];
  const primaryModule = PLATFORM_MODULES.find((m) => m.slug === domain.primaryModuleSlug);
  const mappedModules = content.mappedModuleSlugs
    .map((slug) => PLATFORM_MODULES.find((m) => m.slug === slug))
    .filter((m): m is PlatformModule => Boolean(m));

  const demoHref = `/request-a-demo/?domain=${encodeURIComponent(domain.name)}&product=${encodeURIComponent(domain.primaryModuleName)}&source=${encodeURIComponent(domain.path)}`;

  return (
    <div className="bg-white" data-req-id={domain.id}>
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Solutions', to: '/solutions/' },
            { label: domain.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rx-orange-soft">
              <DomainIcon iconKey={domain.iconKey} />
            </div>
            <p className="text-xs font-semibold text-rx-orange mb-2">
              <span className="font-mono">{domain.id}</span>
              {' · '}
              <span>Safety & medical domain</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-rx-ink">
              {domain.name}
            </h1>
            <p className="mt-3 max-w-2xl text-base sm:text-lg text-rx-body leading-relaxed">
              {content.buyerProblem}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={demoHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-rx-orange px-6 text-sm font-semibold text-white hover:bg-rx-orange-hover whitespace-nowrap"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/solutions/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-rx-line bg-white px-4 text-sm font-semibold text-rx-ink hover:bg-rx-surface whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Solutions</span>
              </Link>
            </div>
          </div>

          {/* Recommended starting point (USA-06) */}
          <div className="lg:col-span-5 rounded-2xl border border-rx-orange-border bg-rx-orange-soft p-6">
            <p className="text-xs font-bold text-rx-orange">Recommended starting point</p>
            <h2 className="mt-1 font-display text-xl font-bold text-rx-ink">
              {domain.primaryModuleName}
            </h2>
            <p className="mt-2 text-sm text-rx-body">{content.recommendationWhy}</p>
            <p className="mt-3 text-xs text-rx-muted">
              Task: <span className="font-semibold text-rx-ink">{domain.taskPrompt}</span>
            </p>
            {primaryModule && (
              <Link
                to={primaryModule.path}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-white border border-rx-orange-border px-4 text-sm font-semibold text-rx-orange hover:bg-orange-50"
              >
                <span>Open {primaryModule.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Synthetic reviewed example (DOM-01..08) */}
      <section className="border-y border-rx-line bg-rx-surface py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-rx-orange mb-1">Synthetic use case example</p>
            <h2 className="font-display text-2xl font-extrabold text-rx-ink">{content.exampleTitle}</h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {content.exampleFields.map((field) => (
              <div key={field.label} className="rounded-xl border border-rx-line bg-white p-5">
                <p className="text-xs font-bold text-rx-muted">{field.label}</p>
                <p className="mt-2 text-sm font-medium text-rx-ink leading-relaxed">{field.value}</p>
              </div>
            ))}
            <div className="rounded-xl border border-rx-orange-border bg-white p-5">
              <p className="text-xs font-bold text-rx-orange">Team’s next action</p>
              <p className="mt-2 text-sm font-semibold text-rx-ink leading-relaxed">{content.nextAction}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-rx-body">
              <strong className="text-rx-ink">Market availability & verification:</strong> {content.availabilityNote}
            </div>
            <div className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-rx-body">
              <strong className="text-rx-ink">Planned / future features:</strong> {content.futureFeaturesNote}
            </div>
          </div>
        </div>
      </section>

      {/* Mapped modules */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-xl font-bold text-rx-ink mb-4">
          Connected RxLogix modules for {domain.name}
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mappedModules.map((mod) => (
            <li key={mod.id}>
              <Link
                to={mod.path}
                className="block h-full rounded-xl border border-rx-line bg-white p-4 hover:border-rx-orange-border transition-colors"
              >
                <span className="block font-mono text-xs text-rx-muted">{mod.id}</span>
                <span className="mt-1 block font-display text-base font-bold text-rx-ink">{mod.name}</span>
                <span className="mt-1 block text-xs text-rx-body">{mod.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
