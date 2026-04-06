'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Wand2, FlaskConical, Store, ShieldCheck,
  Settings, TrendingUp, ChevronLeft, ChevronRight, Zap,
  BookOpen, Bell, LogOut, Activity, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/components/layout/SidebarContext';

const nav = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/builder', icon: Wand2, label: 'Strategy Builder' },
  { href: '/backtest', icon: FlaskConical, label: 'Backtesting' },
  { href: '/marketplace', icon: Store, label: 'Marketplace' },
  { href: '/compliance', icon: ShieldCheck, label: 'Compliance' },
];

const secondary = [
  { href: '/activity', icon: Activity, label: 'Activity' },
  { href: '/learn', icon: BookOpen, label: 'Learn' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  const isDesktopCollapsed = collapsed && !mobileOpen;

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          'glass-sidebar flex flex-col transition-all duration-300 ease-in-out border-r border-white/5 flex-shrink-0 h-full overflow-hidden',
          isDesktopCollapsed ? 'w-[72px]' : 'w-[240px]',
          'fixed inset-y-0 left-0 z-50 lg:relative lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
      <div className={cn('flex items-center h-16 px-4 border-b border-white/5 relative', isDesktopCollapsed ? 'justify-center' : 'gap-3')}>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)', boxShadow: '0 0 20px rgba(61,125,255,0.4)' }}>
          <Zap size={16} className="text-white" />
        </div>
        {!isDesktopCollapsed && (
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-base tracking-tight">Autonomex</span>
            <span className="text-[10px] text-blue-400 font-medium tracking-widest uppercase">Pro Trader</span>
          </div>
        )}
        {/* Mobile Close */}
        <button onClick={() => setMobileOpen(false)} className="lg:hidden absolute right-3 text-gray-400 hover:text-white">
          <X size={18} />
        </button>
      </div>

      {/* Market Status Pill */}
      {!isDesktopCollapsed && (
        <div className="mx-3 mt-3 px-3 py-2 rounded-xl flex items-center gap-2"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span className="text-xs text-emerald-400 font-medium">Market Open · NSE</span>
          <span className="ml-auto text-[10px] text-emerald-500/70">09:15–15:30</span>
        </div>
      )}
      {isDesktopCollapsed && (
        <div className="flex justify-center mt-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      )}

      {/* Main Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {!isDesktopCollapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-2 mb-2">Trading</p>
        )}
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link key={href} href={href}
              onClick={() => setMobileOpen(false)}
              className={cn('nav-item', active && 'active', isDesktopCollapsed && 'justify-center px-2')}
              title={isDesktopCollapsed ? label : undefined}>
              <Icon size={18} className="flex-shrink-0" />
              {!isDesktopCollapsed && <span>{label}</span>}
              {!isDesktopCollapsed && active && (
                <span className="ml-auto w-1 h-4 rounded-full bg-blue-400" />
              )}
            </Link>
          );
        })}

        {!isDesktopCollapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-2 mb-2 mt-4">Tools</p>
        )}
        <div className={isDesktopCollapsed ? 'mt-2' : ''}>
          {secondary.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href}
                onClick={() => setMobileOpen(false)}
                className={cn('nav-item', active && 'active', isDesktopCollapsed && 'justify-center px-2')}
                title={isDesktopCollapsed ? label : undefined}>
                <Icon size={18} className="flex-shrink-0" />
                {!isDesktopCollapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom: user + collapse */}
      <div className="border-t border-white/5 p-2 space-y-1">
        {!isDesktopCollapsed && (
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
              AM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Arjun Mehta</p>
              <p className="text-[11px] text-gray-500 truncate">Pro Trader · KYC ✓</p>
            </div>
            <LogOut size={14} className="text-gray-600 hover:text-red-400 transition-colors" />
          </div>
        )}
        {isDesktopCollapsed && (
          <div className="flex justify-center py-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
              AM
            </div>
          </div>
        )}

        {/* Collapse toggle (hidden on mobile) */}
        <button onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex w-full items-center justify-center py-2 rounded-xl text-gray-600 hover:text-gray-400 hover:bg-white/5 transition-all">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span className="ml-2 text-xs">Collapse</span>}
        </button>
      </div>
    </aside>
    </>
  );
}
