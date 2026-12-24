import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useServices } from '@/src/context/ServicesContext';
import { formatRelativeTime } from '@/src/lib/formatters';
import type { Service, ServiceEnvironment } from '@/src/types/service';
import { SERVICE_ENVIRONMENT_LABELS } from '@/src/types/service';
import { Button } from '@/src/components/ui/Button';
import { EnvironmentLabel, StatusBadge } from '@/src/components/ui/StatusBadge';
import { ServiceDetailsModal } from '@/src/components/services/ServiceDetailsModal';

const ENV_ORDER: ServiceEnvironment[] = ['PRODUCTION', 'STAGING', 'DEVELOPMENT'];

const ENV_BAR_COLORS: Record<ServiceEnvironment, string> = {
  PRODUCTION: 'bg-[#3B82F6]',
  STAGING: 'bg-[#60A5FA]/70',
  DEVELOPMENT: 'bg-[#64748B]',
};

export function OverviewPage() {
  const { services, isLoading, openAddModal, removeService } = useServices();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const stats = useMemo(() => {
    const total = services.length;
    const healthy = services.filter((s) => s.status === 'HEALTHY').length;
    const degraded = services.filter((s) => s.status === 'DEGRADED').length;
    const unhealthy = services.filter((s) => s.status === 'UNHEALTHY').length;
    const unknown = services.filter((s) => s.status === 'UNKNOWN').length;
    const byEnv: Record<ServiceEnvironment, number> = {
      PRODUCTION: 0,
      STAGING: 0,
      DEVELOPMENT: 0,
    };
    for (const svc of services) {
      byEnv[svc.environment] += 1;
    }
    return { total, healthy, degraded, unhealthy, unknown, byEnv };
  }, [services]);

  const recentServices = useMemo(() => services.slice(0, 6), [services]);

  const healthyPct =
    stats.total > 0 ? Math.round((stats.healthy / stats.total) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F1F5F9]">
            Overview
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Monitor fleet health, track environment coverage, and register new services.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/services"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#243247] bg-[#111827] px-4 text-sm font-medium text-[#E6ECF5] hover:bg-[#172235] hover:border-[#334663] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Registry</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 4-column hairline KPI strip */}
      <section
        aria-label="Service fleet summary"
        className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#1E293B] rounded-lg border border-[#1E293B] bg-[#111827]/75"
      >
        <div className="p-5">
          <div className="text-xs font-medium text-[#94A3B8]">Total Services</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F1F5F9]">
            {isLoading ? '—' : stats.total}
          </div>
          <div className="mt-1 text-xs text-[#64748B]">
            Across {ENV_ORDER.length} environments
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-[#94A3B8]">Healthy</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#4ADE80]">
            {isLoading ? '—' : stats.healthy}
          </div>
          <div className="mt-1 text-xs text-[#64748B] tabular-nums">
            {isLoading ? 'Loading…' : `${healthyPct}% of catalog`}
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-[#94A3B8]">
            Attention Required
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#FBBF24]">
            {isLoading ? '—' : stats.degraded + stats.unhealthy}
          </div>
          <div className="mt-1 text-xs text-[#64748B] tabular-nums">
            {isLoading
              ? 'Loading…'
              : `${stats.degraded} degraded · ${stats.unhealthy} unhealthy`}
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-medium text-[#94A3B8]">Unknown Status</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#CBD5E1]">
            {isLoading ? '—' : stats.unknown}
          </div>
          <div className="mt-1 text-xs text-[#64748B]">
            Awaiting health probe
          </div>
        </div>
      </section>

      {/* Main 2-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Recently Registered Services */}
        <section className="lg:col-span-2 rounded-lg border border-[#1E293B] bg-[#111827]/75 overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-[#1E293B] px-5 py-3.5">
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Recently Registered Services
            </h2>
            <Link
              to="/services"
              className="text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0"
            >
              View all
            </Link>
          </div>

          {isLoading ? (
            <div className="divide-y divide-[#192234]">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="space-y-2">
                    <div className="h-3.5 w-36 rounded bg-[#1E293B] animate-pulse" />
                    <div className="h-3 w-52 rounded bg-[#162033] animate-pulse" />
                  </div>
                  <div className="h-5 w-20 rounded bg-[#1E293B] animate-pulse" />
                </div>
              ))}
            </div>
          ) : recentServices.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-[#E6ECF5]">
                No services registered yet
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Register your first service to start organizing your catalog.
              </p>
              <div className="mt-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={openAddModal}
                  leftIcon={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Add Service
                </Button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#192234]">
              {recentServices.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-[#162033]/70 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-sm font-medium text-[#F1F5F9] truncate">
                          {svc.name}
                        </span>
                        <span className="text-[#334155] shrink-0" aria-hidden="true">
                          ·
                        </span>
                        <EnvironmentLabel environment={svc.environment} />
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#64748B] truncate">
                        <span className="truncate">{svc.owner}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#7E92AD] truncate">
                          {svc.healthCheckEndpoint}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline font-mono text-xs tabular-nums text-[#64748B]">
                        {formatRelativeTime(svc.createdAt)}
                      </span>
                      <StatusBadge status={svc.status} />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Environment Breakdown */}
        <section className="rounded-lg border border-[#1E293B] bg-[#111827]/75 overflow-hidden">
          <div className="border-b border-[#1E293B] px-5 py-3.5">
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Environment Distribution
            </h2>
          </div>

          <div className="p-5 space-y-5">
            {ENV_ORDER.map((env) => {
              const count = stats.byEnv[env];
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              return (
                <div key={env}>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-[#CBD5E1]">
                      {SERVICE_ENVIRONMENT_LABELS[env]}
                    </span>
                    <span className="font-mono tabular-nums text-[#94A3B8]">
                      {isLoading ? '—' : `${count} (${pct}%)`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#1A2538] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${ENV_BAR_COLORS[env]}`}
                      style={{ width: `${isLoading ? 0 : pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="pt-4 border-t border-[#192234] flex items-center justify-between gap-2">
              <span className="text-xs text-[#64748B]">Onboard a new node</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={openAddModal}
                leftIcon={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Add Service
              </Button>
            </div>
          </div>
        </section>
      </div>

      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onDelete={removeService}
      />
    </div>
  );
}
