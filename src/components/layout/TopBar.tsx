'use client';
import { useState } from 'react';
import { Bell, Search, ChevronDown, TrendingUp, TrendingDown, Wifi, Menu } from 'lucide-react';
import { cn, formatPercent } from '@/lib/utils';
import { mockQuotes, mockNotifications } from '@/lib/mockData';
import { useSidebar } from '@/components/layout/SidebarContext';

export default function TopBar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuotes, setShowQuotes] = useState(true);
  const { collapsed, setMobileOpen } = useSidebar();
  const unread = mockNotifications.filter(n => !n.read).length;

  const typeColor = {
    success: 'text-emerald-400',
    info: 'text-blue-400',
    warning: 'text-amber-400',
    error: 'text-rose-400',
  };

  return (
    <header className="relative z-30 flex items-center px-4 gap-4 flex-shrink-0 h-16 w-full"
      style={{
        background: 'rgba(13,17,23,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>

      {/* Mobile Toggle */}
      <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 flex-shrink-0">
        <Menu size={20} />
      </button>

      {/* Market ticker strip */}
      <div className="flex-1 min-w-0 overflow-hidden mr-2">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {mockQuotes.slice(0, 6).map((q) => (
            <div key={q.symbol} className="flex items-center gap-2 flex-shrink-0 group cursor-default">
              <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors">{q.symbol}</span>
              <span className="text-sm font-bold text-white">
                {q.symbol.includes('NIFTY') ? q.ltp.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : `₹${q.ltp.toFixed(2)}`}
              </span>
              <span className={cn('text-xs font-semibold flex items-center gap-0.5', q.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                {q.changePercent >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {formatPercent(q.changePercent)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search size={14} className="absolute left-3 text-gray-500" />
          <input
            type="text" placeholder="Search symbols, strategies…"
            className="pl-9 pr-4 py-2 text-xs rounded-xl outline-none transition-all duration-200 w-44 focus:w-56"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#e6edf3' }}
          />
        </div>

        {/* Connection status */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
          <Wifi size={12} className="text-emerald-400" />
          <span className="text-xs text-emerald-400 font-medium hidden sm:block">Live</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-white/8"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <Bell size={16} className="text-gray-400" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #f43f5e, #dc2626)' }}>
                {unread}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 rounded-2xl overflow-hidden z-50 animate-slide-down"
              style={{ background: '#1c2333', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                <span className="text-sm font-semibold text-white">Notifications</span>
                <span className="badge-info">{unread} new</span>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
                {mockNotifications.map(n => (
                  <div key={n.id} className={cn('px-4 py-3 hover:bg-white/3 transition-colors cursor-pointer', !n.read && 'bg-blue-500/5')}>
                    <div className="flex items-start gap-3">
                      <div className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', !n.read ? 'bg-blue-400' : 'bg-gray-600')} />
                      <div className="flex-1 min-w-0">
                        <p className={cn('text-xs font-semibold', typeColor[n.type])}>{n.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-white/5">
                <button className="text-xs text-blue-400 hover:text-blue-300 font-medium">Mark all as read</button>
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-200 hover:bg-white/5"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
            AM
          </div>
          <span className="text-sm font-medium text-gray-300 hidden sm:block">Arjun</span>
          <ChevronDown size={12} className="text-gray-500" />
        </button>
      </div>
    </header>
  );
}
