import { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ServiceFilters } from '@/src/components/services/ServiceFilters';
import { ServiceTable } from '@/src/components/services/ServiceTable';
import { useServices } from '@/src/context/ServiceContext';
import { filterAndSortServices } from '@/src/services/serviceListingService';
import type {
  ServiceFilterState,
  ServiceSortField,
  ServiceStatus,
} from '@/src/types/service';

const VALID_STATUS_PARAMS: ServiceStatus[] = [
  'HEALTHY',
  'DEGRADED',
  'UNHEALTHY',
  'UNKNOWN',
];

function parseInitialStatus(param: string | null): ServiceStatus | 'ALL' {
  if (param && VALID_STATUS_PARAMS.includes(param as ServiceStatus)) {
    return param as ServiceStatus;
  }
  return 'ALL';
}

export function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { services, isLoading, error, refreshServices } = useServices();

  const [filters, setFilters] = useState<ServiceFilterState>(() => ({
    searchQuery: '',
    environment: 'ALL',
    status: parseInitialStatus(searchParams.get('status')),
    sortField: 'createdAt',
    sortDirection: 'desc',
  }));

  const handleFilterChange = (next: Partial<ServiceFilterState>) => {
    setFilters((prev) => {
      const updated = { ...prev, ...next };
      if (next.status !== undefined) {
        const nextParams = new URLSearchParams(searchParams);
        if (next.status === 'ALL') {
          nextParams.delete('status');
        } else {
          nextParams.set('status', next.status);
        }
        setSearchParams(nextParams, { replace: true });
      }
      return updated;
    });
  };

  const handleClearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: '',
      environment: 'ALL',
      status: 'ALL',
    }));
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('status');
    setSearchParams(nextParams, { replace: true });
  };

  const handleColumnSort = (field: ServiceSortField) => {
    setFilters((prev) => {
      if (prev.sortField === field) {
        return {
          ...prev,
          sortDirection: prev.sortDirection === 'asc' ? 'desc' : 'asc',
        };
      }
      return {
        ...prev,
        sortField: field,
        sortDirection: field === 'name' ? 'asc' : 'desc',
      };
    });
  };

  const visibleServices = useMemo(
    () => filterAndSortServices(services, filters),
    [services, filters]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
          Services
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Browse, search, filter, and inspect registered application services across all environments.
        </p>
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

      <ServiceFilters
        filters={filters}
        totalCount={services.length}
        filteredCount={visibleServices.length}
        isLoading={isLoading}
        onChange={handleFilterChange}
        onClear={handleClearFilters}
        onRefresh={() => refreshServices({ silent: false })}
      />

      <ServiceTable
        services={visibleServices}
        totalCount={services.length}
        isLoading={isLoading}
        sortField={filters.sortField}
        sortDirection={filters.sortDirection}
        onSort={handleColumnSort}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}
