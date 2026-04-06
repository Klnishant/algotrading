import Link from 'next/link';
import {
  Zap, TrendingUp, Shield, Store, Play, ChevronRight,
  BarChart2, Bot, Activity, CheckCircle, ArrowRight, Star,
  Lock, Cpu, Globe
} from 'lucide-react';

const features = [
  { icon: Zap, title: 'No-Code Builder', desc: 'Drag-and-drop strategy canvas. Connect indicators, conditions, and orders visually — no programming needed.', color: '#3d7dff', glow: 'rgba(61,125,255,0.2)' },
  { icon: Bot, title: 'AI Copilot', desc: 'Describe your strategy in plain English. Our AI generates the logic, validates it, and explains every decision.', color: '#8b5cf6', glow: 'rgba(139,92,246,0.2)' },
  { icon: BarChart2, title: 'Advanced Backtesting', desc: 'Test against 10+ years of tick data. Realistic slippage, commissions, and partial fills modeled in detail.', color: '#06b6d4', glow: 'rgba(6,182,212,0.2)' },
  { icon: Shield, title: 'SEBI Compliance Engine', desc: 'Auto-registers algos with NSE/BSE. Assigns AlgoIDs, enforces OPS limits, and generates 5-year audit trails.', color: '#10b981', glow: 'rgba(16,185,129,0.2)' },
  { icon: Store, title: 'Strategy Marketplace', desc: 'Buy or sell verified, exchange-approved algo strategies. All listings show audited backtest metrics.', color: '#f59e0b', glow: 'rgba(245,158,11,0.2)' },
  { icon: Activity, title: 'Live Risk Engine', desc: 'Real-time kill-switches, drawdown limits, OPS caps, and position limits enforced at every order.', color: '#f43f5e', glow: 'rgba(244,63,94,0.2)' },
];

const stats = [
  { label: 'Active Strategies', value: '5,000+' },
  { label: 'Broker Integrations', value: '6' },
  { label: 'Orders Processed', value: '2.4M+' },
  { label: 'SEBI Compliance', value: '100%' },
];

const steps = [
  { num: '01', title: 'Build Your Strategy', desc: 'Use the visual canvas to drag indicators, set conditions, and define order actions. AI helps at every step.' },
  { num: '02', title: 'Backtest & Validate', desc: 'Run your strategy on historical data. Get detailed metrics and verify your edge before going live.' },
  { num: '03', title: 'Compliance Approval', desc: 'Submit for SEBI/exchange review. We auto-generate the paperwork and track status for you.' },
  { num: '04', title: 'Deploy & Monitor', desc: 'Go live with full risk controls. Monitor PnL, orders, and system health in real-time.' },
];

const brokers = ['Zerodha', 'Angel One', 'Upstox', 'Fyers', 'Dhan', '5Paisa'];

