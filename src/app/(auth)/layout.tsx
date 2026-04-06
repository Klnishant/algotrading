import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: '#0d1117' }}>
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="glow-orb glow-orb-blue w-[500px] h-[500px] top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="glow-orb glow-orb-purple w-[400px] h-[400px] bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 opacity-25" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3d7dff 0%, #8b5cf6 100%)', boxShadow: '0 0 30px rgba(61,125,255,0.4)' }}>
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">Autonomex</h1>
            <p className="text-[11px] text-blue-400 font-semibold tracking-widest uppercase">No-Code Algo Trading</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
