import { useMemo } from 'react';
import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  HelpCircle,
  ServerOff,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/src/components/common/EmptyState';
import { RecentActivity } from '@/src/components/dashboard/RecentActivity';
import { ServiceHealthOverview } from '@/src/components/dashboard/ServiceHealthOverview';
import { ServiceStatusChart } from '@/src/components/dashboard/ServiceStatusChart';
import { SummaryCard } from '@/src/components/dashboard/SummaryCard';
import { TelemetryPlaceholders } from '@/src/components/dashboard/TelemetryPlaceholders';
import { useServices } from '@/src/context/ServiceContext';
import {
  buildStatusChartData,
  computeDashboardSummary,
  deriveRecentActivity,
} from '@/src/services/dashboardService';
import { formatDateTime } from '@/src/utils/formatters';

function OverviewSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-[116px] rounded-lg border border-[#1E293B] bg-[#0F1623]"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-[300px] rounded-lg border border-[#1E293B] bg-[#0F1623] lg:col-span-7" />
        <div className="h-[300px] rounded-lg border border-[#1E293B] bg-[#0F1623] lg:col-span-5" />
      </div>
      <div className="h-[260px] rounded-lg border border-[#1E293B] bg-[#0F1623]" />
    </div>
  );
}

export function Overview() {
  const { services, isLoading, error, lastSyncedAt } = useServices();

  const summary = useMemo(() => computeDashboardSummary(services), [services]);
  const chartData = useMemo(() => buildStatusChartData(services), [services]);
  const activity = useMemo(() => deriveRecentActivity(services, 6), [services]);

  const percentage = (count: number) =>
    summary.total === 0 ? '0%' : `${Math.round((count / summary.total) * 100)}%`;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
            Overview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monitor service health across production, staging, and development registries.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>
            Last synced{' '}
            <span className="font-mono text-slate-300 tabular-nums">
              {formatDateTime(lastSyncedAt)}
            </span>
          </span>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {isLoading ? (
        <OverviewSkeleton />
      ) : services.length === 0 ? (
        <div className="space-y-6">
          <EmptyState
            icon={ServerOff}
            title="No services registered"
            description="Your SIGNALOPS registry is currently empty. Once services are registered via the Service Registration module, health summary counts, status charts, and activity will appear automatically."
            action={
              <Link
                to="/services"
                className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Open Service Listing
              </Link>
            }
          />
          <TelemetryPlaceholders />
        </div>
      ) : (
        <>
          {/* Summary cards — Total, Healthy, Degraded, Unhealthy, Unknown */}
          <section
            aria-label="Service health summary"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            <SummaryCard
              label="Total Services"
              value={summary.total}
              detail={`${summary.byEnvironment.PRODUCTION} prod · ${summary.byEnvironment.STAGING} staging · ${summary.byEnvironment.DEVELOPMENT} dev`}
              icon={Boxes}
              tone="default"
              to="/services"
            />
            <SummaryCard
              label="Healthy"
              value={summary.healthy}
              detail={`${percentage(summary.healthy)} of registered fleet`}
              icon={CheckCircle2}
              tone="healthy"
              to="/services?status=HEALTHY"
            />
            <SummaryCard
              label="Degraded"
              value={summary.degraded}
              detail={`${percentage(summary.degraded)} experiencing issues`}
              icon={AlertTriangle}
              tone="degraded"
              to="/services?status=DEGRADED"
            />
            <SummaryCard
              label="Unhealthy"
              value={summary.unhealthy}
              detail={`${percentage(summary.unhealthy)} failing checks`}
              icon={XCircle}
              tone="unhealthy"
              to="/services?status=UNHEALTHY"
            />
            <SummaryCard
              label="Unknown"
              value={summary.unknown}
              detail={`${percentage(summary.unknown)} awaiting report`}
              icon={HelpCircle}
              tone="unknown"
              to="/services?status=UNKNOWN"
            />
          </section>

          {/* Status distribution chart + Recent activity */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ServiceStatusChart data={chartData} total={summary.total} />
            </div>
            <div className="lg:col-span-5">
              <RecentActivity events={activity} />
            </div>
          </div>

          {/* Service Health Overview table */}
          <ServiceHealthOverview services={services} />

          {/* Clearly marked unavailable telemetry placeholders */}
          <TelemetryPlaceholders />
        </>
      )}
    </div>
  );
}
