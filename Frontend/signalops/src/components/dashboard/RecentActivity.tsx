import { FilePlus2, History, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ActivityEvent } from '@/src/types/service';
import { formatDateTime, formatRelativeTime } from '@/src/utils/formatters';

interface RecentActivityProps {
  events: ActivityEvent[];
}

export function RecentActivity({ events }: RecentActivityProps) {
  return (
    <section
      className="flex h-full flex-col rounded-lg border border-[#1E293B] bg-[#0F1623] p-5"
      aria-labelledby="recent-activity-heading"
    >
      <div>
        <h2 id="recent-activity-heading" className="text-sm font-semibold text-slate-100">
          Recent activity
        </h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Derived from service registration and update timestamps
        </p>
      </div>

      {events.length === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center py-6 text-center">
          <History className="mb-2 h-5 w-5 text-slate-500" aria-hidden="true" />
          <p className="text-xs text-slate-400">No service activity recorded yet.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#1E293B]/80">
          {events.map((event) => {
            const Icon = event.type === 'REGISTERED' ? FilePlus2 : RefreshCcw;
            return (
              <li key={event.id} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#1E293B] bg-[#0B101B] text-slate-400">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      to={`/services/${encodeURIComponent(event.serviceId)}`}
                      className="truncate text-[13px] font-medium text-slate-100 transition-colors hover:text-blue-300"
                    >
                      {event.serviceName}
                    </Link>
                    <time
                      dateTime={event.timestamp}
                      title={formatDateTime(event.timestamp)}
                      className="shrink-0 whitespace-nowrap font-mono text-[11px] text-slate-400 tabular-nums"
                    >
                      {formatRelativeTime(event.timestamp)}
                    </time>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {event.type === 'REGISTERED' ? 'Registered' : 'Updated'}
                    <span aria-hidden="true"> · </span>
                    <span>{event.message}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
