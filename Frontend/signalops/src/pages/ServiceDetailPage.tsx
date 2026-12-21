import { SearchX } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ServiceDetails } from '@/src/components/services/ServiceDetails';
import { useServices } from '@/src/context/ServiceContext';

export function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { getServiceById } = useServices();

  const decodedId = serviceId ? decodeURIComponent(serviceId) : '';
  const service = decodedId ? getServiceById(decodedId) : undefined;

  if (!service) {
    return (
      <div className="space-y-6">
        <EmptyState
          icon={SearchX}
          title="Service not found"
          description="We could not locate a registered service matching this identifier. It may have been removed or the link may be outdated."
          action={
            <Link
              to="/services"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500"
            >
              Back to Services
            </Link>
          }
        />
      </div>
    );
  }

  return <ServiceDetails service={service} />;
}
