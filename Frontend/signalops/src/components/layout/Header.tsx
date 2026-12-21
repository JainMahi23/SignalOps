import { ChevronRight, Menu, RefreshCw } from 'lucide-react';
import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useServices } from '@/src/context/ServiceContext';
import { SIDEBAR_NAV_ITEMS } from '@/src/components/layout/Sidebar';

interface HeaderProps {
  onOpenMenu: () => void;
}

interface Crumb {
  label: string;
  to?: string;
}

function useBreadcrumbs(): Crumb[] {
  const location = useLocation();
  const { getServiceById } = useServices();
  const { pathname } = location;

  if (pathname === '/') {
    return [{ label: 'Workspace' }, { label: 'Overview' }];
  }

  if (pathname === '/services') {
    return [{ label: 'Workspace', to: '/' }, { label: 'Services' }];
  }

  if (pathname.startsWith('/services/')) {
    const serviceId = decodeURIComponent(pathname.replace('/services/', '').split('/')[0] || '');
    const service = getServiceById(serviceId);
    return [
      { label: 'Services', to: '/services' },
      { label: service ? service.name : 'Service Details' },
    ];
  }

  const match = SIDEBAR_NAV_ITEMS.find((item) => item.path === pathname);
  return [{ label: 'Workspace', to: '/' }, { label: match ? match.label : 'Page' }];
}

export function Header({ onOpenMenu }: HeaderProps) {
  const breadcrumbs = useBreadcrumbs();
  const { isLoading, refreshServices } = useServices();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-[#1E293B] bg-[#090D16]/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#1E293B] bg-[#0F1623] text-slate-300 hover:bg-[#141D2E] hover:text-slate-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <Fragment key={`${crumb.label}-${index}`}>
                {index > 0 ? (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-600"
                    aria-hidden="true"
                  />
                ) : null}
                {crumb.to && !isLast ? (
                  <Link
                    to={crumb.to}
                    className="whitespace-nowrap text-slate-400 transition-colors hover:text-slate-200"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    className={`truncate ${
                      isLast ? 'font-medium text-slate-100' : 'text-slate-400'
                    }`}
                  >
                    {crumb.label}
                  </span>
                )}
              </Fragment>
            );
          })}
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={() => refreshServices({ silent: false })}
          disabled={isLoading}
          className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#1E293B] bg-[#0F1623] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-[#334155] hover:bg-[#141D2E] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin text-blue-400' : 'text-slate-400'}`}
            aria-hidden="true"
          />
          <span>Refresh</span>
        </button>
      </div>
    </header>
  );
}
