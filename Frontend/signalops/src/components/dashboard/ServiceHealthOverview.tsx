import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { EnvironmentLabel } from '@/src/components/common/EnvironmentLabel';
import { StatusBadge } from '@/src/components/common/StatusBadge';
import type { Service } from '@/src/types/service';

interface ServiceHealthOverviewProps {
  services: Service[];
}

export function ServiceHealthOverview({ services }: ServiceHealthOverviewProps) {
  const navigate = useNavigate();

  return (
    <section
      className="flex flex-col rounded-lg border border-[#1E293B] bg-[#0F1623]"
      aria-labelledby="service-health-overview-heading"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#1E293B] px-5 py-4">
        <div>
          <h2
            id="service-health-overview-heading"
            className="text-sm font-semibold text-slate-100"
          >
            Service health overview
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Current registry status across monitored environments
          </p>
        </div>

        <Link
          to="/services"
          className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#1E293B] bg-[#0C121D] text-xs font-medium text-slate-400">
              <th scope="col" className="px-5 py-2.5">
                Service
              </th>
              <th scope="col" className="px-4 py-2.5">
                Environment
              </th>
              <th scope="col" className="px-4 py-2.5">
                Status
              </th>
              <th scope="col" className="px-4 py-2.5">
                Base URL
              </th>
              <th scope="col" className="px-5 py-2.5">
                Owner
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
                <td className="px-5 py-3">
                  <Link
                    to={`/services/${encodeURIComponent(service.id)}`}
                    onClick={(event) => event.stopPropagation()}
                    className="font-medium text-slate-100 hover:text-blue-300 focus-visible:outline-none focus-visible:underline"
                  >
                    {service.name}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <EnvironmentLabel environment={service.environment} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={service.status} compact />
                </td>
                <td className="max-w-[260px] truncate px-4 py-3 font-mono text-xs text-slate-400">
                  {service.baseUrl}
                </td>
                <td className="whitespace-nowrap px-5 py-3 text-xs text-slate-300">
                  {service.owner}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
