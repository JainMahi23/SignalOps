import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronRight,
  SearchX,
  ServerOff,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '@/src/components/common/EmptyState';
import { EnvironmentLabel } from '@/src/components/common/EnvironmentLabel';
import { StatusBadge } from '@/src/components/common/StatusBadge';
import type { Service, ServiceSortField, SortDirection } from '@/src/types/service';
import { formatShortDate } from '@/src/utils/formatters';

interface ServiceTableProps {
  services: Service[];
  totalCount: number;
  isLoading: boolean;
  sortField: ServiceSortField;
  sortDirection: SortDirection;
  onSort: (field: ServiceSortField) => void;
  onClearFilters: () => void;
}

function SortIcon({
  field,
  activeField,
  direction,
}: {
  field: ServiceSortField;
  activeField: ServiceSortField;
  direction: SortDirection;
}) {
  if (field !== activeField) {
    return <ArrowUpDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />;
  }
  return direction === 'asc' ? (
    <ArrowUp className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
  ) : (
    <ArrowDown className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
  );
}

export function ServiceTable({
  services,
  totalCount,
  isLoading,
  sortField,
  sortDirection,
  onSort,
  onClearFilters,
}: ServiceTableProps) {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div
        className="overflow-hidden rounded-lg border border-[#1E293B] bg-[#0F1623]"
        aria-busy="true"
        aria-label="Loading services table"
      >
        <div className="border-b border-[#1E293B] bg-[#0C121D] px-5 py-3">
          <div className="h-4 w-48 animate-pulse rounded bg-[#1E293B]" />
        </div>
        <div className="divide-y divide-[#1E293B]/80">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="h-4 w-36 animate-pulse rounded bg-[#1A2538]" />
              <div className="h-4 w-20 animate-pulse rounded bg-[#1A2538]" />
              <div className="hidden h-4 w-56 animate-pulse rounded bg-[#1A2538] md:block" />
              <div className="hidden h-4 w-28 animate-pulse rounded bg-[#1A2538] sm:block" />
              <div className="h-5 w-20 animate-pulse rounded bg-[#1A2538]" />
              <div className="h-4 w-24 animate-pulse rounded bg-[#1A2538]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <EmptyState
        icon={ServerOff}
        title="No services registered yet"
        description="The shared service catalog is empty. When services are added through Member 1's Service Registration workflow, they will appear in this table automatically."
      />
    );
  }

  if (services.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No matching services"
        description="No registered services match your current search query or selected filters. Try broadening your criteria or clearing active filters."
        action={
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md border border-[#334155] bg-[#141D2E] px-4 text-xs font-medium text-slate-100 transition-colors hover:bg-[#1B263B]"
          >
            Clear filters
          </button>
        }
      />
    );
  }

  const ariaSort = (field: ServiceSortField): 'ascending' | 'descending' | 'none' => {
    if (sortField !== field) {
      return 'none';
    }
    return sortDirection === 'asc' ? 'ascending' : 'descending';
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[#1E293B] bg-[#0F1623]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#1E293B] bg-[#0C121D] text-xs font-medium text-slate-400">
              <th scope="col" className="px-5 py-3" aria-sort={ariaSort('name')}>
                <button
                  type="button"
                  onClick={() => onSort('name')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-slate-300 transition-colors hover:text-slate-100"
                >
                  <span>Service Name</span>
                  <SortIcon
                    field="name"
                    activeField={sortField}
                    direction={sortDirection}
                  />
                </button>
              </th>
              <th scope="col" className="px-4 py-3 whitespace-nowrap">
                Environment
              </th>
              <th scope="col" className="px-4 py-3 whitespace-nowrap">
                Base URL
              </th>
              <th scope="col" className="px-4 py-3 whitespace-nowrap">
                Owner / Team
              </th>
              <th scope="col" className="px-4 py-3 whitespace-nowrap">
                Status
              </th>
              <th scope="col" className="px-4 py-3" aria-sort={ariaSort('createdAt')}>
                <button
                  type="button"
                  onClick={() => onSort('createdAt')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-slate-300 transition-colors hover:text-slate-100"
                >
                  <span>Created Date</span>
                  <SortIcon
                    field="createdAt"
                    activeField={sortField}
                    direction={sortDirection}
                  />
                </button>
              </th>
              <th scope="col" className="px-5 py-3 text-right whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B]/80">
            {services.map((service) => (
              <tr
                key={service.id}
                onClick={() => navigate(`/services/${encodeURIComponent(service.id)}`)}
                className="cursor-pointer transition-colors hover:bg-[#141D2E]"
              >
                <td className="px-5 py-3.5">
                  <div className="font-medium text-slate-100">{service.name}</div>
                </td>
                <td className="px-4 py-3.5">
                  <EnvironmentLabel environment={service.environment} />
                </td>
                <td className="max-w-[260px] truncate px-4 py-3.5 font-mono text-xs text-slate-400">
                  {service.baseUrl}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-300">
                  {service.owner}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={service.status} compact />
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-400 tabular-nums">
                  {formatShortDate(service.createdAt)}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-right">
                  <Link
                    to={`/services/${encodeURIComponent(service.id)}`}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#243249] bg-[#0B101B] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:bg-[#172235] hover:text-blue-200"
                  >
                    <span>View details</span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
