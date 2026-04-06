'use client';
import { useState } from 'react';
import {
  Store, Star, Shield, TrendingUp, Users, Search,
  Filter, ChevronDown, Check, ExternalLink, X, Zap,
  BarChart2, Award
} from 'lucide-react';
import { mockListings } from '@/lib/mockData';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';
import type { MarketplaceListing } from '@/lib/types';

const TAGS = ['All', 'RSI', 'MACD', 'Options', 'Intraday', 'Swing', 'Arbitrage', 'Low-Risk'];
const SORT_OPTIONS = ['Most Popular', 'Top Rated', 'Newest', 'Lowest Price', 'Highest Return'];

function ListingCard({ listing, onClick }: { listing: MarketplaceListing; onClick: () => void }) {
  const priceLabel = listing.priceModel === 'subscription'
    ? `₹${listing.price}/mo`
    : listing.priceModel === 'license'
    ? `₹${listing.price} once`
    : `₹${listing.price}/trade`;

  return (
    <div onClick={onClick}
      className="glass-card rounded-2xl p-5 cursor-pointer hover:-translate-y-1 transition-all duration-300 group"
      style={{ borderColor: listing.verified ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.06)' }}>

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
            {listing.providerAvatar}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1">{listing.name}</h3>
            <p className="text-xs text-gray-500">{listing.providerName}</p>
          </div>
        </div>
        {listing.verified && (
          <div className="badge-active flex-shrink-0"><Shield size={10} /> Verified</div>
        )}
      </div>

      <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-4">{listing.description}</p>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(16,185,129,0.06)' }}>
          <p className="text-sm font-bold text-emerald-400">
            {formatPercent(listing.strategy.pnlPercent)}
          </p>
          <p className="text-[10px] text-gray-600">Returns</p>
        </div>
        <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(61,125,255,0.06)' }}>
          <p className="text-sm font-bold text-blue-400">{listing.strategy.winRate}%</p>
          <p className="text-[10px] text-gray-600">Win Rate</p>
        </div>
        <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(139,92,246,0.06)' }}>
          <p className="text-sm font-bold text-purple-400">{listing.strategy.sharpeRatio.toFixed(1)}</p>
          <p className="text-[10px] text-gray-600">Sharpe</p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-4">
        {listing.tags.slice(0, 3).map(t => (
          <span key={t} className="badge-neutral text-[10px]">{t}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div>
          <div className="flex items-center gap-1">
            <Star size={11} className="text-amber-400" fill="#f59e0b" />
            <span className="text-xs font-bold text-white">{listing.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-500">({listing.ratingCount})</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Users size={10} className="text-gray-600" />
            <span className="text-[11px] text-gray-500">{listing.subscribers} subscribers</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-base font-black gradient-text">{priceLabel}</p>
          <p className="text-[10px] text-gray-600 capitalize">{listing.priceModel}</p>
        </div>
      </div>
    </div>
  );
}

function ListingModal({ listing, onClose }: { listing: MarketplaceListing; onClose: () => void }) {
  const priceLabel = listing.priceModel === 'subscription'
    ? `₹${listing.price}/month`
    : listing.priceModel === 'license'
    ? `₹${listing.price} one-time`
    : `₹${listing.price}/trade`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl animate-scale-in"
        style={{ background: '#1c2333', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 24px 80px rgba(0,0,0,0.6)' }}>
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black text-white"
              style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
              {listing.providerAvatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{listing.name}</h2>
                {listing.verified && <div className="badge-active"><Shield size={10} /> Verified</div>}
              </div>
              <p className="text-sm text-gray-400 mt-0.5">by {listing.providerName}</p>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-amber-400" fill="#f59e0b" />
                  <span className="text-sm font-bold text-white">{listing.rating.toFixed(1)}</span>
                  <span className="text-xs text-gray-500">({listing.ratingCount} reviews)</span>
                </div>
                <span className="text-xs text-gray-600">·</span>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Users size={11} /> {listing.subscribers} active subscribers
                </div>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/8 text-gray-500 hover:text-white transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="text-sm text-gray-300 leading-relaxed">{listing.description}</p>

          {/* Performance metrics */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
              <BarChart2 size={12} /> Verified Performance (Backtest 2023)
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Total Return', value: formatPercent(listing.strategy.pnlPercent), color: '#10b981' },
                { label: 'Win Rate', value: `${listing.strategy.winRate}%`, color: '#3d7dff' },
                { label: 'Sharpe', value: listing.strategy.sharpeRatio.toFixed(2), color: '#8b5cf6' },
                { label: 'Max DD', value: `-${listing.strategy.maxDrawdown}%`, color: '#f43f5e' },
              ].map(m => (
                <div key={m.label} className="p-3 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <p className="text-lg font-black" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-600 mt-2 flex items-center gap-1">
              <Shield size={10} className="text-emerald-500" />
              Backtest results independently verified. Past performance does not guarantee future results.
            </p>
          </div>

          {/* Algo ID */}
          {listing.strategy.algoId && (
            <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
              <Award size={16} className="text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-emerald-400">Exchange Approved Strategy</p>
                <p className="text-[11px] text-gray-400 mt-0.5">AlgoID: {listing.strategy.algoId} · NSE Registered</p>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {listing.tags.map(t => <span key={t} className="badge-info">{t}</span>)}
          </div>

          {/* Pricing & CTA */}
          <div className="flex items-center justify-between p-5 rounded-2xl" style={{ background: 'rgba(61,125,255,0.06)', border: '1px solid rgba(61,125,255,0.15)' }}>
            <div>
              <p className="text-2xl font-black gradient-text">{priceLabel}</p>
              <p className="text-xs text-gray-500 capitalize mt-0.5">{listing.priceModel} plan</p>
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary text-sm">View Source Code</button>
              <button className="btn-primary text-sm flex items-center gap-2">
                <Zap size={14} /> Subscribe Now
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-[11px] text-gray-600 leading-relaxed">
            ⚠️ Trading in financial instruments involves risk. This strategy is provided for educational and automation purposes only.
            Performance claims are based on backtesting and may not reflect live market conditions. Always apply appropriate risk management.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [sort, setSort] = useState('Most Popular');
  const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);

  const filtered = mockListings.filter(l => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase());
    const matchTag = selectedTag === 'All' || l.tags.includes(selectedTag);
    const matchVerified = !showVerifiedOnly || l.verified;
    return matchSearch && matchTag && matchVerified;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2"><Store size={22} className="text-amber-400" /> Strategy Marketplace</h1>
          <p className="section-subtitle">Browse exchange-approved, SEBI-compliant algo strategies from verified providers</p>
        </div>
        <div className="badge-active text-sm px-4 py-2">
          <Shield size={13} /> All listings SEBI-verified
        </div>
      </div>

      {/* Hero banner */}
      <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
        <div className="glow-orb glow-orb-blue w-64 h-64 -top-20 -right-10 opacity-30" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Become an Algo Provider</h2>
            <p className="text-sm text-gray-400 mt-1">List your exchange-approved strategies and earn recurring revenue from subscribers.</p>
          </div>
          <button className="btn-primary text-sm flex items-center gap-2 flex-shrink-0">
            <TrendingUp size={14} /> List My Strategy
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search strategies, providers, indicators…"
            className="form-input pl-10 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
            className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
              showVerifiedOnly ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25' : 'btn-secondary')}>
            <Shield size={13} /> Verified Only
            {showVerifiedOnly && <Check size={12} />}
          </button>
          <div className="relative">
            <select value={sort} onChange={e => setSort(e.target.value)} className="form-input text-sm pr-8 appearance-none">
              {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Tag filters */}
      <div className="flex gap-2 flex-wrap">
        {TAGS.map(tag => (
          <button key={tag} onClick={() => setSelectedTag(tag)}
            className={cn('px-4 py-1.5 rounded-xl text-xs font-semibold transition-all',
              selectedTag === tag
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/8 hover:text-gray-200 border border-transparent')}>
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(listing => (
          <ListingCard key={listing.id} listing={listing} onClick={() => setSelectedListing(listing)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-20 text-gray-500">
            <Store size={40} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No strategies found matching your filters.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedListing && (
        <ListingModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
      )}
    </div>
  );
}
