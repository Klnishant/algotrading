import { SidebarProvider } from '@/components/layout/SidebarContext';
import DashboardLayoutClient from '@/components/layout/DashboardLayoutClient';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0d1117] overflow-x-hidden">
      <SidebarProvider>
        <DashboardLayoutClient>
          {children}
        </DashboardLayoutClient>
      </SidebarProvider>
    </div>
  );
}
