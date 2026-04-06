'use client';
import { useState } from 'react';
import { Activity, Search, Filter, Download } from 'lucide-react';
import { mockOrders, mockAuditLogs } from '@/lib/mockData';
import { cn, formatDateTime, getStatusColor, timeAgo } from '@/lib/utils';

export default function ActivityPage() {
  const [tab, setTab] = useState<'orders' | 'events'>('orders');
  const [search, setSearch] = useState('');

  const filteredOrders = mockOrders.filter(o =>
    o.symbol.toLowerCase().includes(search.toLowerCase()) ||
    o.strategyName.toLowerCase().includes(search.toLowerCase())
  );

  const filteredLogs = mockAuditLogs.filter(l =>
    l.action.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2"><Activity size={22} className="text-blue-400" /> Activity</h1>
          <p className="section-subtitle">Full order history and system event log</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 text-sm"><Download size={14} /> Export</button>
      </div>

      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {(['orders', 'events'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn('px-5 py-2 rounded-lg text-xs font-semibold capitalize transition-all',
              tab === t ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300')}>
            {t}
          </button>
        ))}
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${tab}…`} className="form-input pl-10 text-sm max-w-sm" />
      </div>

      {tab === 'orders' && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>Time</th><th>Symbol</th><th>Side</th><th>Qty</th><th>Price</th>
                <th>Strategy</th><th>Status</th><th>Exchange</th>
              </tr></thead>
              <tbody>
                {filteredOrders.map(o => (
                  <tr key={o.id}>
                    <td className="text-xs text-gray-400 whitespace-nowrap">{timeAgo(o.placedAt)}</td>
                    <td className="font-semibold text-white">{o.symbol}</td>
                    <td><span className={o.side === 'BUY' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>{o.side}</span></td>
                    <td className="text-gray-300">{o.qty}</td>
                    <td className="text-gray-300 font-mono">₹{o.price.toFixed(2)}</td>
                    <td className="text-gray-400 text-xs">{o.strategyName}</td>
                    <td><span className={getStatusColor(o.status)}>{o.status}</span></td>
                    <td className="text-gray-500 text-xs">{o.exchange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'events' && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>Time</th><th>Action</th><th>Category</th><th>IP</th>
              </tr></thead>
              <tbody>
                {filteredLogs.slice(0, 20).map(l => (
                  <tr key={l.id}>
                    <td className="text-xs text-gray-400 whitespace-nowrap">{timeAgo(l.timestamp)}</td>
                    <td className="font-mono text-sm text-white font-semibold">{l.action}</td>
                    <td><span className={cn('capitalize', getStatusColor(l.category))}>{l.category}</span></td>
                    <td className="font-mono text-xs text-gray-400">{l.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
