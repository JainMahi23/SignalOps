import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  deleteService,
  getServices,
  registerService,
  resetMockServices,
} from '@/src/services/serviceRegistrationService';
import type { CreateServicePayload, Service } from '@/src/types/service';

interface ServicesContextValue {
  services: Service[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  isAddModalOpen: boolean;
  openAddModal: () => void;
  closeAddModal: () => void;
  refreshServices: () => Promise<void>;
  addService: (payload: CreateServicePayload) => Promise<Service>;
  removeService: (id: string) => Promise<void>;
  resetDemoData: () => Promise<void>;
  isServiceNameTaken: (name: string) => boolean;
}

const ServicesContext = createContext<ServicesContextValue | undefined>(undefined);

export function ServicesProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  const loadServices = useCallback(async (isInitial: boolean) => {
    if (isInitial) {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }
    setError(null);

    try {
      const data = await getServices();
      setServices(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load registered services.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadServices(true);
  }, [loadServices]);

  const refreshServices = useCallback(async () => {
    await loadServices(false);
  }, [loadServices]);

  const addService = useCallback(async (payload: CreateServicePayload) => {
    const created = await registerService(payload);
    setServices((prev) => [created, ...prev]);
    return created;
  }, []);

  const removeService = useCallback(async (id: string) => {
    await deleteService(id);
    setServices((prev) => prev.filter((svc) => svc.id !== id));
  }, []);

  const resetDemoData = useCallback(async () => {
    setIsRefreshing(true);
    setError(null);
    try {
      const seeded = await resetMockServices();
      setServices(seeded);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to restore sample services.'
      );
      throw err;
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const isServiceNameTaken = useCallback(
    (name: string) => {
      const target = name.trim().toLowerCase();
      if (!target) return false;
      return services.some((svc) => svc.name.trim().toLowerCase() === target);
    },
    [services]
  );

  const openAddModal = useCallback(() => setIsAddModalOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddModalOpen(false), []);

  const value = useMemo<ServicesContextValue>(
    () => ({
      services,
      isLoading,
      isRefreshing,
      error,
      isAddModalOpen,
      openAddModal,
      closeAddModal,
      refreshServices,
      addService,
      removeService,
      resetDemoData,
      isServiceNameTaken,
    }),
    [
      services,
      isLoading,
      isRefreshing,
      error,
      isAddModalOpen,
      openAddModal,
      closeAddModal,
      refreshServices,
      addService,
      removeService,
      resetDemoData,
      isServiceNameTaken,
    ]
  );

  return (
    <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>
  );
}

export function useServices(): ServicesContextValue {
  const ctx = useContext(ServicesContext);
  if (!ctx) {
    throw new Error('useServices must be used inside a ServicesProvider.');
  }
  return ctx;
}
