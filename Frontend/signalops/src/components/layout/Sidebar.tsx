import {
  Activity,
  Bell,
  Boxes,
  FileText,
  Gauge,
  GitFork,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Sparkles,
  Waypoints,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  implemented?: boolean;
  group: 'core' | 'observability' | 'reliability' | 'platform';
}

export const SIDEBAR_NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/', icon: LayoutDashboard, implemented: true, group: 'core' },
  { label: 'Services', path: '/services', icon: Boxes, implemented: true, group: 'core' },
  { label: 'Metrics', path: '/metrics', icon: Activity, group: 'observability' },
  { label: 'Logs', path: '/logs', icon: FileText, group: 'observability' },
  { label: 'Traces', path: '/traces', icon: Waypoints, group: 'observability' },
  { label: 'Alerts', path: '/alerts', icon: Bell, group: 'reliability' },
  { label: 'Incidents', path: '/incidents', icon: ShieldAlert, group: 'reliability' },
  { label: 'Dependencies', path: '/dependencies', icon: GitFork, group: 'reliability' },
  { label: 'AI SRE Copilot', path: '/ai-copilot', icon: Sparkles, group: 'platform' },
  { label: 'SLO & Reliability', path: '/slo', icon: Gauge, group: 'platform' },
  { label: 'Settings', path: '/settings', icon: Settings, group: 'platform' },
];

const GROUP_LABELS: Record<NavItem['group'], string> = {
  core: 'Workspace',
  observability: 'Telemetry',
  reliability: 'Operations',
  platform: 'Platform',
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const groups: NavItem['group'][] = ['core', 'observability', 'reliability', 'platform'];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 shrink-0 flex-col border-r border-[#1E293B] bg-[#0B101B] transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary Navigation"
      >
        {/* Brand header */}
        <div className="flex h-14 items-center justify-between border-b border-[#1E293B] px-5">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="24" height="24" rx="5" fill="#172554" stroke="#3B82F6" strokeOpacity="0.6" />
              <path
                d="M4.5 13H8L10 8L13.5 16L15.5 11.5L17 13H19.5"
                stroke="#60A5FA"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-[15px] font-bold tracking-tight text-slate-100">
              SIGNALOPS
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-[#141D2E] hover:text-slate-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {groups.map((group, groupIndex) => {
            const items = SIDEBAR_NAV_ITEMS.filter((item) => item.group === group);
            return (
              <div key={group} className={groupIndex > 0 ? 'mt-5' : ''}>
                <div className="mb-1.5 px-2.5 text-[11px] font-medium text-slate-500">
                  {GROUP_LABELS[group]}
                </div>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          end={item.path === '/'}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `group flex items-center justify-between gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                              isActive
                                ? 'bg-[#172235] text-slate-100 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.3)]'
                                : 'text-slate-400 hover:bg-[#111928] hover:text-slate-200'
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span className="flex items-center gap-2.5 truncate">
                                <Icon
                                  className={`h-4 w-4 shrink-0 ${
                                    isActive
                                      ? 'text-blue-400'
                                      : item.implemented
                                      ? 'text-slate-400 group-hover:text-slate-200'
                                      : 'text-slate-500 group-hover:text-slate-400'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="truncate">{item.label}</span>
                              </span>
                              {!item.implemented ? (
                                <span className="text-[11px] font-normal text-slate-500">
                                  Soon
                                </span>
                              ) : null}
                            </>
                          )}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Subtle platform tagline footer */}
        <div className="border-t border-[#1E293B] px-5 py-3.5">
          <p className="text-[11px] leading-relaxed text-slate-500">
            Monitor. Detect. Investigate. Resolve.
          </p>
        </div>
      </aside>
    </>
  );
}
