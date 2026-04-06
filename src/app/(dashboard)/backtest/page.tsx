'use client';
import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { FlaskConical, Play, Download, Info, TrendingUp, TrendingDown, Target, Activity, ChevronDown, CheckCircle } from 'lucide-react';
import { mockStrategies, mockBacktestResult } from '@/lib/mockData';
import { cn, formatCurrency, formatPercent, getPnlClass } from '@/lib/utils';

const timeRanges = ['1M', '3M', '6M', '1Y', '2Y', '3Y', 'Custom'];

function MetricTile({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div className="glass-card rounded-xl p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-xl font-black" style={{ color: color || '#fff' }}>{value}</p>
      {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function BacktestPage() {
  const [selectedStrategy, setSelectedStrategy] = useState(mockStrategies[0].id);
  const [timeRange, setTimeRange] = useState('1Y');
  const [running, setRunning] = useState(false);
  const [showResults, setShowResults] = useState(true);
  const [capital, setCapital] = useState('1000000');
  const [slippage, setSlippage] = useState('0.05');

  const result = mockBacktestResult;
  const m = result.metrics;

  const runBacktest = async () => {
    setRunning(true);
    setShowResults(false);
    await new Promise(r => setTimeout(r, 2200));
    setRunning(false);
    setShowResults(true);
  };

  const tradeData = result.trades.slice(0, 20).map(t => ({
    pnl: Math.round(t.pnl),
    symbol: t.symbol,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2"><FlaskConical size={22} className="text-purple-400" /> Backtesting Engine</h1>
          <p className="section-subtitle">Test strategies against historical data with realistic execution modelling</p>
        </div>
        <button onClick={() => {}    } className="btn-secondary flex items-center gap-2 text-sm">
          <Download size={14} /> Export Report
        </button>
      </div>

      {/* Config Panel */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Info size={14} className="text-blue-400" /> Backtest Configuration
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Strategy</label>
            <div className="relative">
              <select value={selectedStrategy} onChange={e => setSelectedStrategy(e.target.value)} className="form-input text-sm appearance-none pr-8">
                {mockStrategies.filter(s => s.status !== 'pending').map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Time Range</label>
            <div className="flex gap-1 flex-wrap">
              {timeRanges.map(r => (
                <button key={r} onClick={() => setTimeRange(r)}
                  className={cn('px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                    timeRange === r ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-gray-400 hover:bg-white/10')}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Initial Capital (₹)</label>
            <input type="number" value={capital} onChange={e => setCapital(e.target.value)} className="form-input text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Slippage (%)</label>
            <input type="number" value={slippage} onChange={e => setSlippage(e.target.value)} step="0.01" className="form-input text-sm" />
          </div>
        </div>
        <div className="flex items-center gap-3 mt-5">
          <button onClick={runBacktest} disabled={running}
            className={cn('btn-primary flex items-center gap-2 text-sm', running && 'opacity-70')}>
            {running ? (
              <><Activity size={14} className="animate-spin" /> Running Backtest…</>
            ) : (
              <><Play size={14} fill="currentColor" /> Run Backtest</>
            )}
          </button>
          {showResults && (
            <div className="flex items-center gap-1.5 text-emerald-400 text-sm animate-fade-in">
              <CheckCircle size={14} /> Results ready
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {showResults && (
        <div className="space-y-5 animate-fade-in">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            <MetricTile label="Total Return" value={formatPercent(m.totalReturnPercent)} color={m.totalReturnPercent >= 0 ? '#10b981' : '#f43f5e'} />
            <MetricTile label="CAGR" value={formatPercent(m.annualizedReturn)} color="#3d7dff" />
            <MetricTile label="Sharpe Ratio" value={m.sharpeRatio.toFixed(2)} color="#8b5cf6" />
            <MetricTile label="Sortino" value={m.sortinoRatio.toFixed(2)} color="#06b6d4" />
            <MetricTile label="Max Drawdown" value={`-${m.maxDrawdown.toFixed(1)}%`} color="#f43f5e" />
            <MetricTile label="Win Rate" value={`${m.winRate.toFixed(1)}%`} color="#10b981" />
            <MetricTile label="Profit Factor" value={m.profitFactor.toFixed(2)} color="#f59e0b" />
            <MetricTile label="Total Trades" value={m.totalTrades.toString()} color="#e6edf3" />
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-5">
            {/* Equity Curve */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white">Equity Curve</h3>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="w-3 h-0.5 bg-blue-400 rounded-full inline-block" /> Portfolio
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={result.equityCurve.slice(-180)}>
                  <defs>
                    <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3d7dff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3d7dff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6e7681' }} tickLine={false} axisLine={false}
                    tickFormatter={v => v.slice(5)} interval={29} />
                  <YAxis tick={{ fontSize: 10, fill: '#6e7681' }} tickLine={false} axisLine={false}
                    tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <Tooltip
                    contentStyle={{ background: '#1c2333', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, fontSize: 11 }}
                    formatter={(v: any) => [formatCurrency(v), 'Equity']}
                  />
                  <Area type="monotone" dataKey="equity" stroke="#3d7dff" strokeWidth={2} fill="url(#eqGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Stats Summary */}
            <div className="glass-card rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-white mb-2">Trade Statistics</h3>
              {[
                { label: 'Best Trade', value: formatCurrency(m.bestTrade), color: '#10b981' },
                { label: 'Worst Trade', value: formatCurrency(m.worstTrade), color: '#f43f5e' },
                { label: 'Avg Trade', value: formatCurrency(m.avgTrade), color: '#3d7dff' },
                { label: 'Avg Holding', value: m.avgHoldingPeriod, color: '#f59e0b' },
                { label: 'Net P&L', value: formatCurrency(m.totalReturn), color: m.totalReturn >= 0 ? '#10b981' : '#f43f5e' },
              ].map(row => (
                <div key={row.label} className="flex items-center justify-between py-2 border-b border-white/4">
                  <span className="text-xs text-gray-400">{row.label}</span>
                  <span className="text-sm font-bold" style={{ color: row.color }}>{row.value}</span>
                </div>
              ))}
              <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                  <TrendingUp size={12} /> Strategy looks profitable
                </p>
                <p className="text-[11px] text-gray-500 mt-1">Sharpe {m.sharpeRatio.toFixed(2)} and win rate {m.winRate}% indicate consistent edge.</p>
              </div>
            </div>
          </div>

          {/* Trade PnL Bar Chart */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">Trade-by-Trade P&L</h3>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={tradeData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="symbol" tick={{ fontSize: 10, fill: '#6e7681' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#6e7681' }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} />
                <Tooltip
                  contentStyle={{ background: '#1c2333', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, fontSize: 11 }}
                  formatter={(v: any) => [formatCurrency(v), 'P&L']}
                />
                <ReferenceLine y={0} stroke="rgba(255,255,255,0.15)" />
                <Bar dataKey="pnl" radius={[4, 4, 0, 0]}
                  fill="#10b981"
                  label={false}
                  /* Color based on value */
                  // @ts-ignore – dynamic fill via Cell works but recharts types differ
                  // We use a single color for simplicity
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Trade Log Table */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <h3 className="text-sm font-bold text-white">Trade Log</h3>
              <span className="text-xs text-gray-500">{result.trades.length} trades</span>
            </div>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Symbol</th><th>Side</th><th>Entry Date</th><th>Exit Date</th>
                    <th className="text-right">Entry ₹</th><th className="text-right">Exit ₹</th>
                    <th className="text-right">Qty</th><th className="text-right">P&L</th><th className="text-right">%</th>
                  </tr>
                </thead>
                <tbody>
                  {result.trades.map(t => (
                    <tr key={t.id}>
                      <td className="font-semibold text-white">{t.symbol}</td>
                      <td><span className={t.side === 'BUY' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>{t.side}</span></td>
                      <td className="text-gray-400 text-xs">{t.entryDate.slice(0, 10)}</td>
                      <td className="text-gray-400 text-xs">{t.exitDate.slice(0, 10)}</td>
                      <td className="text-right text-gray-300">₹{t.entryPrice.toFixed(2)}</td>
                      <td className="text-right text-gray-300">₹{t.exitPrice.toFixed(2)}</td>
                      <td className="text-right text-gray-300">{t.qty}</td>
                      <td className={cn('text-right font-bold', getPnlClass(t.pnl))}>₹{t.pnl.toFixed(0)}</td>
                      <td className={cn('text-right font-semibold', getPnlClass(t.pnlPercent))}>{formatPercent(t.pnlPercent)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
