import { API_BASE_URL, apiClient } from '@/src/services/apiClient';
import type { Service, ServiceFilterState } from '@/src/types/service';

/**
 * Applies search (name or baseUrl), environment filter, status filter,
 * and sorting (name or createdAt) to the shared service array.
 */
export function filterAndSortServices(
  services: Service[],
  filters: ServiceFilterState
): Service[] {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  const filtered = services.filter((service) => {
    if (filters.environment !== 'ALL' && service.environment !== filters.environment) {
      return false;
    }

    if (filters.status !== 'ALL' && service.status !== filters.status) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const nameMatch = service.name.toLowerCase().includes(normalizedQuery);
      const urlMatch = service.baseUrl.toLowerCase().includes(normalizedQuery);
      if (!nameMatch && !urlMatch) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;

    if (filters.sortField === 'name') {
      comparison = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    } else if (filters.sortField === 'createdAt') {
      const aTime = Date.parse(a.createdAt) || 0;
      const bTime = Date.parse(b.createdAt) || 0;
      comparison = aTime - bTime;
    }

    return filters.sortDirection === 'asc' ? comparison : -comparison;
  });

  return sorted;
}

/**
 * Checks whether any non-default search or filter criteria are active.
 */
export function hasActiveFilters(filters: ServiceFilterState): boolean {
  return (
    filters.searchQuery.trim().length > 0 ||
    filters.environment !== 'ALL' ||
    filters.status !== 'ALL'
  );
}

/**
 * Future Sprint API contract stubs for Spring Boot service listing integration.
 * Not invoked during Sprint 1.
 */
export async function fetchServicesFromApi(): Promise<Service[]> {
  const response = await apiClient.get<Service[]>('/services');
  return response.data;
}

export async function fetchServiceByIdFromApi(serviceId: string): Promise<Service> {
  const response = await apiClient.get<Service>(`/services/${encodeURIComponent(serviceId)}`);
  return response.data;
}

export const SERVICES_API_ENDPOINT = `${API_BASE_URL}/services`;
