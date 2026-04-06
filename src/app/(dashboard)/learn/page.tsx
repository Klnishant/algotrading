'use client';
import { BookOpen, Play, Clock, Star, ChevronRight, Zap } from 'lucide-react';

const courses = [
  { title: 'Algo Trading Fundamentals', lessons: 12, duration: '3h 20m', level: 'Beginner', rating: 4.8, color: '#3d7dff' },
  { title: 'RSI & Momentum Strategies', lessons: 8, duration: '2h 10m', level: 'Intermediate', rating: 4.7, color: '#8b5cf6' },
  { title: 'SEBI Compliance for Algo Traders', lessons: 6, duration: '1h 45m', level: 'Beginner', rating: 4.9, color: '#10b981' },
  { title: 'Options Strategies with Algos', lessons: 14, duration: '4h 30m', level: 'Advanced', rating: 4.6, color: '#f59e0b' },
  { title: 'Backtesting Best Practices', lessons: 10, duration: '2h 55m', level: 'Intermediate', rating: 4.8, color: '#06b6d4' },
  { title: 'AI Copilot Mastery', lessons: 9, duration: '2h 15m', level: 'Beginner', rating: 4.9, color: '#f43f5e' },
];

const levelColor: Record<string, string> = {
  Beginner: 'badge-active',
  Intermediate: 'badge-pending',
  Advanced: 'badge-info',
};

export default function LearnPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title flex items-center gap-2">
          <BookOpen size={22} className="text-blue-400" /> Learning Centre
        </h1>
        <p className="section-subtitle">Master algo trading with guided courses and tutorials</p>
      </div>

      {/* Hero */}
      <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
        <div className="glow-orb glow-orb-blue w-64 h-64 -top-10 -right-10 opacity-30" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="badge-pending mb-2">In Progress</div>
            <h2 className="text-xl font-bold text-white">Algo Trading Fundamentals</h2>
            <p className="text-sm text-gray-400 mt-1">Lesson 3 of 12 · 45% complete</p>
            <div className="w-64 h-1.5 rounded-full mt-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div className="h-full rounded-full" style={{ width: '45%', background: 'linear-gradient(90deg, #3d7dff, #8b5cf6)' }} />
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2 text-sm flex-shrink-0">
            <Play size={14} fill="currentColor" /> Continue Learning
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div>
        <h3 className="text-sm font-bold text-white mb-4">All Courses</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map(c => (
            <div key={c.title} className="glass-card rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                <BookOpen size={18} style={{ color: c.color }} />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">{c.title}</h4>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Zap size={11} /> {c.lessons} lessons</span>
                <span className="flex items-center gap-1"><Clock size={11} /> {c.duration}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className={levelColor[c.level]}>{c.level}</span>
                <div className="flex items-center gap-1 text-xs">
                  <Star size={11} className="text-amber-400" fill="#f59e0b" />
                  <span className="text-white font-bold">{c.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