const testimonials = [
  { name: 'Rohan Verma', role: 'Retail Trader, Mumbai', text: '"Autonomex transformed how I trade. I built a complete RSI strategy in 20 minutes with zero coding. The SEBI compliance part used to take weeks — now it\'s automated."', rating: 5 },
  { name: 'Priya Sharma', role: 'Algo Provider, Bengaluru', text: '"The marketplace makes it easy to monetize my strategies. The audited backtest reports build trust with subscribers instantly."', rating: 5 },
  { name: 'Karthik Nair', role: 'Quant Analyst, Hyderabad', text: '"As a compliance officer, I love the audit trail. 5-year immutable logs, algo registration tracking, kill-switch — everything regulators want is built in."', rating: 5 },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen" style={{ background: '#0d1117', fontFamily: 'Outfit, sans-serif' }}>

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 lg:px-12 h-16"
        style={{ background: 'rgba(13,17,23,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)', boxShadow: '0 0 20px rgba(61,125,255,0.4)' }}>
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Autonomex</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Marketplace', 'Compliance', 'Pricing'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-secondary text-sm px-4 py-2 rounded-lg">Sign In</Link>
          <Link href="/register" className="btn-primary text-sm px-4 py-2 rounded-lg">Get Started Free</Link>
        </div>
      </nav>

      {/* Spacer to guarantee no Nav-bar overlap */}
      <div className="h-16 w-full flex-shrink-0" />

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center text-center pt-20 pb-28 px-6 overflow-hidden">
        {/* Glow orbs */}
        <div className="glow-orb glow-orb-blue w-[600px] h-[600px] -top-40 left-1/2 -translate-x-1/2 opacity-40" />
        <div className="glow-orb glow-orb-purple w-[400px] h-[400px] top-20 -left-20 opacity-30" />
        <div className="glow-orb glow-orb-cyan w-[300px] h-[300px] top-40 -right-10 opacity-20" />

        {/* Badge */}
        <div className="badge-info mb-6 animate-fade-in px-4 py-1.5 text-sm">
          <Shield size={12} />
          SEBI-Compliant Algo Trading Platform for India
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight max-w-5xl mt-8 mb-6">
          Trade Smarter with<br/>
          <span className="gradient-text">No-Code Algorithms</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-10">
          Build, backtest, and deploy SEBI-registered algo strategies in minutes.
          Powered by AI. Zero programming required. Full compliance built-in.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-xl mx-auto">
          <Link href="/register"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-base transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)', boxShadow: '0 0 30px rgba(61,125,255,0.4)', minWidth: '220px' }}>
            Start Building Free <ArrowRight size={18} />
          </Link>
          <Link href="/dashboard"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-gray-300 text-base transition-all duration-200 bg-white/5 hover:text-white hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.12)', minWidth: '220px' }}>
            <Play size={16} fill="currentColor" /> View Live Demo
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-gray-500">
          {['No credit card required', 'Free 14-day trial', 'SEBI compliant by default'].map(t => (
            <div key={t} className="flex items-center gap-1.5 whitespace-nowrap">
              <CheckCircle size={13} className="text-emerald-500 flex-shrink-0" />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
              <div className="text-3xl font-black gradient-text">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Broker strip ────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-6">Integrated with India&apos;s top brokers</p>
          <div className="flex flex-wrap justify-center gap-3">
            {brokers.map(b => (
              <div key={b} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:text-gray-200 transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────── */}
      <section id="features" className="px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-info inline-flex mb-6">Platform Features</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Everything you need to trade algorithmically</h2>
            <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">From strategy creation to live execution — with full SEBI compliance at every step.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="glass-card rounded-2xl p-6 group hover:border-opacity-30 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: `${f.color}20` }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `radial-gradient(circle, ${f.glow} 0%, transparent 70%)`, border: `1px solid ${f.color}40` }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 py-20" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-info inline-flex mb-6">How It Works</div>
            <h2 className="text-4xl font-black text-white leading-tight">From idea to live trading in 4 steps</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px z-0"
                    style={{ background: 'linear-gradient(90deg, rgba(61,125,255,0.4), transparent)' }} />
                )}
                <div className="glass-card rounded-2xl p-6 relative z-10 h-full">
                  <div className="text-4xl font-black gradient-text mb-3">{step.num}</div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compliance highlight ─────────────────────────────────── */}
      <section id="compliance" className="px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="glow-orb glow-orb-blue w-96 h-96 -top-20 -right-20 opacity-30" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="badge-active inline-flex mb-6">SEBI 2025–26 Compliant</div>
                <h2 className="text-4xl font-black text-white leading-tight mb-6">Compliance &amp; security built into every trade</h2>
                <p className="text-gray-400 leading-relaxed">Autonomex is designed from the ground up to meet SEBI&apos;s latest algo trading framework. Every order carries a registered AlgoID, every action is logged for 5 years.</p>
                <div className="mt-10 flex flex-col gap-4">
                  {[
                    { icon: Lock, text: 'Static IP enforcement for all trading API calls' },
                    { icon: Shield, text: 'Algo registration with NSE/BSE exchange approval workflow' },
                    { icon: Globe, text: '5-year immutable audit trail for every order & strategy' },
                    { icon: Cpu, text: 'Real-time OPS cap enforcement (10 orders/sec per SEBI)' },
                    { icon: Activity, text: 'Global kill-switch with sub-second activation' },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                        <Icon size={14} className="text-emerald-400" />
                      </div>
                      <span className="text-sm text-gray-300">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Algo Registration', value: 'Auto-submitted', status: 'Active' },
                  { label: 'OPS Limiter', value: '≤10 orders/sec', status: 'Enforced' },
                  { label: 'Audit Retention', value: '5 Years', status: 'Compliant' },
                  { label: 'Static IP Check', value: 'Per Request', status: 'Active' },
                  { label: 'AlgoID Tagging', value: 'All Orders', status: 'Mandatory' },
                ].map(row => (
                  <div key={row.label} className="flex items-center justify-between px-5 py-3.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-sm text-gray-400">{row.label}</span>
                    <span className="text-sm font-medium text-white">{row.value}</span>
                    <span className="badge-active">{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 py-20" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white">Trusted by traders across India</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="glass-card rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400" fill="#f59e0b" />
                  ))}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-5">{t.text}</p>
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
                    {t.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glow-orb glow-orb-blue w-80 h-80 top-0 left-1/2 -translate-x-1/2 opacity-30 relative" />
          <h2 className="text-5xl font-black text-white leading-tight -mt-20">Ready to automate your trading?</h2>
          <p className="text-gray-400 mt-4 text-lg">Join 10,000+ traders building SEBI-compliant strategies on Autonomex.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link href="/register"
              className="flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)', boxShadow: '0 0 30px rgba(61,125,255,0.4)' }}>
              Create Free Account <ChevronRight size={18} />
            </Link>
            <Link href="/dashboard"
              className="px-10 py-4 rounded-2xl font-bold text-gray-300 text-base transition-all hover:text-white"
              style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
              Explore Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="px-6 lg:px-12 py-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)' }}>
              <Zap size={13} className="text-white" />
            </div>
            <span className="text-white font-bold">Autonomex</span>
          </div>
          <p className="text-xs text-gray-600 text-center">
            © 2025 Autonomex. SEBI-compliant algo trading platform. All algo strategies are subject to exchange approval.
            Past performance does not guarantee future results.
          </p>
          <div className="flex gap-6 text-xs text-gray-600">
            {['Privacy', 'Terms', 'Disclaimer', 'Contact'].map(l => (
              <a key={l} href="#" className="hover:text-gray-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
