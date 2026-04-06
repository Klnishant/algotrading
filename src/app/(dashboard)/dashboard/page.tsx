'use client';
import { useState, useEffect } from 'react';
import {
  TrendingUp, TrendingDown, Activity, Zap, Play, Pause,
  AlertTriangle, BarChart2, ArrowUpRight, ArrowDownRight,
  RefreshCw, Plus, ChevronRight
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import Link from 'next/link';
import {
  mockPortfolio, mockStrategies, mockOrders, mockEquityCurve,
  mockQuotes, generateSparkline
} from '@/lib/mockData';
import { cn, formatCurrency, formatPercent, getPnlClass, getStatusColor, timeAgo } from '@/lib/utils';

// ─── Mini Sparkline ───────────────────────────────────────────────────────────
function Sparkline({ data, positive }: { data: { v: number }[]; positive: boolean }) {
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
        <defs>
          <linearGradient id={positive ? 'spGreen' : 'spRed'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={positive ? '#10b981' : '#f43f5e'} stopOpacity={0.3} />
            <stop offset="95%" stopColor={positive ? '#10b981' : '#f43f5e'} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={positive ? '#10b981' : '#f43f5e'} strokeWidth={1.5}
          fill={`url(#${positive ? 'spGreen' : 'spRed'})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ─── Metric Card ─────────────────────────────────────────────────────────────
function MetricCard({ label, value, sub, positive, sparkData, icon: Icon, iconColor }:
  { label: string; value: string; sub: string; positive: boolean; sparkData?: { v: number }[]; icon: React.ElementType; iconColor: string }) {
  return (
    <div className="metric-card flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-black text-white mt-1">{value}</p>
          <p className={cn('text-sm font-semibold mt-0.5 flex items-center gap-1', positive ? 'text-emerald-400' : 'text-rose-400')}>
            {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {sub}
          </p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${iconColor}15`, border: `1px solid ${iconColor}30` }}>
          <Icon size={18} style={{ color: iconColor }} />
        </div>
      </div>
      {sparkData && <Sparkline data={sparkData} positive={positive} />}
    </div>
  );
}

