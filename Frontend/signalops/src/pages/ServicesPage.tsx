import { useMemo, useState } from 'react';
import {
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useServices } from '@/src/context/ServicesContext';
import { formatRelativeTime } from '@/src/lib/formatters';
import type {
  Service,
  ServiceEnvironment,
  ServiceStatus,
} from '@/src/types/service';
import {
  SERVICE_ENVIRONMENT_OPTIONS,
  SERVICE_STATUS_LABELS,
} from '@/src/types/service';
import { Button } from '@/src/components/ui/Button';
import { Select } from '@/src/components/ui/Select';
import { EnvironmentLabel, StatusBadge } from '@/src/components/ui/StatusBadge';
import { ServiceDetailsModal } from '@/src/components/services/ServiceDetailsModal';

type EnvFilter = 'ALL' | ServiceEnvironment;
type StatusFilter = 'ALL' | ServiceStatus;

const ENV_FILTER_TABS: ReadonlyArray<{ value: EnvFilter; label: string }> = [
  { value: 'ALL', label: 'All' },
  ...SERVICE_ENVIRONMENT_OPTIONS,
];

const STATUS_OPTIONS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
  { value: 'ALL', label: 'All statuses' },
  { value: 'HEALTHY', label: SERVICE_STATUS_LABELS.HEALTHY },
  { value: 'DEGRADED', label: SERVICE_STATUS_LABELS.DEGRADED },
  { value: 'UNHEALTHY', label: SERVICE_STATUS_LABELS.UNHEALTHY },
  { value: 'UNKNOWN', label: SERVICE_STATUS_LABELS.UNKNOWN },
];

