import { ArrowDown, ArrowUp, RefreshCw, Search, X } from 'lucide-react';
import { hasActiveFilters } from '@/src/services/serviceListingService';
import type {
  ServiceEnvironment,
  ServiceFilterState,
  ServiceSortField,
  ServiceStatus,
} from '@/src/types/service';

interface ServiceFiltersProps {
  filters: ServiceFilterState;
  totalCount: number;
  filteredCount: number;
  isLoading: boolean;
  onChange: (next: Partial<ServiceFilterState>) => void;
  onClear: () => void;
  onRefresh: () => void;
}

export function ServiceFilters({
  filters,
  totalCount,
  filteredCount,
  isLoading,
  onChange,
  onClear,
  onRefresh,
}: ServiceFiltersProps) {
  const filtersActive = hasActiveFilters(filters);

  const handleSortFieldChange = (value: string) => {
    const field = value as ServiceSortField;
    onChange({ sortField: field });
  };

  const toggleSortDirection = () => {
    onChange({ sortDirection: filters.sortDirection === 'asc' ? 'desc' : 'asc' });
  };

  return (
    <div className="space-y-3 rounded-lg border border-[#1E293B] bg-[#0F1623] p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        {/* Search by service name or base URL */}
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <label htmlFor="service-search-input" className="sr-only">
            Search services by name or base URL
          </label>
          <input
            id="service-search-input"
            type="search"
            value={filters.searchQuery}
            onChange={(event) => onChange({ searchQuery: event.target.value })}
            placeholder="Search by service name or base URL..."
            className="h-9 w-full rounded-md border border-[#1E293B] bg-[#090D16] pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Filter and sort controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div>
            <label htmlFor="environment-filter" className="sr-only">
              Filter by environment
            </label>
            <select
              id="environment-filter"
              value={filters.environment}
              onChange={(event) =>
                onChange({ environment: event.target.value as ServiceEnvironment | 'ALL' })
              }
              className="h-9 rounded-md border border-[#1E293B] bg-[#090D16] px-3 text-xs font-medium text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All environments</option>
              <option value="PRODUCTION">Production</option>
              <option value="STAGING">Staging</option>
              <option value="DEVELOPMENT">Development</option>
            </select>
          </div>

          <div>
            <label htmlFor="status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="status-filter"
              value={filters.status}
              onChange={(event) =>
                onChange({ status: event.target.value as ServiceStatus | 'ALL' })
              }
              className="h-9 rounded-md border border-[#1E293B] bg-[#090D16] px-3 text-xs font-medium text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All statuses</option>
              <option value="HEALTHY">Healthy</option>
              <option value="DEGRADED">Degraded</option>
              <option value="UNHEALTHY">Unhealthy</option>
              <option value="UNKNOWN">Unknown</option>
            </select>
          </div>

          <div className="flex items-center">
            <label htmlFor="sort-field-select" className="sr-only">
              Sort services by
            </label>
            <select
              id="sort-field-select"
              value={filters.sortField}
              onChange={(event) => handleSortFieldChange(event.target.value)}
              className="h-9 rounded-l-md border border-[#1E293B] bg-[#090D16] px-3 text-xs font-medium text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="createdAt">Sort: Created date</option>
              <option value="name">Sort: Service name</option>
            </select>
            <button
              type="button"
              onClick={toggleSortDirection}
              title={
                filters.sortDirection === 'asc'
                  ? 'Ascending order (click for descending)'
                  : 'Descending order (click for ascending)'
              }
              aria-label={`Sort direction: ${
                filters.sortDirection === 'asc' ? 'ascending' : 'descending'
              }. Toggle direction.`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-r-md border border-l-0 border-[#1E293B] bg-[#090D16] text-slate-300 transition-colors hover:bg-[#141D2E] hover:text-slate-100"
            >
              {filters.sortDirection === 'asc' ? (
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#1E293B] bg-[#090D16] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-[#141D2E] hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin text-blue-400' : 'text-slate-400'}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Results summary & clear filters */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E293B]/80 pt-3 text-xs text-slate-400">
        <span>
          Showing{' '}
          <span className="font-mono font-medium text-slate-200 tabular-nums">
            {filteredCount}
          </span>{' '}
          of{' '}
          <span className="font-mono font-medium text-slate-200 tabular-nums">
            {totalCount}
          </span>{' '}
          {totalCount === 1 ? 'service' : 'services'}
        </span>

        {filtersActive ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
