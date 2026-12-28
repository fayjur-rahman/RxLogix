import { ChevronRight } from 'lucide-react';
import { Link } from './Router';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" data-req-id="NAV-04" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-rx-muted">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />}
              {isLast || !item.to ? (
                <span aria-current="page" className="font-semibold text-rx-ink">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="hover:text-rx-orange hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