// ─── Live Order Feed ──────────────────────────────────────────────────────────
function LiveOrderFeed() {
  const [orders, setOrders] = useState(mockOrders.slice(0, 5));
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(p => p + 1), 4000);
    return () => clearInterval(t);
  }, []);

  const statusStyle: Record<string, string> = {
    filled: 'badge-active', placed: 'badge-pending', pending: 'badge-pending',
    cancelled: 'badge-neutral', rejected: 'badge-error',
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-sm font-bold text-white">Live Order Feed</h3>
        </div>
        <span className="text-xs text-gray-500">{orders.length} orders today</span>
      </div>
      <div className="divide-y divide-white/4">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/2 transition-colors">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0',
              order.side === 'BUY' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20')}>
              {order.side}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{order.symbol}</p>
              <p className="text-xs text-gray-500 truncate">{order.strategyName} · {order.exchange}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-semibold text-white">₹{order.price.toFixed(2)}</p>
              <p className="text-xs text-gray-500">Qty: {order.qty}</p>
            </div>
            <div className={statusStyle[order.status] || 'badge-neutral'}>
              {order.status}
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-white/5">
        <Link href="/activity" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium">
          View all orders <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

// ─── Strategy Card ────────────────────────────────────────────────────────────
function StrategyRow({ s }: { s: typeof mockStrategies[0] }) {
  const [running, setRunning] = useState(s.status === 'active');
  const sp = generateSparkline(20, 100, 0.025);
  
  return (
    <div className="flex items-center gap-4 px-5 py-4 hover:bg-white/2 transition-colors border-b border-white/4 last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-white truncate">{s.name}</p>
          {s.algoId && <span className="badge-info text-[10px]">{s.algoId}</span>}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className={getStatusColor(s.status)}>{s.status}</span>
          <span className="text-xs text-gray-600">{s.totalTrades} trades</span>
          <span className="text-xs text-gray-600">WR: {s.winRate}%</span>
        </div>
      </div>
      <div className="w-16 h-8 flex-shrink-0">
        <Sparkline data={sp} positive={s.pnl >= 0} />
      </div>
      <div className="text-right flex-shrink-0 w-24">
        <p className={cn('text-sm font-bold', getPnlClass(s.pnl))}>{formatCurrency(s.pnl)}</p>
        <p className={cn('text-xs', getPnlClass(s.pnlPercent))}>{formatPercent(s.pnlPercent)}</p>
      </div>
      <button onClick={() => setRunning(!running)}
        className={cn('w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 flex-shrink-0',
          running ? 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400' : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400')}>
        {running ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
      </button>
    </div>
  );
}

// ─── Main Portfolio Chart ─────────────────────────────────────────────────────
function PortfolioChart() {
  const data = mockEquityCurve.slice(-90);
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
        <div>
          <h3 className="text-sm font-bold text-white">Portfolio Performance</h3>
          <p className="text-xs text-gray-500 mt-0.5">Last 90 days</p>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors">
          <RefreshCw size={14} />
        </button>
      </div>
      <div className="p-5">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3d7dff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3d7dff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="equity" stroke="#3d7dff" strokeWidth={2}
              fill="url(#portfolioGrad)" dot={false} />
            <Tooltip
              contentStyle={{ background: '#1c2333', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, fontSize: 12 }}
              labelStyle={{ color: '#8b949e' }}
              formatter={(v: any) => [formatCurrency(v), 'Portfolio Value']}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const p = mockPortfolio;
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Good morning, Arjun 👋</h1>
          <p className="section-subtitle">{today} · Market closes in 3h 42m</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/builder" className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={15} /> New Strategy
          </Link>
          <button className="btn-secondary flex items-center gap-2 text-sm">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Risk Alert Banner */}
      <div className="flex items-center gap-3 px-5 py-3 rounded-xl animate-slide-down"
        style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
        <AlertTriangle size={16} className="text-amber-400 flex-shrink-0" />
        <p className="text-sm text-amber-300">
          <span className="font-semibold">MACD Momentum</span> approaching 10 orders/sec limit. Consider pausing or adjusting frequency.
        </p>
        <button className="ml-auto text-xs text-amber-400 hover:text-amber-300 font-semibold flex-shrink-0">View →</button>
      </div>

      {/* ── Metric Cards ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard label="Portfolio Value" value={formatCurrency(p.totalValue)} sub={`${formatPercent(p.totalPnlPercent)} all time`}
          positive={p.totalPnl >= 0} sparkData={generateSparkline(20, 100, 0.015)} icon={TrendingUp} iconColor="#10b981" />
        <MetricCard label="Today's P&L" value={formatCurrency(p.dayPnl)} sub={`${formatPercent(p.dayPnlPercent)} today`}
          positive={p.dayPnl >= 0} sparkData={generateSparkline(20, 100, 0.025)} icon={BarChart2} iconColor="#3d7dff" />
        <MetricCard label="Active Strategies" value="3" sub="2 live · 1 paused"
          positive={true} icon={Zap} iconColor="#8b5cf6" />
        <MetricCard label="Available Margin" value={formatCurrency(p.availableMargin)} sub={`${formatCurrency(p.usedMargin)} in use`}
          positive={true} icon={Activity} iconColor="#06b6d4" />
      </div>

      {/* ── Main Grid ───────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Portfolio Chart — 2/3 width */}
        <div className="lg:col-span-2">
          <PortfolioChart />
        </div>

        {/* Market Snapshot — 1/3 width */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-bold text-white">Market Snapshot</h3>
            <span className="badge-active">Live</span>
          </div>
          <div className="divide-y divide-white/4">
            {mockQuotes.map(q => (
              <div key={q.symbol} className="flex items-center justify-between px-5 py-3 hover:bg-white/2 transition-colors">
                <div>
                  <p className="text-xs font-semibold text-gray-300">{q.symbol}</p>
                  <p className="text-sm font-bold text-white">
                    {q.symbol.includes('NIFTY') ? q.ltp.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : `₹${q.ltp.toFixed(2)}`}
                  </p>
                </div>
                <div className={cn('text-right text-sm font-semibold flex items-center gap-1', q.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
                  {q.changePercent >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {formatPercent(q.changePercent)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Strategies + Orders ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Strategies */}
        <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-bold text-white">Active Strategies</h3>
            <Link href="/builder" className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <div>
            {mockStrategies.filter(s => s.status !== 'pending').slice(0, 4).map(s => (
              <StrategyRow key={s.id} s={s} />
            ))}
          </div>
        </div>

        {/* Live Orders */}
        <LiveOrderFeed />
      </div>

      {/* Quick Actions */}
      <div className="glass-card rounded-2xl p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Quick Actions</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'New Strategy', href: '/builder', color: '#3d7dff', icon: Zap },
            { label: 'Run Backtest', href: '/backtest', color: '#8b5cf6', icon: BarChart2 },
            { label: 'Marketplace', href: '/marketplace', color: '#f59e0b', icon: Activity },
            { label: 'Compliance', href: '/compliance', color: '#10b981', icon: AlertTriangle },
          ].map(a => (
            <Link key={a.label} href={a.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 text-center group"
              style={{ background: `${a.color}10`, border: `1px solid ${a.color}20` }}>
              <a.icon size={20} style={{ color: a.color }} className="group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
