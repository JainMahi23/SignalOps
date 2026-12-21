import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { NAV_ITEMS } from '@/src/config/navigation';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

function SignalOpsLogoMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="5"
        fill="#132238"
        stroke="#2B4B75"
        strokeWidth="1.25"
      />
      <path
        d="M5 12.5H8L10 7.5L13.25 16.5L15.75 10.5L17.25 12.5H19"
        stroke="#60A5FA"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#0D121E] border-r border-[#1A2436]">
      {/* Brand Lockup */}
      <div className="flex items-start justify-between gap-2 px-5 pt-5 pb-4 border-b border-[#192234]">
        <NavLink
          to="/"
          onClick={onNavigate}
          className="flex items-start gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md"
        >
          <div className="mt-0.5">
            <SignalOpsLogoMark />
          </div>
          <div className="min-w-0">
            <div className="text-[15px] font-bold tracking-[0.06em] text-[#F1F5F9] leading-none">
              SIGNALOPS
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#64748B]">
              Monitor. Detect. Investigate. Resolve.
            </p>
          </div>
        </NavLink>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#162033] hover:text-[#E6ECF5] transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Primary Navigation */}
      <nav
        aria-label="Main navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] whitespace-nowrap ${
                  isActive
                    ? 'bg-[#17253B] text-[#F1F5F9]'
                    : item.available
                    ? 'text-[#B6C3D4] hover:bg-[#131C2D] hover:text-[#F1F5F9]'
                    : 'text-[#7B8CA4] hover:bg-[#131C2D] hover:text-[#CBD5E1]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? 'text-[#60A5FA]'
                          : item.available
                          ? 'text-[#6E829D] group-hover:text-[#93B4E0]'
                          : 'text-[#52637A] group-hover:text-[#7B8CA4]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {!item.available && (
                    <span className="text-[11px] font-normal text-[#52637A] shrink-0">
                      Soon
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export function Sidebar({ isMobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block lg:w-[252px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile / Tablet slide-over drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#05080F]/75 backdrop-blur-[2px] animate-modal-backdrop"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[264px] max-w-[82vw] h-full shadow-2xl shadow-black/60">
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  );
}
