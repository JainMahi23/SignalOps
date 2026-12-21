import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import type { StatusChartDatum } from '@/src/types/service';

interface ServiceStatusChartProps {
  data: StatusChartDatum[];
  total: number;
}

type ChartView = 'donut' | 'bar';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: StatusChartDatum }>;
}

function StatusTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }
  const item = payload[0].payload;
  return (
    <div className="rounded-md border border-[#334155] bg-[#0B101B] px-3 py-2 text-xs shadow-lg">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-sm"
          style={{ backgroundColor: item.color }}
          aria-hidden="true"
        />
        <span className="font-medium text-slate-100">{item.label}</span>
      </div>
      <div className="mt-1 font-mono text-slate-300 tabular-nums">
        {item.count} {item.count === 1 ? 'service' : 'services'} · {item.percentage}%
      </div>
    </div>
  );
}

export function ServiceStatusChart({ data, total }: ServiceStatusChartProps) {
  const [view, setView] = useState<ChartView>('donut');
  const activeSlices = data.filter((item) => item.count > 0);

  return (
    <section
      className="flex h-full flex-col rounded-lg border border-[#1E293B] bg-[#0F1623] p-5"
      aria-labelledby="status-distribution-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="status-distribution-heading"
            className="text-sm font-semibold text-slate-100"
          >
            Service status distribution
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Live breakdown across all registered services
          </p>
        </div>

        <div
          className="flex items-center gap-1 rounded-md border border-[#1E293B] bg-[#090D16] p-0.5"
          role="group"
          aria-label="Chart visualization mode"
        >
          <button
            type="button"
            onClick={() => setView('donut')}
            aria-pressed={view === 'donut'}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              view === 'donut'
                ? 'bg-[#172235] text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PieChartIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Donut</span>
          </button>
          <button
            type="button"
            onClick={() => setView('bar')}
            aria-pressed={view === 'bar'}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              view === 'bar'
                ? 'bg-[#172235] text-slate-100'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bar</span>
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="relative h-52 w-full sm:w-56 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            {view === 'donut' ? (
              <PieChart>
                <Pie
                  data={activeSlices}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={activeSlices.length > 1 ? 3 : 0}
                  stroke="#0F1623"
                  strokeWidth={2}
                >
                  {activeSlices.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<StatusTooltip />} />
              </PieChart>
            ) : (
              <BarChart
                data={data}
                margin={{ top: 10, right: 8, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#1E293B"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={{ stroke: '#1E293B' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<StatusTooltip />} cursor={{ fill: 'rgba(148,163,184,0.06)' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={36}>
                  {data.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>

          {view === 'donut' ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-semibold text-slate-100 tabular-nums">
                {total}
              </span>
              <span className="text-[11px] text-slate-400">
                {total === 1 ? 'service' : 'services'}
              </span>
            </div>
          ) : null}
        </div>

        {/* Accessible legend table with exact figures */}
        <ul className="flex-1 divide-y divide-[#1E293B]" aria-label="Status counts">
          {data.map((item) => (
            <li
              key={item.status}
              className="flex items-center justify-between gap-4 py-2.5 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-slate-200">{item.label}</span>
              </div>
              <div className="flex shrink-0 items-center gap-3 font-mono text-xs tabular-nums">
                <span className="font-semibold text-slate-100">{item.count}</span>
                <span className="w-10 text-right text-slate-400">
                  {item.percentage}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
