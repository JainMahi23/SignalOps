import { ArrowLeft, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComingSoonProps {
  title: string;
  description: string;
  icon: LucideIcon;
  plannedCapabilities: string[];
}

export function ComingSoon({
  title,
  description,
  icon: Icon,
  plannedCapabilities,
}: ComingSoonProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-100">{title}</h1>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
      </div>

      <section className="rounded-lg border border-dashed border-[#243249] bg-[#0B101B] p-8 sm:p-10">
        <div className="max-w-xl">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F1623] text-blue-400">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="text-lg font-semibold text-slate-100">
            Planned for an upcoming sprint
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            This module is not part of Sprint 1. It will connect directly to the Spring Boot observability API and live telemetry pipelines once available.
          </p>

          <ul className="mt-6 space-y-2 border-t border-[#1E293B] pt-5 text-sm text-slate-300">
            {plannedCapabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md bg-blue-600 px-4 text-xs font-medium text-white transition-colors hover:bg-blue-500"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Overview</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex h-9 items-center whitespace-nowrap rounded-md border border-[#243249] bg-[#0F1623] px-4 text-xs font-medium text-slate-200 transition-colors hover:bg-[#141D2E]"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
