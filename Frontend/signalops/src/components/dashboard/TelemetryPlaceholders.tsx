import { Clock, TrendingUp, AlertOctagon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TelemetryPanelSpec {
  id: string;
  title: string;
  description: string;
  unit: string;
  plannedFor: string;
  icon: LucideIcon;
}

const TELEMETRY_PANELS: TelemetryPanelSpec[] = [
  {
    id: 'request-throughput',
    title: 'Request throughput',
    description:
      'Live requests per second aggregated by service and environment will appear once metric ingestion is enabled.',
    unit: 'req/s',
    plannedFor: 'Future sprint',
    icon: TrendingUp,
  },
  {
    id: 'error-rate',
    title: 'Error rate',
    description:
      'HTTP 4xx/5xx error ratios and fault spikes across monitored endpoints are not yet connected to a telemetry backend.',
    unit: '%',
    plannedFor: 'Future sprint',
    icon: AlertOctagon,
  },
  {
    id: 'response-latency',
    title: 'Response latency',
    description:
      'Percentile latency distributions (p50, p95, p99) will render here when distributed tracing and prober telemetry arrive.',
    unit: 'ms',
    plannedFor: 'Future sprint',
    icon: Clock,
  },
];

/**
 * Explicit unavailable placeholders for telemetry panels.
 * Strictly avoids showing mock data as real production telemetry.
 */
export function TelemetryPlaceholders() {
  return (
    <section aria-labelledby="telemetry-placeholders-heading">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="telemetry-placeholders-heading"
          className="text-sm font-semibold text-slate-100"
        >
          Runtime telemetry
        </h2>
        <span className="text-xs text-slate-400">
          Unavailable in Sprint 1 · Planned for future sprints
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {TELEMETRY_PANELS.map((panel) => {
          const Icon = panel.icon;
          return (
            <div
              key={panel.id}
              className="flex flex-col justify-between rounded-lg border border-dashed border-[#243249] bg-[#0B101B] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-slate-200">
                    {panel.title}
                  </span>
                  <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-medium text-slate-500 tabular-nums">
                    —
                  </span>
                  <span className="font-mono text-xs text-slate-500">{panel.unit}</span>
                </div>
              </div>

              <div className="mt-4 border-t border-[#1E293B]/80 pt-3">
                <p className="text-xs leading-relaxed text-slate-400">
                  {panel.description}
                </p>
                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  Telemetry unavailable · {panel.plannedFor}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
