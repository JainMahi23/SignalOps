import { useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Plus } from 'lucide-react';
import { getNavItemByPath } from '@/src/config/navigation';
import { useServices } from '@/src/context/ServicesContext';
import { Button } from '@/src/components/ui/Button';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const { pathname } = useLocation();
  const { openAddModal } = useServices();
  const currentNav = getNavItemByPath(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[#1A2436] bg-[#0A0E17]/92 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      {/* Left zone: Mobile toggle + contextual breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E293B] bg-[#0D121E] text-[#CBD5E1] hover:bg-[#162033] hover:text-white transition-colors shrink-0 cursor-pointer"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm min-w-0"
        >
          <span className="hidden sm:inline text-[#64748B] whitespace-nowrap shrink-0">
            SIGNALOPS
          </span>
          <ChevronRight
            className="hidden sm:inline h-3.5 w-3.5 text-[#475569] shrink-0"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#F1F5F9] truncate whitespace-nowrap">
            {currentNav.label}
          </span>
        </nav>
      </div>

      {/* Right zone: Primary CTA */}
      <div className="flex items-center shrink-0">
        <Button
          variant="primary"
          size="md"
          onClick={openAddModal}
          leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
        >
          Add Service
        </Button>
      </div>
    </header>
  );
}
