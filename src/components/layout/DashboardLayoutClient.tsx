'use client';
import { ReactNode } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import { useSidebar } from '@/components/layout/SidebarContext';
import { cn } from '@/lib/utils';

export default function DashboardLayoutClient({ children }: { children: ReactNode }) {
  const { collapsed } = useSidebar();
  
  return (
    <div className="flex h-screen overflow-hidden bg-[#0d1117]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative w-full">
          <div className="p-4 sm:p-6 w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
