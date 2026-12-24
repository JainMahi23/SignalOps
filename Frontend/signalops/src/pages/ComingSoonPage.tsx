import { Link } from 'react-router-dom';
import { ArrowLeft, Server } from 'lucide-react';
import type { NavItem } from '@/src/config/navigation';

interface ComingSoonPageProps {
  item: NavItem;
}

export function ComingSoonPage({ item }: ComingSoonPageProps) {
  const Icon = item.icon;

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
      <div className="w-full max-w-xl rounded-lg border border-[#1E293B] bg-[#111827]/75 p-8 sm:p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#243247] bg-[#0D121E] text-[#60A5FA]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-5 text-xs font-medium text-[#60A5FA]">Coming Soon</p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F1F5F9]">
          {item.label}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {item.summary}
        </p>

        {item.plannedCapabilities && item.plannedCapabilities.length > 0 && (
          <div className="mt-6 border-t border-[#1E293B] pt-5">
            <h2 className="text-xs font-medium text-[#CBD5E1] mb-3">
              Planned capabilities
            </h2>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              {item.plannedCapabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 rounded-full bg-[#475569] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/services"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#3B82F6] bg-[#3B82F6] px-4 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap"
          >
            <Server className="h-4 w-4" aria-hidden="true" />
            <span>Open Services</span>
          </Link>
          <Link
            to="/"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#243247] bg-[#111827] px-4 text-sm font-medium text-[#E6ECF5] hover:bg-[#172235] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