export function ServicesPage() {
  const {
    services,
    isLoading,
    isRefreshing,
    error,
    refreshServices,
    openAddModal,
    removeService,
    resetDemoData,
  } = useServices();

  const [searchQuery, setSearchQuery] = useState('');
  const [envFilter, setEnvFilter] = useState<EnvFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || envFilter !== 'ALL' || statusFilter !== 'ALL';

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      if (envFilter !== 'ALL' && svc.environment !== envFilter) return false;
      if (statusFilter !== 'ALL' && svc.status !== statusFilter) return false;
      if (!query) return true;
      return (
        svc.name.toLowerCase().includes(query) ||
        svc.owner.toLowerCase().includes(query) ||
        svc.baseUrl.toLowerCase().includes(query) ||
        svc.healthCheckEndpoint.toLowerCase().includes(query) ||
        (svc.description?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [services, searchQuery, envFilter, statusFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setEnvFilter('ALL');
    setStatusFilter('ALL');
  };

  const handleRefresh = async () => {
    await refreshServices();
    toast.success('Service catalog refreshed');
  };

  const handleResetDemo = async () => {
    setIsResetting(true);
    try {
      await resetDemoData();
      clearFilters();
      toast.success('Sample catalog restored', {
        description: 'Default mock services have been reloaded.',
      });
    } catch {
      toast.error('Reset failed', {
        description: 'Unable to restore sample services.',
      });
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F1F5F9]">
            Services
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] tabular-nums">
            {isLoading
              ? 'Loading registered services…'
              : `${services.length} ${
                  services.length === 1 ? 'service' : 'services'
                } registered in the catalog.`}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="secondary"
            size="md"
            onClick={handleRefresh}
            disabled={isLoading || isRefreshing}
            leftIcon={
              <RefreshCw
                className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
            }
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={openAddModal}
            leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
          >
            Add Service
          </Button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, owner, URL, or endpoint…"
            aria-label="Search services"
            className="w-full h-9 rounded-md border border-[#1E293B] bg-[#0B101B] pl-9 pr-8 text-sm text-[#E6ECF5] placeholder:text-[#4F607A] hover:border-[#2E3F58] focus-visible:border-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/25 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#E6ECF5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Environment Segmented Buttons */}
          <div
            role="group"
            aria-label="Filter by environment"
            className="inline-flex items-center rounded-md border border-[#1E293B] bg-[#0D121E] p-0.5"
          >
            {ENV_FILTER_TABS.map((tab) => {
              const active = envFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setEnvFilter(tab.value)}
                  className={`rounded px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B2A42] text-[#F1F5F9]'
                      : 'text-[#8496AF] hover:text-[#E6ECF5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Status Select */}
          <div className="w-[148px]">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter by status"
              className="h-9 text-xs"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-[#0B101B] text-[#E6ECF5]"
                >
                  {opt.label}
                </option>
              ))}
            </Select>
          </div>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 px-4 py-3 text-sm text-[#FCA5A5]"
        >
          <span>{error}</span>
          <Button variant="secondary" size="sm" onClick={handleRefresh}>
            Retry
          </Button>
        </div>
      )}

      {/* Services Table Container */}
      <div className="rounded-lg border border-[#1E293B] bg-[#111827]/75 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#0D121E]/80 text-xs font-medium text-[#7E92AD]">
                <th scope="col" className="px-5 py-3">
                  Service
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
                <th scope="col" className="px-4 py-3">
                  Environment
                </th>
                <th scope="col" className="px-4 py-3">
                  Health Endpoint
                </th>
                <th scope="col" className="px-4 py-3">
                  Owner
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Registered
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#192234]">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <tr key={idx} className="h-[58px]">
                    <td className="px-5 py-3">
                      <div className="h-3.5 w-36 rounded bg-[#1E293B] animate-pulse" />
                      <div className="mt-1.5 h-3 w-56 rounded bg-[#162033] animate-pulse" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-5 w-20 rounded bg-[#1E293B] animate-pulse" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-3.5 w-16 rounded bg-[#1E293B] animate-pulse" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-3.5 w-32 rounded bg-[#162033] animate-pulse" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-3.5 w-24 rounded bg-[#162033] animate-pulse" />
                    </td>
                    <td className="px-5 py-3">
                      <div className="ml-auto h-3.5 w-14 rounded bg-[#162033] animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <Server
                      className="mx-auto h-8 w-8 text-[#3E516C]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium text-[#E6ECF5]">
                      {hasActiveFilters
                        ? 'No services match your filters'
                        : 'No services registered yet'}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] max-w-sm mx-auto">
                      {hasActiveFilters
                        ? 'Try broadening your search query or clearing the environment and status filters.'
                        : 'Add your first service endpoint to begin tracking it in the SIGNALOPS catalog.'}
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2.5">
                      {hasActiveFilters ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={clearFilters}
                        >
                          Clear filters
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={openAddModal}
                          leftIcon={
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          }
                        >
                          Add First Service
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredServices.map((svc) => (
                  <tr
                    key={svc.id}
                    onClick={() => setSelectedService(svc)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedService(svc);
                      }
                    }}
                    className="group hover:bg-[#162033]/70 focus-visible:bg-[#162033]/70 focus-visible:outline-none transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5 max-w-[300px]">
                      <div className="text-sm font-medium text-[#F1F5F9] group-hover:text-white truncate">
                        {svc.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#64748B] truncate">
                        {svc.description || svc.baseUrl}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={svc.status} />
                    </td>
                    <td className="px-4 py-3.5">
                      <EnvironmentLabel environment={svc.environment} />
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs text-[#93C5FD] whitespace-nowrap">
                        {svc.healthCheckEndpoint}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#CBD5E1] whitespace-nowrap">
                      {svc.owner}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums text-[#7E92AD] whitespace-nowrap">
                      {formatRelativeTime(svc.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#1E293B] bg-[#0D121E]/60 px-5 py-3 text-xs text-[#64748B]">
          <span className="tabular-nums">
            {isLoading
              ? 'Loading catalog…'
              : `Showing ${filteredServices.length} of ${services.length} ${
                  services.length === 1 ? 'service' : 'services'
                }`}
          </span>

          <button
            type="button"
            onClick={handleResetDemo}
            disabled={isResetting || isLoading}
            className="inline-flex items-center gap-1.5 text-[#7E92AD] hover:text-[#E6ECF5] transition-colors disabled:opacity-50 cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw
              className={`h-3 w-3 ${isResetting ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Reset sample data</span>
          </button>
        </div>
      </div>

      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onDelete={removeService}
      />
    </div>
  );
}
