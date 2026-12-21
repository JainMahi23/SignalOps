import { useState, type ReactNode } from 'react';
import { Sidebar } from '@/src/components/layout/Sidebar';
import { TopHeader } from '@/src/components/layout/TopHeader';
import { AddServiceModal } from '@/src/components/services/AddServiceModal';
import { useServices } from '@/src/context/ServicesContext';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAddModalOpen, closeAddModal } = useServices();

  return (
    <div className="flex min-h-screen bg-[#0A0E17] text-[#E6ECF5]">
      <Sidebar
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <TopHeader onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1280px]">{children}</div>
        </main>
      </div>

      <AddServiceModal isOpen={isAddModalOpen} onClose={closeAddModal} />
    </div>
  );
}
