'use client';
import { useState } from 'react';
import {
  ShieldCheck, FileCheck, AlertTriangle, Server, Activity,
  Clock, Download, Search, Filter, ChevronDown, Zap,
  Info, Check, X, Eye, Power, RefreshCw
} from 'lucide-react';
import { mockRegistrations, mockAuditLogs, mockStaticIps } from '@/lib/mockData';
import { cn, formatDateTime, timeAgo, getStatusColor } from '@/lib/utils';

const tabs = ['Algo Registration', 'Static IPs', 'Audit Trail', 'Kill Switch'];

function RegistrationPanel() {
  const statusIcon = (s: string) => {
    if (s === 'approved') return <Check size={12} />;
    if (s === 'rejected') return <X size={12} />;
    return <Clock size={12} />;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">SEBI/NSE algo registration status for your strategies</p>
        <button className="btn-primary text-xs flex items-center gap-1.5 py-2 px-4"><FileCheck size={13} /> New Registration</button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Strategy</th><th>Status</th><th>Algo ID</th>
              <th>Submitted</th><th>Reviewed</th><th>Notes</th><th></th>
            </tr>
          </thead>
          <tbody>
            {mockRegistrations.map(r => (
              <tr key={r.id}>
                <td className="font-semibold text-white text-sm">{r.strategyName}</td>
                <td>
                  <span className={cn(getStatusColor(r.status), 'capitalize')}>
                    {statusIcon(r.status)} {r.status.replace('_', ' ')}
                  </span>
                </td>
                <td>
                  {r.algoId
                    ? <span className="badge-info font-mono text-xs">{r.algoId}</span>
                    : <span className="text-gray-600 text-xs">Pending assignment</span>
                  }
                </td>
                <td className="text-xs text-gray-400">{r.submittedAt.slice(0, 10)}</td>
                <td className="text-xs text-gray-400">{r.reviewedAt ? r.reviewedAt.slice(0, 10) : '—'}</td>
                <td className="text-xs text-gray-500 max-w-[200px] truncate">{r.notes || '—'}</td>
                <td>
                  <button className="text-blue-400 hover:text-blue-300 transition-colors"><Eye size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SEBI info card */}
      <div className="glass-card rounded-2xl p-5 flex gap-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(61,125,255,0.1)', border: '1px solid rgba(61,125,255,0.2)' }}>
          <Info size={18} className="text-blue-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">SEBI Algo Registration Policy</p>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            Strategies executing more than 10 orders/sec require unique exchange approval and an AlgoID.
            Strategies under this threshold use the generic ID (99999). All orders must include the correct AlgoID or will be rejected.
            Changes to approved strategy logic require re-registration.
          </p>
        </div>
      </div>
    </div>
  );
}

function StaticIPPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">Manage whitelisted static IPs for trading API access</p>
        <button className="btn-primary text-xs flex items-center gap-1.5 py-2 px-4"><Server size={13} /> Add IP</button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mb-2">
        <div className="glass-card rounded-xl p-4 text-center">
          <p className="text-2xl font-black text-white">{mockStaticIps.length}</p>
          <p className="text-xs text-gray-500 mt-1">Registered IPs</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <p className="text-2xl font-black text-emerald-400">{mockStaticIps.filter(i => i.status === 'active').length}</p>
          <p className="text-xs text-gray-500 mt-1">Active</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <p className="text-2xl font-black text-blue-400">2</p>
          <p className="text-xs text-gray-500 mt-1">Max per user (SEBI)</p>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>IP Address</th><th>Label</th><th>Broker</th><th>Primary</th><th>Status</th><th>Last Used</th><th>Added</th><th></th>
            </tr>
          </thead>
          <tbody>
            {mockStaticIps.map(ip => (
              <tr key={ip.id}>
                <td className="font-mono text-sm font-semibold text-white">{ip.ip}</td>
                <td className="text-gray-300 text-sm">{ip.label}</td>
                <td className="capitalize text-gray-400 text-sm">{ip.broker}</td>
                <td>{ip.isPrimary && <span className="badge-info">Primary</span>}</td>
                <td><span className={getStatusColor(ip.status)}>{ip.status}</span></td>
                <td className="text-xs text-gray-400">{ip.lastUsed ? timeAgo(ip.lastUsed) : '—'}</td>
                <td className="text-xs text-gray-400">{ip.addedAt.slice(0, 10)}</td>
                <td>
                  <button className="text-rose-400 hover:text-rose-300 transition-colors"><X size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 rounded-xl flex items-start gap-3" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)' }}>
        <AlertTriangle size={15} className="text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-amber-300/80 leading-relaxed">
          <strong className="text-amber-400">Per SEBI guidelines:</strong> Max 1 primary + 1 backup IP per user. IP changes allowed only once
          per week. Shared IPs permitted only within immediate family. Trading from unregistered IPs is blocked automatically.
        </div>
      </div>
    </div>
  );
}

function AuditPanel() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = mockAuditLogs.filter(l => {
    const matchSearch = l.action.toLowerCase().includes(search.toLowerCase()) || l.username.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || l.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const catColor: Record<string, string> = {
    order: 'badge-info', strategy: 'badge-pending', auth: 'badge-neutral',
    compliance: 'badge-active', system: 'badge-error',
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search actions, users…" className="form-input pl-10 text-sm" />
        </div>
        <div className="relative">
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="form-input text-sm pr-8 appearance-none">
            <option value="all">All Categories</option>
            {['order', 'strategy', 'auth', 'compliance', 'system'].map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        </div>
        <button className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4">
          <Download size={13} /> Export CSV
        </button>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
          <p className="text-xs text-gray-500">{filtered.length} log entries · Retained for 5 years per SEBI</p>
          <span className="badge-active"><ShieldCheck size={10} /> Immutable</span>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th><th>User</th><th>Action</th><th>Category</th><th>IP</th><th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map(log => (
                <tr key={log.id}>
                  <td className="text-xs text-gray-400 whitespace-nowrap">{formatDateTime(log.timestamp)}</td>
                  <td className="text-sm font-medium text-gray-300">{log.username}</td>
                  <td className="font-mono text-xs font-semibold text-white">{log.action}</td>
                  <td><span className={cn(catColor[log.category] || 'badge-neutral', 'capitalize')}>{log.category}</span></td>
                  <td className="font-mono text-xs text-gray-400">{log.ip}</td>
                  <td className="text-xs text-gray-500 max-w-[200px] truncate">{JSON.stringify(log.details)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KillSwitchPanel() {
  const [globalKill, setGlobalKill] = useState(false);
  const [killing, setKilling] = useState(false);
  const [confirmMode, setConfirmMode] = useState(false);

  const doKill = async () => {
    setKilling(true);
    await new Promise(r => setTimeout(r, 1500));
    setGlobalKill(true);
    setKilling(false);
    setConfirmMode(false);
  };

  return (
    <div className="space-y-6">
      {/* Global Kill Switch */}
      <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
        <div className="glow-orb w-48 h-48 -top-10 -right-10 opacity-30"
          style={{ background: `radial-gradient(circle, ${globalKill ? 'rgba(244,63,94,0.5)' : 'rgba(61,125,255,0.3)'} 0%, transparent 70%)` }} />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Power size={20} className={globalKill ? 'text-rose-400' : 'text-gray-400'} />
                Global Kill Switch
              </h3>
              <p className="text-sm text-gray-400 mt-1">Instantly halt ALL active strategies and cancel all open orders across all brokers.</p>
              <div className="flex items-center gap-2 mt-3">
                <div className={cn('w-2.5 h-2.5 rounded-full', globalKill ? 'bg-rose-400 animate-pulse' : 'bg-emerald-400 animate-pulse')} />
                <span className={cn('text-sm font-semibold', globalKill ? 'text-rose-400' : 'text-emerald-400')}>
                  {globalKill ? 'ALL STRATEGIES HALTED' : 'All systems operational'}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {!globalKill ? (
                !confirmMode ? (
                  <button onClick={() => setConfirmMode(true)}
                    className="btn-danger flex items-center gap-2 text-sm">
                    <Power size={14} /> Activate Kill Switch
                  </button>
                ) : (
                  <div className="flex flex-col gap-2 animate-scale-in">
                    <p className="text-xs text-rose-400 font-semibold text-center">Confirm — this stops ALL trading!</p>
                    <div className="flex gap-2">
                      <button onClick={doKill} disabled={killing}
                        className="btn-danger text-sm flex items-center gap-1.5">
                        {killing ? <><RefreshCw size={12} className="animate-spin" /> Stopping…</> : <><Check size={12} /> Confirm</>}
                      </button>
                      <button onClick={() => setConfirmMode(false)} className="btn-secondary text-sm"><X size={12} /></button>
                    </div>
                  </div>
                )
              ) : (
                <button onClick={() => setGlobalKill(false)} className="btn-secondary text-sm flex items-center gap-2">
                  <Power size={14} className="text-emerald-400" /> Resume Trading
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Per-strategy controls */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-bold text-white">Strategy-Level Controls</h3>
        </div>
        <div className="divide-y divide-white/4">
          {[
            { name: 'RSI Scalper Pro', algoId: 'NSE-ALGO-2847', status: 'active', pnlToday: 8420 },
            { name: 'MACD Momentum', algoId: 'NSE-ALGO-3102', status: globalKill ? 'paused' : 'active', pnlToday: 3210 },
            { name: 'VWAP Intraday', algoId: 'NSE-ALGO-4587', status: 'active', pnlToday: 2150 },
            { name: 'Bollinger Breakout', algoId: undefined, status: 'paused', pnlToday: -1240 },
          ].map(s => (
            <div key={s.name} className="flex items-center gap-4 px-5 py-4">
              <div className={cn('w-2.5 h-2.5 rounded-full flex-shrink-0', s.status === 'active' ? 'bg-emerald-400' : 'bg-gray-600')} />
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{s.name}</p>
                <p className="text-xs text-gray-500">{s.algoId || 'No AlgoID assigned'}</p>
              </div>
              <span className={s.pnlToday >= 0 ? 'text-emerald-400 text-sm font-bold' : 'text-rose-400 text-sm font-bold'}>
                {s.pnlToday >= 0 ? '+' : ''}₹{s.pnlToday.toLocaleString('en-IN')}
              </span>
              <span className={getStatusColor(s.status)}>{s.status}</span>
              <button className={cn('w-8 h-8 rounded-xl flex items-center justify-center transition-all',
                s.status === 'active' ? 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400' : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400')}>
                <Power size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 rounded-xl flex items-start gap-3" style={{ background: 'rgba(61,125,255,0.06)', border: '1px solid rgba(61,125,255,0.15)' }}>
        <Info size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          The global kill switch halts all algo orders within 500ms and cancels pending orders across connected brokers.
          Individual strategy controls halt specific algos while leaving others running. All kill events are logged immutably.
        </p>
      </div>
    </div>
  );
}

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState(0);

  const tabIcon = [FileCheck, Server, Activity, Power];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title flex items-center gap-2"><ShieldCheck size={22} className="text-emerald-400" /> Compliance Centre</h1>
        <p className="section-subtitle">SEBI-mandated controls — algo registration, IP management, audit trails, and kill switches</p>
      </div>

      {/* Compliance status bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Approved Algos', value: '3', status: 'active' },
          { label: 'Pending Review', value: '1', status: 'pending' },
          { label: 'Static IPs Active', value: '3', status: 'active' },
          { label: 'Audit Logs (5yr)', value: '30+', status: 'active' },
        ].map(c => (
          <div key={c.label} className="glass-card rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-1">{c.label}</p>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black text-white">{c.value}</p>
              <span className={getStatusColor(c.status)}>{c.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {tabs.map((tab, i) => {
          const Icon = tabIcon[i];
          return (
            <button key={tab} onClick={() => setActiveTab(i)}
              className={cn('flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all',
                activeTab === i ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300')}>
              <Icon size={13} /> <span className="hidden sm:inline">{tab}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 0 && <RegistrationPanel />}
      {activeTab === 1 && <StaticIPPanel />}
      {activeTab === 2 && <AuditPanel />}
      {activeTab === 3 && <KillSwitchPanel />}
    </div>
  );
}
