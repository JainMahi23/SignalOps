import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ServicesProvider } from '@/src/context/ServicesContext';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { NAV_ITEMS } from '@/src/config/navigation';
import { OverviewPage } from '@/src/pages/OverviewPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { ComingSoonPage } from '@/src/pages/ComingSoonPage';

export default function App() {
  const comingSoonItems = NAV_ITEMS.filter((item) => !item.available);

  return (
    <BrowserRouter>
      <ServicesProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/services" element={<ServicesPage />} />
            {comingSoonItems.map((item) => (
              <Route
                key={item.id}
                path={item.path}
                element={<ComingSoonPage item={item} />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>

        <Toaster
          theme="dark"
          position="bottom-right"
          richColors
          closeButton
          toastOptions={{
            className:
              '!bg-[#111827] !border !border-[#243247] !text-[#F1F5F9] !font-sans',
          }}
        />
      </ServicesProvider>
    </BrowserRouter>
  );
}
